import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useServerFn } from "./createSsrRpc-Bvy5rdjI.mjs";
import { a as tmdbUpcomingIndia, b as tmdbUpcomingCustom } from "./tmdb.functions-Cd9pf_T7.mjs";
import { L as LazyImage } from "./lazy-image-C8g662Wh.mjs";
import { D as DetailsModal } from "./details-modal-BRnSM-fq.mjs";
import { B as Button } from "./router-BNrGAtEU.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/idb.mjs";
import { C as CalendarDays, F as Film, T as Tv, z as Play, G as ChevronLeft, m as ChevronRight } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "./auth-middleware-BBoQAbU0.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/zod.mjs";
import "../_libs/react-youtube.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-deep-equal.mjs";
import "../_libs/youtube-player.mjs";
import "../_libs/sister.mjs";
import "../_libs/load-script.mjs";
import "../_libs/debug.mjs";
import "tty";
import "fs";
import "net";
import "../_libs/ms.mjs";
import "./dialog-DEXRgT00.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "./skeleton-DGlVEHfk.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-C4x1U8zH.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-tabs.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const TABS = [{
  kind: "movie",
  label: "Indian Movies",
  icon: Film
}, {
  kind: "series",
  label: "Indian Web Series",
  icon: Tv
}];
const TABS_NAV = [{
  id: "released",
  label: "Released"
}, {
  id: "upcoming",
  label: "Upcoming"
}, {
  id: "announced",
  label: "Announced"
}];
function ComingSoonPage() {
  const fetchUpcoming = useServerFn(tmdbUpcomingIndia);
  const fetchCustomUpcoming = useServerFn(tmdbUpcomingCustom);
  const [kind, setKind] = reactExports.useState("movie");
  const [activeTab, setActiveTab] = reactExports.useState("upcoming");
  const [cache, setCache] = reactExports.useState({
    movie: null,
    series: null
  });
  const [error, setError] = reactExports.useState(null);
  const [kdramas, setKdramas] = reactExports.useState(null);
  const [hollywood, setHollywood] = reactExports.useState(null);
  const [loadingCustom, setLoadingCustom] = reactExports.useState(false);
  const [selectedMovie, setSelectedMovie] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (cache[kind] !== null) return;
    let cancelled = false;
    setError(null);
    fetchUpcoming({
      data: {
        kind
      }
    }).then((r) => {
      if (!cancelled) setCache((c) => ({
        ...c,
        [kind]: r
      }));
    }).catch((e) => {
      if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
    });
    return () => {
      cancelled = true;
    };
  }, [kind, cache, fetchUpcoming]);
  reactExports.useEffect(() => {
    let cancelled = false;
    setLoadingCustom(true);
    Promise.all([fetchCustomUpcoming({
      data: {
        category: "kdrama"
      }
    }), fetchCustomUpcoming({
      data: {
        category: "hollywood"
      }
    })]).then(([kd, hw]) => {
      if (!cancelled) {
        setKdramas(kd);
        setHollywood(hw);
      }
    }).catch((e) => {
      console.error("Failed to load custom upcoming", e);
    }).finally(() => {
      if (!cancelled) setLoadingCustom(false);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchCustomUpcoming]);
  const items = cache[kind];
  const todayStr = reactExports.useMemo(() => {
    const d = /* @__PURE__ */ new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);
  const filterByTab = reactExports.useCallback((list) => {
    if (!list) return null;
    return list.filter((it) => {
      if (activeTab === "released") {
        return it.releaseDate && it.releaseDate < todayStr;
      }
      if (activeTab === "upcoming") {
        return it.releaseDate && it.releaseDate >= todayStr;
      }
      return !it.releaseDate;
    });
  }, [activeTab, todayStr]);
  const sorted = reactExports.useMemo(() => {
    if (!items) return null;
    return [...items].sort((a, b) => (a.releaseDate || "").localeCompare(b.releaseDate || ""));
  }, [items]);
  const filteredSorted = reactExports.useMemo(() => {
    return filterByTab(sorted);
  }, [sorted, filterByTab]);
  const filteredKdramas = reactExports.useMemo(() => {
    return filterByTab(kdramas);
  }, [kdramas, filterByTab]);
  const filteredHollywood = reactExports.useMemo(() => {
    return filterByTab(hollywood);
  }, [hollywood, filterByTab]);
  const kdramaTitle = reactExports.useMemo(() => {
    if (activeTab === "released") return "Released K-Dramas (Hindi Dubbed) 🇰🇷";
    if (activeTab === "announced") return "Announced K-Dramas (Hindi Dubbed) 🇰🇷";
    return "Upcoming K-Dramas (Hindi Dubbed) 🇰🇷";
  }, [activeTab]);
  const hollywoodTitle = reactExports.useMemo(() => {
    if (activeTab === "released") return "Released Hollywood Hits 🎬";
    if (activeTab === "announced") return "Announced Hollywood Hits 🎬";
    return "Popular Hollywood Releases 🎬";
  }, [activeTab]);
  const currentMonthStats = reactExports.useMemo(() => {
    if (!filteredSorted) return {
      thisMonth: [],
      others: []
    };
    const now = /* @__PURE__ */ new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const thisMonth = [];
    const others = [];
    filteredSorted.forEach((it) => {
      if (!it.releaseDate) {
        others.push(it);
        return;
      }
      const parts = it.releaseDate.split("-");
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const monthIndex = parseInt(parts[1], 10) - 1;
        if (year === currentYear && monthIndex === currentMonth) {
          thisMonth.push(it);
        } else {
          others.push(it);
        }
      } else {
        others.push(it);
      }
    });
    return {
      thisMonth,
      others
    };
  }, [filteredSorted]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-aurora min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-7 w-7 text-primary" }),
          "Coming Soon ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "India & Global" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Tracking highly anticipated upcoming releases across India, Korea, and Hollywood." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative border-b border-white/10 pb-px flex gap-6", children: TABS_NAV.map((tab) => {
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActiveTab(tab.id), className: `relative pb-3 text-sm font-medium transition-colors cursor-pointer duration-200 outline-none ${isActive ? "text-white" : "text-muted-foreground hover:text-white"}`, children: [
          tab.label,
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layoutId: "activeTabUnderline", className: "absolute bottom-0 left-0 right-0 h-[2.5px] bg-white rounded-full", transition: {
            type: "spring",
            stiffness: 380,
            damping: 30
          } })
        ] }, tab.id);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: TABS.map(({
        kind: k,
        label,
        icon: Icon
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setKind(k), className: `inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${kind === k ? "bg-primary text-primary-foreground shadow-glow" : "glass text-muted-foreground hover:text-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
        " ",
        label
      ] }, k)) }),
      error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-4 text-sm text-destructive border border-destructive/30", children: error }) : !filteredSorted ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4", children: Array.from({
        length: 10
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-xl shimmer", style: {
          aspectRatio: "1 / 1.481"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 shimmer rounded w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 shimmer rounded w-1/2" })
      ] }, i)) }) : filteredSorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8 text-center text-sm text-muted-foreground", children: [
        "No ",
        activeTab,
        " Indian ",
        kind === "movie" ? "movies" : "series",
        " found."
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
        currentMonthStats.thisMonth.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4 p-5 glass rounded-3xl border border-primary/20 bg-primary/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold tracking-tight text-gradient flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🔥" }),
            " Releasing This Month (",
            currentMonthStats.thisMonth.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4", children: currentMonthStats.thisMonth.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingCard, { item: it, kind, onClick: () => setSelectedMovie(it) }, it.tmdbId)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", children: [
          currentMonthStats.thisMonth.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold tracking-tight text-muted-foreground", children: "Later Releases" }),
          currentMonthStats.others.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-8 text-center text-sm text-muted-foreground", children: "No further releases found." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4", children: currentMonthStats.others.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingCard, { item: it, kind, onClick: () => setSelectedMovie(it) }, it.tmdbId)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingRow, { title: kdramaTitle, items: filteredKdramas, loading: loadingCustom, activeTab, onClick: (movie) => setSelectedMovie(movie) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingRow, { title: hollywoodTitle, items: filteredHollywood, loading: loadingCustom, activeTab, onClick: (movie) => setSelectedMovie(movie) })
    ] }),
    selectedMovie && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailsModal, { item: {
      tmdbId: selectedMovie.tmdbId,
      category: selectedMovie.industry === "K-Drama" ? "series" : kind === "series" ? "series" : "movie",
      title: selectedMovie.title,
      poster: selectedMovie.poster,
      industry: selectedMovie.industry,
      isDubbed: selectedMovie.industry === "K-Drama" || selectedMovie.title.toLowerCase().includes("dubbed") ? true : void 0,
      language: selectedMovie.industry === "K-Drama" || selectedMovie.title.toLowerCase().includes("dubbed") ? "Hindi" : void 0
    }, onClose: () => setSelectedMovie(null) })
  ] });
}
function formatReleaseDate(iso) {
  if (!iso) return {
    full: "TBA",
    rel: ""
  };
  const d = /* @__PURE__ */ new Date(iso + "T00:00:00");
  const full = d.toLocaleDateString(void 0, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  const days = Math.round((d.getTime() - Date.now()) / 864e5);
  const rel = days <= 0 ? "Today" : days === 1 ? "Tomorrow" : days < 30 ? `in ${days} days` : days < 365 ? `in ${Math.round(days / 30)} mo` : `in ${Math.round(days / 365)} yr`;
  return {
    full,
    rel
  };
}
function UpcomingCard({
  item,
  onClick
}) {
  const {
    full,
    rel
  } = formatReleaseDate(item.releaseDate);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group text-left rounded-xl transition flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full relative z-50 cursor-pointer pointer-events-auto select-none aspect-[1/1.481] rounded-xl overflow-hidden", onClick, children: [
      item.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx(LazyImage, { src: item.poster, alt: item.title, className: "h-full w-full object-cover animate-fade-in" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center text-muted-foreground text-xs px-2 text-center bg-card", children: item.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-6 w-6 fill-current translate-x-0.5" }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 px-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold truncate", children: item.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: full })
    ] })
  ] });
}
function UpcomingRow({
  title,
  items,
  loading,
  activeTab,
  onClick
}) {
  const scrollRef = reactExports.useRef(null);
  function scroll(dir) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * (el.clientWidth * 0.85),
      behavior: "smooth"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-3 pt-8 border-t border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl md:text-2xl font-bold tracking-tight", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => scroll(-1), "aria-label": "Scroll left", className: "cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => scroll(1), "aria-label": "Scroll right", className: "cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }) })
      ] })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto pb-2 no-scrollbar", children: Array.from({
      length: 5
    }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-[150px] md:w-[170px] space-y-2 animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-xl bg-muted", style: {
        aspectRatio: "1 / 1.481"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded mt-2 w-3/4" })
    ] }, i)) }) : !items?.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-6 text-center text-xs text-muted-foreground", children: [
      "No ",
      activeTab,
      " titles found."
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: scrollRef, className: "flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth no-scrollbar", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 snap-start w-[150px] md:w-[170px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingCard, { item: it, kind: it.industry === "K-Drama" ? "series" : "movie", onClick: () => onClick(it) }) }, it.tmdbId)) })
  ] });
}
export {
  ComingSoonPage as component
};
