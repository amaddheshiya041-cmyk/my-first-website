import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { l as listItems } from "./router-BNrGAtEU.mjs";
import { N as NumberTicker } from "./number-ticker-C8OIqyEO.mjs";
import "../_libs/sonner.mjs";
import "../_libs/idb.mjs";
import { R as ResponsiveContainer, B as BarChart, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, C as Cell, P as PieChart, b as Pie } from "../_libs/recharts.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/es-toolkit.mjs";
import "../_libs/reselect.mjs";
import "../_libs/react-is.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/reduxjs__toolkit.mjs";
import "../_libs/redux.mjs";
import "../_libs/immer.mjs";
import "../_libs/redux-thunk.mjs";
import "../_libs/react-redux.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const REGIONS = [
  {
    id: "us",
    label: "USA (Hollywood)",
    match: (i) => /hollywood|us|usa|united states/i.test(i.industry ?? ""),
    d: "M 120 150 Q 180 120 280 140 L 320 220 Q 260 260 180 250 Q 130 220 120 150 Z"
  },
  {
    id: "in",
    label: "India (Bollywood & South)",
    match: (i) => /india|bollywood|hindi|tamil|telugu/i.test(i.industry ?? ""),
    d: "M 620 220 Q 670 200 700 240 L 690 310 Q 650 330 620 300 Q 600 260 620 220 Z"
  },
  {
    id: "kr",
    label: "South Korea (K-Drama)",
    match: (i) => /korea|korean/i.test(i.industry ?? ""),
    d: "M 820 200 Q 845 195 855 215 L 850 245 Q 830 250 820 235 Z"
  },
  {
    id: "jp",
    label: "Japan (Anime)",
    match: (i) => i.category === "anime" || /japan|anime/i.test(i.industry ?? ""),
    d: "M 870 195 Q 905 185 915 210 L 920 245 Q 895 255 875 235 Z"
  }
];
function WorldMapImpl({ items }) {
  const [active, setActive] = reactExports.useState(null);
  const counts = reactExports.useMemo(() => {
    const m = {};
    REGIONS.forEach((r) => m[r.id] = items.filter(r.match));
    return m;
  }, [items]);
  const activeRegion = REGIONS.find((r) => r.id === active);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-[1fr_280px] gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-background border border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 1000 500", className: "w-full h-auto", children: [
        Array.from({ length: 40 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: i * 73 % 1e3,
            cy: i * 41 % 500,
            r: "1",
            className: "fill-foreground/10"
          },
          i
        )),
        REGIONS.map((r) => {
          const isActive = active === r.id;
          const has = counts[r.id].length > 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                d: r.d,
                className: `cursor-pointer transition-all ${isActive ? "fill-primary" : has ? "fill-primary/60" : "fill-muted-foreground/20"} hover:fill-primary stroke-foreground/30`,
                strokeWidth: 1,
                onClick: () => setActive(r.id === active ? null : r.id)
              }
            ),
            has && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "text",
              {
                x: getCenter(r.d).x,
                y: getCenter(r.d).y,
                textAnchor: "middle",
                className: "fill-foreground font-bold pointer-events-none",
                fontSize: "14",
                children: counts[r.id].length
              }
            )
          ] }, r.id);
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 left-3 text-[10px] text-muted-foreground", children: "Click a region for details" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-4 border border-border/50", children: activeRegion ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: activeRegion.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mb-3", children: [
        counts[activeRegion.id].length,
        " title(s)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 max-h-72 overflow-auto pr-1", children: [
        counts[activeRegion.id].slice(0, 30).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-xs flex justify-between gap-2 py-1 border-b border-border/40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: it.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground shrink-0", children: it.year ?? "" })
            ]
          },
          it.id
        )),
        !counts[activeRegion.id].length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Nothing yet from this region." })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground mb-2", children: "Regions" }),
      REGIONS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setActive(r.id),
          className: "w-full flex justify-between items-center py-1.5 text-xs hover:text-foreground",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: r.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: counts[r.id].length })
          ]
        },
        r.id
      ))
    ] }) })
  ] });
}
function getCenter(d) {
  const nums = d.match(/-?\d+\.?\d*/g)?.map(Number) ?? [];
  let sx = 0, sy = 0, n = 0;
  for (let i = 0; i < nums.length - 1; i += 2) {
    sx += nums[i];
    sy += nums[i + 1];
    n++;
  }
  return n ? { x: sx / n, y: sy / n } : { x: 0, y: 0 };
}
const WorldMap = reactExports.memo(WorldMapImpl);
const COLORS = ["#f97316", "#22d3ee", "#a855f7", "#10b981", "#eab308", "#f43f5e", "#3b82f6", "#84cc16"];
function StatsPage() {
  const [items, setItems] = reactExports.useState([]);
  reactExports.useEffect(() => {
    listItems().then(setItems);
  }, []);
  const genreData = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    items.forEach((i) => i.genres.forEach((g) => map.set(g, (map.get(g) ?? 0) + 1)));
    return [...map.entries()].map(([name, value]) => ({
      name,
      value
    })).sort((a, b) => b.value - a.value).slice(0, 8);
  }, [items]);
  const statusData = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    items.forEach((i) => map.set(i.status, (map.get(i.status) ?? 0) + 1));
    return [...map.entries()].map(([name, value]) => ({
      name,
      value
    }));
  }, [items]);
  const totals = reactExports.useMemo(() => {
    const movies = items.filter((i) => i.category === "movie").length;
    const series = items.filter((i) => i.category === "series").length;
    const anime = items.filter((i) => i.category === "anime").length;
    const watched = items.filter((i) => i.status === "watched").length;
    return {
      movies,
      series,
      anime,
      watched,
      total: items.length
    };
  }, [items]);
  reactExports.useEffect(() => {
    const h = () => listItems().then(setItems);
    window.addEventListener("ct:items-changed", h);
    return () => window.removeEventListener("ct:items-changed", h);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-aurora min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight", children: [
        "Visual ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "Stats" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Where your taste lives on the world map." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-3", children: [{
      label: "Total",
      value: totals.total,
      accent: "text-gradient"
    }, {
      label: "Movies",
      value: totals.movies
    }, {
      label: "Web Series",
      value: totals.series
    }, {
      label: "Anime",
      value: totals.anime
    }, {
      label: "Watched",
      value: totals.watched
    }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-4 border border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: s.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-3xl font-bold mt-1 ${s.accent ?? ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NumberTicker, { value: s.value }) })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-3", children: "Interactive World Map" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WorldMap, { items })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-3", children: "Top Genres" }),
        genreData.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: genreData, layout: "vertical", margin: {
          left: 30
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { type: "number", stroke: "currentColor", opacity: 0.5, fontSize: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { dataKey: "name", type: "category", stroke: "currentColor", opacity: 0.7, fontSize: 11, width: 90 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", radius: [0, 6, 6, 0], children: genreData.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: COLORS[i % COLORS.length] }, i)) })
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-3", children: "Watch Status" }),
        statusData.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: statusData, dataKey: "value", nameKey: "name", innerRadius: 50, outerRadius: 100, paddingAngle: 3, children: statusData.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: COLORS[i % COLORS.length] }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8
          } })
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-3 justify-center", children: statusData.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs px-2 py-1 rounded-full glass capitalize", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-2 h-2 rounded-full mr-1.5", style: {
            background: COLORS[i % COLORS.length]
          } }),
          s.name,
          ": ",
          s.value
        ] }, s.name)) })
      ] })
    ] })
  ] }) });
}
function Empty() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[280px] flex items-center justify-center text-sm text-muted-foreground", children: "Add items to see analytics." });
}
export {
  StatsPage as component
};
