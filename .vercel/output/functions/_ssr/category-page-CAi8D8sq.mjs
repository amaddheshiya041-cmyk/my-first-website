import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./page-transition-B1bmA6zc.mjs";
import { l as listItems, I as Input, S as Select, g as SelectTrigger, h as SelectValue, i as SelectContent, j as SelectItem, B as Button, T as Tabs, a as TabsList, b as TabsTrigger, d as TabsContent, L as Label, m as makeId, f as exists, p as putItem, e as deleteItem } from "./router-BNrGAtEU.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { L as LazyImage } from "./lazy-image-C8g662Wh.mjs";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CNYT4Y9A.mjs";
import { u as useServerFn } from "./createSsrRpc-Bvy5rdjI.mjs";
import { D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogDescription } from "./dialog-DEXRgT00.mjs";
import { T as Textarea } from "./textarea-DyXMMHkA.mjs";
import { t as tmdbSearch, c as tmdbDetails } from "./tmdb.functions-Cd9pf_T7.mjs";
import { t as toPng } from "../_libs/html-to-image.mjs";
import { D as DetailsModal } from "./details-modal-BRnSM-fq.mjs";
import { s as Search, I as Plus, A as ArrowLeft, S as Sparkles, T as Tv, J as Minus, i as LoaderCircle, k as Check, N as Image, D as Download, F as Film, z as Play, H as Heart, d as Share2, O as PenLine, q as Trash2, Q as TriangleAlert, R as MoveRight } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
const CAT_ICON = { movie: Film, series: Tv, anime: Sparkles };
const STATUS_LABEL = {
  watched: "Watched",
  watching: "Watching",
  plan: "Plan",
  dropped: "Dropped"
};
const STATUS_COLOR = {
  watched: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  watching: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  plan: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  dropped: "bg-rose-500/15 text-rose-300 border-rose-500/30"
};
function fmtDate(t) {
  return new Date(t).toLocaleDateString(void 0, {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function ItemCardImpl({ item, onPatch, onRefresh, onEdit, onShare, setSelectedMovie }) {
  const Icon = CAT_ICON[item.category];
  const [confirmOpen, setConfirmOpen] = reactExports.useState(false);
  const [deleting, setDeleting] = reactExports.useState(false);
  async function bump(field, delta) {
    const value = Math.max(0, (item[field] ?? 0) + delta);
    const next = { [field]: value, updatedAt: Date.now() };
    onPatch(item.id, next);
    await putItem({ ...item, ...next });
  }
  async function move(to) {
    if (to === item.category) return;
    const newId = item.tmdbId ? `${to}:${item.tmdbId}` : item.id.replace(/^[^:]+:/, `${to}:`);
    try {
      await putItem({ ...item, id: newId, category: to, updatedAt: Date.now() });
      await deleteItem(item.id);
      onPatch(item.id, null);
      toast.success(`Moved to ${to}`);
      onRefresh();
    } catch (e) {
      toast.error(e?.message ?? "Move failed");
    }
  }
  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await deleteItem(item.id);
      onPatch(item.id, null);
      toast.success(`"${item.title}" removed from your list`);
    } catch (e) {
      toast.error(e?.message ?? "Delete failed");
      onRefresh();
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  }
  async function cycleStatus() {
    const order = ["watched", "watching", "plan", "dropped"];
    const status = order[(order.indexOf(item.status) + 1) % order.length];
    const updatedAt = Date.now();
    onPatch(item.id, { status, updatedAt });
    try {
      await putItem({ ...item, status, updatedAt });
    } catch (e) {
      toast.error(e?.message ?? "Status update failed");
      onRefresh();
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        onClick: () => setSelectedMovie(item),
        className: "group relative z-50 cursor-pointer pointer-events-auto rounded-2xl overflow-hidden glass border border-border/50 transition-all hover:border-primary/40 hover:shadow-elegant gpu-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "w-full relative select-none aspect-[1/1.481]",
                children: [
                  item.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LazyImage,
                    {
                      src: item.poster,
                      alt: item.title,
                      className: "h-full w-full object-cover animate-fade-in"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center text-muted-foreground text-xs px-2 text-center bg-card", children: item.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-6 w-6 fill-current translate-x-0.5" }) }) })
                ]
              }
            ),
            item.favorite && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2 z-[55] rounded-full bg-rose-500/90 p-1.5 shadow-glow pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-3 w-3 fill-current text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  cycleStatus();
                },
                className: `absolute top-2 right-2 z-[55] text-[9px] font-semibold px-2 py-0.5 rounded-full border cursor-pointer hover:opacity-80 transition ${STATUS_COLOR[item.status]}`,
                title: "Cycle status",
                children: STATUS_LABEL[item.status]
              }
            ),
            item.tmdbRating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-2 right-2 z-[55] text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/90 text-black inline-flex items-center gap-0.5 pointer-events-none", children: [
              "★ ",
              item.tmdbRating.toFixed(1)
            ] }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold leading-tight truncate", title: item.title, children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground truncate", children: [
                  item.year ?? "—",
                  item.industry ? ` · ${item.industry}` : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" })
            ] }),
            item.category !== "movie" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-[11px]", onClick: (e) => e.stopPropagation(), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "S" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => bump("seasons", -1), className: "rounded p-0.5 hover:bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-2.5 w-2.5" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 text-center font-medium", children: item.seasons ?? 0 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => bump("seasons", 1), className: "rounded p-0.5 hover:bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-2.5 w-2.5" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "E" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => bump("episodes", -1),
                    className: "rounded p-0.5 hover:bg-accent",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-2.5 w-2.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center font-medium", children: item.episodes ?? 0 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => bump("episodes", 1), className: "rounded p-0.5 hover:bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-2.5 w-2.5" }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground truncate", children: [
                "Added ",
                fmtDate(item.addedAt)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-0.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition",
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "icon",
                        variant: "ghost",
                        className: "h-6 w-6",
                        onClick: () => onShare(item),
                        title: "Share card",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-3 w-3" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "icon",
                        variant: "ghost",
                        className: "h-6 w-6",
                        onClick: () => onEdit(item),
                        title: "Edit",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3 w-3" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MoveButton, { current: item.category, onMove: move }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "icon",
                        variant: "ghost",
                        className: "h-6 w-6 text-destructive hover:text-red-400",
                        onClick: (e) => {
                          e.stopPropagation();
                          setConfirmOpen(true);
                        },
                        title: "Delete",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
                      }
                    )
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: confirmOpen, onOpenChange: (o) => !deleting && setConfirmOpen(o), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { className: "glass border-border/50 max-w-sm bg-[#0b0817] text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { className: "flex items-center gap-2 text-red-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5" }),
          "Remove from List"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { className: "text-white/60 pt-1 leading-relaxed", children: [
          "Remove",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-white", children: [
            '"',
            item.title,
            '"'
          ] }),
          " from your list? This cannot be undone."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { className: "mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogCancel,
          {
            disabled: deleting,
            className: "bg-white/10 hover:bg-white/15 text-white border-none cursor-pointer",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogAction,
          {
            onClick: handleConfirmDelete,
            disabled: deleting,
            className: "bg-red-600 hover:bg-red-700 text-white cursor-pointer",
            children: deleting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1.5" }),
              " Removing…"
            ] }) : "Remove"
          }
        )
      ] })
    ] }) })
  ] });
}
const ItemCard = reactExports.memo(
  ItemCardImpl,
  (a, b) => a.item === b.item && a.onPatch === b.onPatch && a.onRefresh === b.onRefresh && a.onEdit === b.onEdit && a.onShare === b.onShare && a.setSelectedMovie === b.setSelectedMovie
);
function MoveButton({ current, onMove }) {
  const others = ["movie", "series", "anime"].filter(
    (c) => c !== current
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group/move", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", className: "h-6 w-6", title: "Move", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MoveRight, { className: "h-3 w-3" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 bottom-full mb-1 hidden group-hover/move:flex flex-col rounded-lg glass border border-border p-1 z-20", children: others.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => onMove(c),
        className: "text-[11px] px-2 py-1 rounded hover:bg-accent text-left whitespace-nowrap capitalize",
        children: c === "movie" ? "Movie" : c === "series" ? "Series" : "Anime"
      },
      c
    )) })
  ] });
}
function AddDialog({ open, onOpenChange, category, onAdded }) {
  const [q, setQ] = reactExports.useState("");
  const [results, setResults] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [bulk, setBulk] = reactExports.useState("");
  const [bulkBusy, setBulkBusy] = reactExports.useState(false);
  const [bulkProgress, setBulkProgress] = reactExports.useState(null);
  const [pendingSeries, setPendingSeries] = reactExports.useState(null);
  const [fetchingDetails, setFetchingDetails] = reactExports.useState(false);
  const [selectedSeason, setSelectedSeason] = reactExports.useState(1);
  const [selectedEpisode, setSelectedEpisode] = reactExports.useState(1);
  const [addingItem, setAddingItem] = reactExports.useState(false);
  const search = useServerFn(tmdbSearch);
  const details = useServerFn(tmdbDetails);
  const tRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open) {
      setQ("");
      setResults([]);
      setBulk("");
      setPendingSeries(null);
      setSelectedSeason(1);
      setSelectedEpisode(1);
    }
  }, [open]);
  reactExports.useEffect(() => {
    if (tRef.current) clearTimeout(tRef.current);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    tRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        setResults(await search({ data: { query: q.trim(), category } }));
      } catch (e) {
        toast.error(e.message ?? "Search failed");
      } finally {
        setLoading(false);
      }
    }, 320);
  }, [q, category, search]);
  async function handleSeriesSelect(r) {
    setFetchingDetails(true);
    let extras = {};
    try {
      extras = await details({ data: { tmdbId: r.tmdbId, category } });
    } catch {
    }
    setPendingSeries({
      result: r,
      totalSeasons: extras.seasons ?? 1,
      totalEpisodes: extras.episodes ?? 0,
      extras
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
      const item = {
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
        updatedAt: now
      };
      await putItem(item);
      toast.success(`Added "${r.title}" — S${selectedSeason} E${selectedEpisode}`);
      onAdded();
      setPendingSeries(null);
      onOpenChange(false);
    } catch (e) {
      toast.error(e?.message ?? "Add failed");
    } finally {
      setAddingItem(false);
    }
  }
  async function addOne(r, status = "watched") {
    if (category === "series" || category === "anime") {
      await handleSeriesSelect(r);
      return;
    }
    const id = makeId(category, r.tmdbId);
    if (await exists(id)) {
      toast.warning(`"${r.title}" is already in your list`);
      return;
    }
    let extras = {};
    try {
      extras = await details({ data: { tmdbId: r.tmdbId, category } });
    } catch {
    }
    const now = Date.now();
    const item = {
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
      updatedAt: now
    };
    await putItem(item);
    toast.success(`Added "${r.title}"`);
    onAdded();
  }
  async function addManual() {
    if (!q.trim()) return;
    const now = Date.now();
    const id = makeId(category, void 0, q.trim());
    await putItem({
      id,
      category,
      title: q.trim(),
      genres: [],
      status: "watched",
      favorite: false,
      addedAt: now,
      updatedAt: now
    });
    toast.success(`Added "${q.trim()}" (manual)`);
    onAdded();
    onOpenChange(false);
  }
  async function runBulk() {
    const titles = Array.from(
      new Set(
        bulk.split(/\n+/).map((s) => s.trim()).filter(Boolean)
      )
    );
    if (!titles.length) return;
    setBulkBusy(true);
    setBulkProgress({ done: 0, total: titles.length, current: titles[0] });
    let added = 0, skipped = 0, missed = 0;
    const misses = [];
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    for (let i = 0; i < titles.length; i++) {
      const t = titles[i];
      setBulkProgress({ done: i, total: titles.length, current: t });
      try {
        const r = await search({ data: { query: t, category } });
        const top = r[0];
        const goodMatch = top && (norm(top.title) === norm(t) || norm(top.title).startsWith(norm(t)) || norm(t).startsWith(norm(top.title)));
        const now = Date.now();
        if (goodMatch) {
          const id = makeId(category, top.tmdbId);
          if (await exists(id)) {
            skipped++;
            continue;
          }
          let extras = {};
          try {
            extras = await details({ data: { tmdbId: top.tmdbId, category } });
          } catch {
          }
          const item = {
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
            updatedAt: now
          };
          await putItem(item);
          added++;
        } else {
          const id = makeId(category, void 0, t);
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
            updatedAt: now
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
        `Bulk done: ${added} added, ${skipped} duplicates. Not found: ${misses.slice(0, 3).join(", ")}${misses.length > 3 ? "…" : ""}`
      );
    } else {
      toast.success(`Bulk done: ${added} added, ${skipped} duplicates`);
    }
    if (added > 0) onOpenChange(false);
  }
  const isSeriesOrAnime = category === "series" || category === "anime";
  const CatIcon = category === "anime" ? Sparkles : Tv;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "glass max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { children: [
        "Add to",
        " ",
        category === "movie" ? "Movies" : category === "series" ? "Web Series" : "Anime"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "Auto-fetch poster, year, and rating from TMDB." })
    ] }),
    pendingSeries ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setPendingSeries(null),
            className: "p-1.5 rounded-full hover:bg-accent transition text-muted-foreground hover:text-foreground",
            title: "Back to search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          pendingSeries.result.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: pendingSeries.result.poster,
              alt: "",
              className: "h-10 w-7 rounded object-cover shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-7 rounded bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CatIcon, { className: "h-4 w-4 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: pendingSeries.result.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              pendingSeries.result.year,
              " · ",
              pendingSeries.totalSeasons,
              " season",
              pendingSeries.totalSeasons !== 1 ? "s" : ""
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border/60 bg-muted/30 p-4 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground/80", children: "Where are you up to?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider", children: "Season" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedSeason((s) => Math.max(1, s - 1)),
                className: "h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: 1,
                max: pendingSeries.totalSeasons || 99,
                value: selectedSeason,
                onChange: (e) => {
                  const v = parseInt(e.target.value, 10);
                  if (!isNaN(v) && v >= 1) setSelectedSeason(v);
                },
                className: "w-20 text-center font-bold text-lg h-9"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedSeason((s) => Math.min(pendingSeries.totalSeasons || 99, s + 1)),
                className: "h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
              }
            ),
            pendingSeries.totalSeasons > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "of ",
              pendingSeries.totalSeasons
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider", children: "Episode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedEpisode((e) => Math.max(0, e - 1)),
                className: "h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: 0,
                value: selectedEpisode,
                onChange: (e) => {
                  const v = parseInt(e.target.value, 10);
                  if (!isNaN(v) && v >= 0) setSelectedEpisode(v);
                },
                className: "w-20 text-center font-bold text-lg h-9"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedEpisode((e) => e + 1),
                className: "h-8 w-8 rounded-lg border border-border hover:bg-accent flex items-center justify-center transition",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
              }
            ),
            pendingSeries.totalEpisodes > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "of ~",
              pendingSeries.totalEpisodes
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex-1", children: [
          "Tracking: ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
            "S",
            selectedSeason,
            " E",
            selectedEpisode
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setPendingSeries(null), disabled: addingItem, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: confirmSeriesAdd, disabled: addingItem, className: "gap-1.5", children: addingItem ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
          " Adding…"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
          " Add to List"
        ] }) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "single", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "single", children: "Add Single" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "bulk", children: "Bulk Add" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "single", className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: q,
              onChange: (e) => setQ(e.target.value),
              placeholder: "Search title…",
              className: "pl-9",
              autoFocus: true
            }
          ),
          (loading || fetchingDetails) && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-96 overflow-auto space-y-1 pr-1", children: [
          results.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => addOne(r),
              disabled: fetchingDetails,
              className: "w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent text-left disabled:opacity-60 disabled:cursor-wait",
              children: [
                r.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: r.poster, alt: "", className: "h-14 w-10 rounded object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-10 rounded bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium truncate", children: [
                    r.title,
                    " ",
                    r.year && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal", children: [
                      "(",
                      r.year,
                      ")"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
                    r.industry,
                    " · ★ ",
                    r.tmdbRating?.toFixed(1) ?? "—"
                  ] })
                ] }),
                isSeriesOrAnime ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-primary border border-primary/30 px-1.5 py-0.5 rounded-full shrink-0", children: "Select ep" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-primary opacity-0 group-hover:opacity-100" })
              ]
            },
            r.tmdbId
          )),
          !loading && q && !results.length && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6 text-sm text-muted-foreground", children: [
            "No matches.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: addManual, className: "text-primary underline", children: [
              'Add "',
              q,
              '" manually'
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "bulk", className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: bulk,
            onChange: (e) => setBulk(e.target.value),
            placeholder: "Paste titles, one per line…\nInception\nDune Part Two\nThe Bear",
            rows: 8,
            disabled: bulkBusy
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: runBulk, disabled: bulkBusy || !bulk.trim(), className: "w-full", children: [
          bulkBusy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
          bulkBusy ? "Fetching from TMDB…" : "Auto-fetch & add all"
        ] }),
        bulkProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-primary transition-all",
              style: { width: `${bulkProgress.done / bulkProgress.total * 100}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground text-center truncate", children: [
            bulkProgress.done + 1,
            " / ",
            bulkProgress.total,
            " · ",
            bulkProgress.current
          ] })
        ] })
      ] })
    ] })
  ] }) });
}
function EditDialog({ item, onClose, onSaved }) {
  const [draft, setDraft] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setDraft(item);
  }, [item]);
  if (!draft) return null;
  async function save() {
    if (!draft) return;
    await putItem({ ...draft, updatedAt: Date.now() });
    toast.success("Saved");
    onSaved();
    onClose();
  }
  function onPoster(e) {
    const f = e.target.files?.[0];
    if (!f || !draft) return;
    const reader = new FileReader();
    reader.onload = () => setDraft({ ...draft, poster: String(reader.result) });
    reader.readAsDataURL(f);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!item, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "glass max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { children: [
      "Edit · ",
      draft.title
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: draft.title,
            onChange: (e) => setDraft({ ...draft, title: e.target.value })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Year" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: draft.year ?? "",
              onChange: (e) => setDraft({ ...draft, year: e.target.value ? Number(e.target.value) : void 0 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Industry" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: draft.industry ?? "",
              onChange: (e) => setDraft({ ...draft, industry: e.target.value })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: draft.status,
              onValueChange: (v) => setDraft({ ...draft, status: v }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "watched", children: "Watched" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "watching", children: "Watching" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "plan", children: "Plan to Watch" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "dropped", children: "Dropped" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Your rating (0-10)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: 0,
              max: 10,
              step: 0.5,
              value: draft.rating ?? "",
              onChange: (e) => setDraft({
                ...draft,
                rating: e.target.value ? Number(e.target.value) : void 0
              })
            }
          )
        ] })
      ] }),
      draft.category !== "movie" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Seasons" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: draft.seasons ?? 0,
              onChange: (e) => setDraft({ ...draft, seasons: Number(e.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Episodes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: draft.episodes ?? 0,
              onChange: (e) => setDraft({ ...draft, episodes: Number(e.target.value) })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Genres (comma separated)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: draft.genres.join(", "),
            onChange: (e) => setDraft({
              ...draft,
              genres: e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
            })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            rows: 3,
            value: draft.notes ?? "",
            onChange: (e) => setDraft({ ...draft, notes: e.target.value })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Custom poster" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "file", accept: "image/*", onChange: onPoster }),
        draft.poster && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: draft.poster, alt: "", className: "h-32 w-auto rounded mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: save, children: "Save" })
      ] })
    ] })
  ] }) });
}
function ShareCardDialog({
  item,
  onClose
}) {
  const ref = reactExports.useRef(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [dataUrl, setDataUrl] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!item) {
      setDataUrl(null);
      return;
    }
    setTimeout(async () => {
      if (!ref.current) return;
      try {
        const url = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
        setDataUrl(url);
      } catch {
      }
    }, 200);
  }, [item]);
  if (!item) return null;
  async function download() {
    setBusy(true);
    try {
      if (!ref.current) return;
      const url = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
      const a = document.createElement("a");
      a.href = url;
      a.download = `${item.title.replace(/\s+/g, "-").toLowerCase()}-cinetrack.png`;
      a.click();
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!item, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "glass max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Share card" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          ref,
          className: "w-80 rounded-2xl overflow-hidden border border-border",
          style: {
            background: "linear-gradient(135deg, oklch(0.18 0.05 270), oklch(0.22 0.08 320))"
          },
          children: [
            item.poster && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.poster,
                alt: "",
                crossOrigin: "anonymous",
                className: "w-full aspect-[2/3] object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 text-white", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.25em] opacity-70", children: "CineTrack Pro" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold leading-tight mt-1", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs opacity-80 mt-0.5", children: [
                item.year ?? "",
                " · ",
                item.industry ?? item.category.toUpperCase()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-2 py-1 rounded-full bg-white/10", children: [
                  "★ ",
                  (item.rating ?? item.tmdbRating ?? 0).toFixed(1)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80 capitalize", children: item.status })
              ] })
            ] })
          ]
        }
      ),
      dataUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: dataUrl, alt: "preview", className: "hidden" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: download, disabled: busy, className: "w-full", children: [
        busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4 mr-2" }),
        " ",
        "Download PNG"
      ] })
    ] })
  ] }) });
}
const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } }
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } }
};
const PAGE_SIZE = 60;
function CategoryPage({ category, title, blurb }) {
  const [selectedMovie, setSelectedMovie] = reactExports.useState(null);
  const [items, setItems] = reactExports.useState([]);
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [shareTarget, setShareTarget] = reactExports.useState(null);
  const [sort, setSort] = reactExports.useState("added");
  const [status, setStatus] = reactExports.useState("all");
  const [query, setQuery] = reactExports.useState("");
  const [visible, setVisible] = reactExports.useState(PAGE_SIZE);
  const refresh = reactExports.useCallback(() => {
    listItems(category).then(setItems);
  }, [category]);
  reactExports.useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener("ct:items-changed", handler);
    return () => window.removeEventListener("ct:items-changed", handler);
  }, [refresh]);
  const patchItem = reactExports.useCallback((id, patch) => {
    setItems((prev) => {
      if (patch === null) return prev.filter((i) => i.id !== id);
      return prev.map((i) => i.id === id ? { ...i, ...patch } : i);
    });
  }, []);
  const filtered = reactExports.useMemo(() => {
    let r = items;
    if (status !== "all") r = r.filter((i) => i.status === status);
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter(
        (i) => i.title.toLowerCase().includes(q) || i.genres.some((g) => g.toLowerCase().includes(q))
      );
    }
    const sorter = (a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "updated") return b.updatedAt - a.updatedAt;
      return b.addedAt - a.addedAt;
    };
    return [...r].sort((a, b) => {
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
      return sorter(a, b);
    });
  }, [items, sort, status, query]);
  reactExports.useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [category, status, query, sort]);
  const pageItems = reactExports.useMemo(() => filtered.slice(0, visible), [filtered, visible]);
  const onEdit = reactExports.useCallback((it) => setEditTarget(it), []);
  const onShare = reactExports.useCallback((it) => setShareTarget(it), []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-aurora min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-col gap-3 md:flex-row md:items-end md:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl md:text-4xl font-bold tracking-tight", children: [
            title,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-semibold", children: [
              "(",
              items.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xl", children: blurb })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: query,
                onChange: (e) => setQuery(e.target.value),
                placeholder: "Search…",
                className: "pl-9 w-44"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: status, onValueChange: setStatus, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "watched", children: "Watched" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "watching", children: "Watching" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "plan", children: "Plan to Watch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "dropped", children: "Dropped" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sort, onValueChange: (v) => setSort(v), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "added", children: "Date Added" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "updated", children: "Last Updated" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "az", children: "A → Z" })
            ] })
          ] })
        ] })
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl glass p-16 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xl font-semibold", children: [
          "Your ",
          title.toLowerCase(),
          " shelf is empty"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 mb-4", children: "Tap the + button to add your first title." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => setAddOpen(true), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
          " Add now"
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3",
            variants: gridVariants,
            initial: "hidden",
            animate: "show",
            children: pageItems.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                variants: cardVariants,
                style: { willChange: "transform, opacity" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ItemCard,
                  {
                    item: it,
                    onPatch: patchItem,
                    onRefresh: refresh,
                    onEdit,
                    onShare,
                    setSelectedMovie
                  }
                )
              },
              it.id
            ))
          }
        ),
        visible < filtered.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", onClick: () => setVisible((v) => v + PAGE_SIZE), children: [
          "Load more (",
          filtered.length - visible,
          " left)"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.button,
      {
        whileTap: { scale: 0.98 },
        onClick: () => setAddOpen(true),
        className: "fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-elegant glow-ring flex items-center justify-center hover:scale-105 transition animate-float",
        "aria-label": "Add",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-6 w-6" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AddDialog, { open: addOpen, onOpenChange: setAddOpen, category, onAdded: refresh }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditDialog, { item: editTarget, onClose: () => setEditTarget(null), onSaved: refresh }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShareCardDialog, { item: shareTarget, onClose: () => setShareTarget(null) }),
    selectedMovie && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DetailsModal,
      {
        item: selectedMovie,
        onClose: () => setSelectedMovie(null),
        onAdded: refresh
      }
    )
  ] }) });
}
export {
  CategoryPage as C
};
