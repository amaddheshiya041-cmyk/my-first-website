"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ChevronLeft, ChevronRight, Plus, Check, Play } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { tmdbTrending, type TMDBSearchItem } from "@/lib/tmdb.functions";
import { exists, makeId, putItem, type Category } from "@/lib/db";
import { LazyImage } from "@/components/lazy-image";

interface Props {
  kind: "movie" | "series" | "anime";
  title: string;
  accent: string; // tailwind ring/bg accent
}

const CAT: Record<Props["kind"], Category> = { movie: "movie", series: "series", anime: "anime" };

export function TrendingRow({ kind, title, accent }: Props) {
  const fetchTrending = useServerFn(tmdbTrending);
  const [items, setItems] = useState<TMDBSearchItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchTrending({ data: { kind } })
      .then((r) => {
        if (!cancelled) setItems(r);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load trending");
      });
    return () => {
      cancelled = true;
    };
  }, [kind, fetchTrending]);

  function scroll(dir: 1 | -1) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className={`inline-block h-2.5 w-2.5 rounded-full ${accent}`} />
          {title}
        </h2>
        <div className="hidden md:flex gap-1">
          <Button size="icon" variant="ghost" onClick={() => scroll(-1)} aria-label="Scroll left">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => scroll(1)} aria-label="Scroll right">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {error ? (
        <div className="glass rounded-2xl p-4 text-sm text-destructive border border-destructive/30">
          {error}
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth no-scrollbar"
        >
          {!items
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="shrink-0 snap-start w-[150px] md:w-[170px]">
                  <div
                    className="w-full rounded-xl overflow-hidden shimmer"
                    style={{ aspectRatio: "1 / 1.481" }}
                  />
                  <Skeleton className="h-3 mt-2 w-3/4" />
                </div>
              ))
            : items.map((it) => (
                <TrendingCard
                  key={it.tmdbId}
                  item={it}
                  category={CAT[kind]}
                />
              ))}
        </div>
      )}
    </section>
  );
}

function TrendingCardImpl({
  item,
  category,
}: {
  item: TMDBSearchItem;
  category: Category;
}) {
  const id = makeId(category, item.tmdbId);
  const [inList, setInList] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    exists(id)
      .then(setInList)
      .catch(() => setInList(false));
  }, [id]);

  async function quickAdd(e: React.MouseEvent) {
    e.stopPropagation();
    setBusy(true);
    try {
      await putItem({
        id,
        tmdbId: item.tmdbId,
        category,
        title: item.title,
        year: item.year,
        poster: item.poster,
        industry: item.industry,
        genres: item.genres ?? [],
        tmdbRating: item.tmdbRating,
        status: "plan",
        favorite: false,
        addedAt: Date.now(),
        updatedAt: Date.now(),
      });
      setInList(true);
      toast.success(`Added "${item.title}" to Plan to Watch`);
      window.dispatchEvent(new Event("ct:items-changed"));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Add failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="shrink-0 snap-start w-[150px] md:w-[170px] flex flex-col">
      {/* Poster — click opens full details modal */}
      <div
        className="w-full relative z-50 cursor-pointer pointer-events-auto select-none rounded-xl overflow-hidden shadow-elegant border border-border/40 hover:border-primary/40 transition group"
        style={{ aspectRatio: "1 / 1.481" }}
      >
        <div className="bg-muted relative w-full h-full">
          {item.poster ? (
            <LazyImage
              src={item.poster}
              alt={item.title}
              className="transition w-full h-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-muted-foreground text-xs p-2 text-center bg-card">
              {item.title}
            </div>
          )}

          {/* Play Icon in the center — visible on hover with scale animation */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            <div className="rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out">
              <Play className="h-6 w-6 fill-current translate-x-0.5" />
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 pointer-events-none" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition pointer-events-none" />
          {item.tmdbRating ? (
            <span className="absolute top-2 right-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/90 text-black pointer-events-none">
              ★ {item.tmdbRating.toFixed(1)}
            </span>
          ) : null}
          {item.industry ? (
            <span className="absolute top-2 left-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-black/65 text-white border border-white/10 max-w-[70%] truncate pointer-events-none">
              {item.industry}
            </span>
          ) : null}
          <button
            onClick={quickAdd}
            disabled={busy || inList === true}
            aria-label={inList ? "Already in list" : "Quick add"}
            className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow hover:scale-110 transition disabled:opacity-70 cursor-pointer"
          >
            {inList ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <div className="text-xs font-semibold truncate">{item.title}</div>
        <div className="text-[10px] text-muted-foreground">{item.year ?? "—"}</div>
      </div>
    </div>
  );
}

const TrendingCard = memo(TrendingCardImpl);
