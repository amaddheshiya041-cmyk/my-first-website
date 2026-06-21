import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./createSsrRpc-Bvy5rdjI.mjs";
import { S as Skeleton } from "./skeleton-DGlVEHfk.mjs";
import { o as useMediaStore, B as Button, m as makeId, f as exists, p as putItem } from "./router-BNrGAtEU.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { e as tmdbTrending } from "./tmdb.functions-Cd9pf_T7.mjs";
import { L as LazyImage } from "./lazy-image-C8g662Wh.mjs";
import { P as PageTransition } from "./page-transition-B1bmA6zc.mjs";
import { N as NumberTicker } from "./number-ticker-C8OIqyEO.mjs";
import "../_libs/seroval.mjs";
import "../_libs/idb.mjs";
import { Y as ArrowRight, G as ChevronLeft, m as ChevronRight, z as Play, k as Check, I as Plus } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./server-WIAnQ0Eq.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-C4x1U8zH.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-tabs.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "./auth-middleware-BBoQAbU0.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/zod.mjs";
const CAT = { movie: "movie", series: "series", anime: "anime" };
function TrendingRow({ kind, title, accent }) {
  const fetchTrending = useServerFn(tmdbTrending);
  const [items, setItems] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const scrollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    let cancelled = false;
    fetchTrending({ data: { kind } }).then((r) => {
      if (!cancelled) setItems(r);
    }).catch((e) => {
      if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load trending");
    });
    return () => {
      cancelled = true;
    };
  }, [kind, fetchTrending]);
  function scroll(dir) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block h-2.5 w-2.5 rounded-full ${accent}` }),
        title
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => scroll(-1), "aria-label": "Scroll left", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => scroll(1), "aria-label": "Scroll right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }) })
      ] })
    ] }),
    error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-4 text-sm text-destructive border border-destructive/30", children: error }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: scrollRef,
        className: "flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth no-scrollbar",
        children: !items ? Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 snap-start w-[150px] md:w-[170px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full rounded-xl overflow-hidden shimmer",
              style: { aspectRatio: "1 / 1.481" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 mt-2 w-3/4" })
        ] }, i)) : items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TrendingCard,
          {
            item: it,
            category: CAT[kind]
          },
          it.tmdbId
        ))
      }
    )
  ] });
}
function TrendingCardImpl({
  item,
  category
}) {
  const id = makeId(category, item.tmdbId);
  const [inList, setInList] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
    exists(id).then(setInList).catch(() => setInList(false));
  }, [id]);
  async function quickAdd(e) {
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
        updatedAt: Date.now()
      });
      setInList(true);
      toast.success(`Added "${item.title}" to Plan to Watch`);
      window.dispatchEvent(new Event("ct:items-changed"));
    } catch (e2) {
      toast.error(e2 instanceof Error ? e2.message : "Add failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 snap-start w-[150px] md:w-[170px] flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full relative z-50 cursor-pointer pointer-events-auto select-none rounded-xl overflow-hidden shadow-elegant border border-border/40 hover:border-primary/40 transition group",
        style: { aspectRatio: "1 / 1.481" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted relative w-full h-full", children: [
          item.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            LazyImage,
            {
              src: item.poster,
              alt: item.title,
              className: "transition w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center text-muted-foreground text-xs p-2 text-center bg-card", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-6 w-6 fill-current translate-x-0.5" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition pointer-events-none" }),
          item.tmdbRating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-2 right-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/90 text-black pointer-events-none", children: [
            "★ ",
            item.tmdbRating.toFixed(1)
          ] }) : null,
          item.industry ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 left-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-black/65 text-white border border-white/10 max-w-[70%] truncate pointer-events-none", children: item.industry }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: quickAdd,
              disabled: busy || inList === true,
              "aria-label": inList ? "Already in list" : "Quick add",
              className: "absolute bottom-2 right-2 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow hover:scale-110 transition disabled:opacity-70 cursor-pointer",
              children: inList ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 px-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold truncate", children: item.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: item.year ?? "—" })
    ] })
  ] });
}
const TrendingCard = reactExports.memo(TrendingCardImpl);
function DashboardPage() {
  const items = useMediaStore((s) => s.items);
  const loaded = useMediaStore((s) => s.loaded);
  const refresh = useMediaStore((s) => s.refresh);
  reactExports.useEffect(() => {
    if (!loaded) refresh();
  }, [loaded, refresh]);
  const counts = reactExports.useMemo(() => {
    const by = (cat, watchedOnly = false) => items.filter((x) => x.category === cat && (!watchedOnly || x.status === "watched")).length;
    return {
      movies: by("movie"),
      series: by("series"),
      anime: by("anime"),
      movies_watched: by("movie", true),
      series_completed: by("series", true),
      anime_watched: by("anime", true)
    };
  }, [items]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-aurora min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-8 space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight", children: [
        "Your ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "CineTrack" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground mt-1", children: "Trending this week · your independent counters · everything in one glance." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CounterCard, { to: "/movies", label: "Total Movies Watched", emoji: "🎬", value: counts.movies_watched, secondary: `${counts.movies} Total in your library`, gradient: "from-orange-500/30 via-rose-500/20 to-amber-500/10", ring: "ring-orange-500/40", accent: "text-orange-300" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CounterCard, { to: "/series", label: "Total Web Series Completed", emoji: "📺", value: counts.series_completed, secondary: `${counts.series} Total in your library`, gradient: "from-sky-500/30 via-indigo-500/20 to-cyan-500/10", ring: "ring-sky-500/40", accent: "text-sky-300" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CounterCard, { to: "/anime", label: "Total Anime Watched", emoji: "🌸", value: counts.anime_watched, secondary: `${counts.anime} Total in your library`, gradient: "from-fuchsia-500/30 via-pink-500/20 to-purple-500/10", ring: "ring-fuchsia-500/40", accent: "text-fuchsia-300" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingRow, { kind: "movie", title: "Trending Movies This Week", accent: "bg-orange-400" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingRow, { kind: "series", title: "Trending Web Series This Week", accent: "bg-sky-400" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingRow, { kind: "anime", title: "Trending Anime This Week", accent: "bg-fuchsia-400" })
  ] }) }) });
}
function CounterCard({
  to,
  label,
  emoji,
  value,
  secondary,
  gradient,
  ring,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: `group relative glass rounded-3xl p-6 border border-border/50 ring-1 ${ring} overflow-hidden transition hover:-translate-y-0.5 hover:shadow-elegant`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 pointer-events-none` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: emoji }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-5xl font-bold ${accent}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NumberTicker, { value }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: secondary }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 opacity-50 group-hover:translate-x-1 transition" })
      ] })
    ] })
  ] });
}
export {
  DashboardPage as component
};
