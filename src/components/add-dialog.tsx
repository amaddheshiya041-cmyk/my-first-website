import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Search, Loader2, Check, Image as ImageIcon, Tv, Sparkles, ArrowLeft, Minus, Plus } from "lucide-react";
import { tmdbSearch, tmdbDetails, type TMDBSearchItem } from "@/lib/tmdb.functions";
import { exists, makeId, putItem, type Category, type MediaItem, type Status } from "@/lib/db";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  category: Category;
  onAdded: () => void;
}

interface PendingSeriesItem {
  result: TMDBSearchItem;
  totalSeasons: number;
  totalEpisodes: number;
  extras: any;
}

export function AddDialog({ open, onOpenChange, category, onAdded }: Props) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<TMDBSearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [bulk, setBulk] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkProgress, setBulkProgress] = useState<{
    done: number;
    total: number;
    current: string;
  } | null>(null);

  // Series/Anime season+episode picker state
  const [pendingSeries, setPendingSeries] = useState<PendingSeriesItem | null>(null);
  const [fetchingDetails, setFetchingDetails] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [addingItem, setAddingItem] = useState(false);

  const search = useServerFn(tmdbSearch);
  const details = useServerFn(tmdbDetails);
  const tRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) {
      setQ("");
      setResults([]);
      setBulk("");
      setPendingSeries(null);
      setSelectedSeason(1);
      setSelectedEpisode(1);
    }
  }, [open]);

  useEffect(() => {
    if (tRef.current) clearTimeout(tRef.current);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    tRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        setResults(await search({ data: { query: q.trim(), category } }));
      } catch (e: any) {
        toast.error(e.message ?? "Search failed");
      } finally {
        setLoading(false);
      }
    }, 320);
  }, [q, category, search]);

  // When user picks a series/anime result, show season+episode picker
  async function handleSeriesSelect(r: TMDBSearchItem) {
    setFetchingDetails(true);
    let extras: any = {};
    try {
      extras = await details({ data: { tmdbId: r.tmdbId, category } });
    } catch {}
    setPendingSeries({
      result: r,
      totalSeasons: extras.seasons ?? 1,
      totalEpisodes: extras.episodes ?? 0,
      extras,
    });
    setSelectedSeason(1);
    setSelectedEpisode(1);
    setFetchingDetails(false);
  }

  async function confirmSeriesAdd() {
    if (!pendingSeries) return;
    const { result: r, extras } = pendingSeries;
    setAddingItem(true);
    try {
      const id = makeId(category, r.tmdbId);
      if (await exists(id)) {
        toast.warning(`"${r.title}" is already in your list`);
        setPendingSeries(null);
        return;
      }
      const now = Date.now();
      const item: MediaItem = {
        id,
        tmdbId: r.tmdbId,
        category,
        title: r.title,
        year: r.year ?? extras.year,
        poster: r.poster ?? extras.poster,
        industry: r.industry,
        genres: extras.genres ?? [],
        tmdbRating: r.tmdbRating ?? extras.tmdbRating,
        runtimeMinutes: extras.runtimeMinutes,
        seasons: selectedSeason,
        episodes: selectedEpisode,
        status: "watching",
        favorite: false,
        addedAt: now,
        updatedAt: now,
      };
      await putItem(item);
      toast.success(`Added "${r.title}" — S${selectedSeason} E${selectedEpisode}`);
      onAdded();
      setPendingSeries(null);
      onOpenChange(false);
    } catch (e: any) {
      toast.error(e?.message ?? "Add failed");
    } finally {
      setAddingItem(false);
    }
  }

  async function addOne(r: TMDBSearchItem, status: Status = "watched") {
    // Series/Anime: show season+episode picker first
    if (category === "series" || category === "anime") {
      await handleSeriesSelect(r);
      return;
    }
    const id = makeId(category, r.tmdbId);
    if (await exists(id)) {
      toast.warning(`"${r.title}" is already in your list`);
      return;
    }
    let extras: any = {};
    try {
      extras = await details({ data: { tmdbId: r.tmdbId, category } });
    } catch {}
    const now = Date.now();
    const item: MediaItem = {
      id,
      tmdbId: r.tmdbId,
      category,
      title: r.title,
      year: r.year ?? extras.year,
      poster: r.poster ?? extras.poster,
      industry: r.industry,
      genres: extras.genres ?? [],
      tmdbRating: r.tmdbRating ?? extras.tmdbRating,
      runtimeMinutes: extras.runtimeMinutes,
      seasons: extras.seasons,
      episodes: extras.episodes,
      status,
      favorite: false,
      addedAt: now,
      updatedAt: now,
    };
    await putItem(item);
    toast.success(`Added "${r.title}"`);
    onAdded();
  }

  async function addManual() {
    if (!q.trim()) return;
    const now = Date.now();
    const id = makeId(category, undefined, q.trim());
    await putItem({
      id,
      category,
      title: q.trim(),
      genres: [],
      status: "watched",
      favorite: false,
      addedAt: now,
      updatedAt: now,
    });
    toast.success(`Added "${q.trim()}" (manual)`);
    onAdded();
    onOpenChange(false);
  }

  async function runBulk() {
    const titles = Array.from(
      new Set(
        bulk
          .split(/\n+/)
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    );
    if (!titles.length) return;
    setBulkBusy(true);
    setBulkProgress({ done: 0, total: titles.length, current: titles[0] });
    let added = 0,
      skipped = 0,
      missed = 0;
    const misses: string[] = [];

    const norm = (s: string) =>
      s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

    for (let i = 0; i < titles.length; i++) {
      const t = titles[i];
      setBulkProgress({ done: i, total: titles.length, current: t });
      try {
        const r = await search({ data: { query: t, category } });
        const top = r[0];
        // Only auto-accept TMDB metadata when the top result actually matches
        // the typed title. Otherwise keep the user's typed name (no overwrite).
        const goodMatch =
          top &&
          (norm(top.title) === norm(t) ||
            norm(top.title).startsWith(norm(t)) ||
            norm(t).startsWith(norm(top.title)));
        const now = Date.now();
        if (goodMatch) {
          const id = makeId(category, top.tmdbId);
          if (await exists(id)) {
            skipped++;
            continue;
          }
          let extras: any = {};
          try {
            extras = await details({ data: { tmdbId: top.tmdbId, category } });
          } catch {}
          const item: MediaItem = {
            id,
            tmdbId: top.tmdbId,
            category,
            title: top.title,
            year: top.year ?? extras.year,
            poster: top.poster ?? extras.poster,
            industry: top.industry,
            genres: extras.genres ?? [],
            tmdbRating: top.tmdbRating ?? extras.tmdbRating,
            runtimeMinutes: extras.runtimeMinutes,
            seasons: extras.seasons,
            episodes: extras.episodes,
            status: "watched",
            favorite: false,
            addedAt: now,
            updatedAt: now,
          };
          await putItem(item);
          added++;
        } else {
          // Fallback: save the user's typed name as a manual entry — never overwrite it.
          const id = makeId(category, undefined, t);
          if (await exists(id)) {
            skipped++;
            continue;
          }
          await putItem({
            id,
            category,
            title: t,
            genres: [],
            status: "watched",
            favorite: false,
            addedAt: now,
            updatedAt: now,
          });
          added++;
          missed++;
          misses.push(t);
        }
      } catch {
        missed++;
        misses.push(t);
      }
    }

    setBulkProgress(null);
    setBulkBusy(false);
    onAdded();
    if (missed) {
      toast.warning(
        `Bulk done: ${added} added, ${skipped} duplicates. Not found: ${misses.slice(0, 3).join(", ")}${misses.length > 3 ? "…" : ""}`,
      );
    } else {
      toast.success(`Bulk done: ${added} added, ${skipped} duplicates`);
    }
    if (added > 0) onOpenChange(false);
  }

  const isSeriesOrAnime = category === "series" || category === "anime";
  const CatIcon = category === "anime" ? Sparkles : Tv;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Add to{" "}
            {category === "movie" ? "Movies" : category === "series" ? "Web Series" : "Anime"}
          </DialogTitle>
          <DialogDescription>Auto-fetch poster, year, and rating from TMDB.</DialogDescription>
        </DialogHeader>

        {/* Season/Episode picker sub-view for series/anime */}
        {pendingSeries ? (
          <div className="space-y-5">
            {/* Header with back button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPendingSeries(null)}
                className="p-1.5 rounded-full hover:bg-accent transition text-muted-foreground hover:text-foreground"
                title="Back to search"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 min-w-0">
                {pendingSeries.result.poster ? (
                  <img
                    src={pendingSeries.result.poster}
                    alt=""
                    className="h-10 w-7 rounded object-cover shrink-0"
                  />
                ) : (
                  <div className="h-10 w-7 rounded bg-muted flex items-center justify-center shrink-0">
                    <CatIcon className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{pendingSeries.result.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {pendingSeries.result.year} · {pendingSeries.totalSeasons} season
                    {pendingSeries.totalSeasons !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-4 space-y-4">
              <p className="text-sm font-medium text-foreground/80">
                Where are you up to?
              </p>

              {/* Season picker */}
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  Season
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSeason((s) => Math.max(1, s - 1))}
                    className="h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <Input
                    type="number"
                    min={1}
                    max={pendingSeries.totalSeasons || 99}
                    value={selectedSeason}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 1) setSelectedSeason(v);
                    }}
                    className="w-20 text-center font-bold text-lg h-9"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSeason((s) => Math.min(pendingSeries.totalSeasons || 99, s + 1))
                    }
                    className="h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  {pendingSeries.totalSeasons > 0 && (
                    <span className="text-xs text-muted-foreground">
                      of {pendingSeries.totalSeasons}
                    </span>
                  )}
                </div>
              </div>

              {/* Episode picker */}
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  Episode
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEpisode((e) => Math.max(0, e - 1))}
                    className="h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <Input
                    type="number"
                    min={0}
                    value={selectedEpisode}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 0) setSelectedEpisode(v);
                    }}
                    className="w-20 text-center font-bold text-lg h-9"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedEpisode((e) => e + 1)}
                    className="h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  {pendingSeries.totalEpisodes > 0 && (
                    <span className="text-xs text-muted-foreground">
                      of ~{pendingSeries.totalEpisodes}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-muted-foreground flex-1">
                Tracking: <span className="text-foreground font-medium">S{selectedSeason} E{selectedEpisode}</span>
              </span>
              <Button variant="outline" onClick={() => setPendingSeries(null)} disabled={addingItem}>
                Cancel
              </Button>
              <Button onClick={confirmSeriesAdd} disabled={addingItem} className="gap-1.5">
                {addingItem ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Adding…
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" /> Add to List
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <Tabs defaultValue="single">
            <TabsList>
              <TabsTrigger value="single">Add Single</TabsTrigger>
              <TabsTrigger value="bulk">Bulk Add</TabsTrigger>
            </TabsList>

            <TabsContent value="single" className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search title…"
                  className="pl-9"
                  autoFocus
                />
                {(loading || fetchingDetails) && (
                  <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
                )}
              </div>
              <div className="max-h-96 overflow-auto space-y-1 pr-1">
                {results.map((r) => (
                  <button
                    key={r.tmdbId}
                    onClick={() => addOne(r)}
                    disabled={fetchingDetails}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent text-left disabled:opacity-60 disabled:cursor-wait"
                  >
                    {r.poster ? (
                      <img src={r.poster} alt="" className="h-14 w-10 rounded object-cover" />
                    ) : (
                      <div className="h-14 w-10 rounded bg-muted flex items-center justify-center">
                        <ImageIcon className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">
                        {r.title}{" "}
                        {r.year && (
                          <span className="text-muted-foreground font-normal">({r.year})</span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {r.industry} · ★ {r.tmdbRating?.toFixed(1) ?? "—"}
                      </div>
                    </div>
                    {isSeriesOrAnime ? (
                      <span className="text-[10px] text-primary border border-primary/30 px-1.5 py-0.5 rounded-full shrink-0">
                        Select ep
                      </span>
                    ) : (
                      <Check className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100" />
                    )}
                  </button>
                ))}
                {!loading && q && !results.length && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No matches.{" "}
                    <button onClick={addManual} className="text-primary underline">
                      Add "{q}" manually
                    </button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="bulk" className="space-y-3">
              <Textarea
                value={bulk}
                onChange={(e) => setBulk(e.target.value)}
                placeholder={"Paste titles, one per line…\nInception\nDune Part Two\nThe Bear"}
                rows={8}
                disabled={bulkBusy}
              />
              <Button onClick={runBulk} disabled={bulkBusy || !bulk.trim()} className="w-full">
                {bulkBusy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {bulkBusy ? "Fetching from TMDB…" : "Auto-fetch & add all"}
              </Button>
              {bulkProgress && (
                <div className="space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${(bulkProgress.done / bulkProgress.total) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground text-center truncate">
                    {bulkProgress.done + 1} / {bulkProgress.total} · {bulkProgress.current}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}
