import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { l as listItems, I as Input, B as Button } from "./router-BNrGAtEU.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import "../_libs/idb.mjs";
import { S as Sparkles, d as Share2, o as Copy } from "../_libs/lucide-react.mjs";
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
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function encodeProfile(p) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(p))));
}
function decodeProfile(s) {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  } catch {
    return null;
  }
}
function buildProfile(items, name) {
  const genreMap = /* @__PURE__ */ new Map();
  items.forEach((i) => i.genres.forEach((g) => genreMap.set(g, (genreMap.get(g) ?? 0) + 1)));
  const topGenres = [...genreMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([g]) => g);
  const titles = items.filter((i) => i.status === "watched" && (i.rating ?? i.tmdbRating ?? 0) >= 7).sort((a, b) => (b.rating ?? b.tmdbRating ?? 0) - (a.rating ?? a.tmdbRating ?? 0)).slice(0, 30).map((i) => i.title);
  return {
    name,
    topGenres,
    titles
  };
}
function ShareTaste() {
  const [items, setItems] = reactExports.useState([]);
  const [name, setName] = reactExports.useState("Me");
  const [link, setLink] = reactExports.useState("");
  const [friend, setFriend] = reactExports.useState(null);
  reactExports.useEffect(() => {
    listItems().then(setItems);
  }, []);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    const m = hash.match(/data=([^&]+)/);
    if (m) {
      const p = decodeProfile(decodeURIComponent(m[1]));
      if (p) setFriend(p);
    }
  }, []);
  function generate() {
    const profile = buildProfile(items, name || "Friend");
    const encoded = encodeProfile(profile);
    const url = `${window.location.origin}/share-taste#data=${encodeURIComponent(encoded)}`;
    setLink(url);
    navigator.clipboard.writeText(url).then(() => toast.success("Link copied!")).catch(() => {
    });
  }
  const match = reactExports.useMemo(() => {
    if (!friend) return null;
    const me = buildProfile(items, "You");
    const titleSet = new Set(me.titles.map((t) => t.toLowerCase()));
    const common = friend.titles.filter((t) => titleSet.has(t.toLowerCase()));
    const genreSet = new Set(me.topGenres.map((g) => g.toLowerCase()));
    const commonGenres = friend.topGenres.filter((g) => genreSet.has(g.toLowerCase()));
    const titleScore = friend.titles.length ? common.length / Math.min(friend.titles.length, me.titles.length || 1) * 100 : 0;
    const genreScore = friend.topGenres.length ? commonGenres.length / Math.min(friend.topGenres.length, me.topGenres.length || 1) * 100 : 0;
    const score = Math.round(titleScore * 0.65 + genreScore * 0.35);
    return {
      score: Math.min(100, score),
      common,
      commonGenres
    };
  }, [friend, items]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-aurora min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-10 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
        " Friend Match"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight mt-3", children: [
        "Share Your ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "Taste Profile" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Generate a link. When a friend opens it on their CineTrack Pro, they'll see your match %." })
    ] }),
    friend && match && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-8 text-center border border-border/50 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-muted-foreground", children: "Taste Match" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-7xl font-black text-gradient my-3", children: [
        match.score,
        "%"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg", children: [
        "Your taste matches ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
          match.score,
          "%"
        ] }),
        " with",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: friend.name }),
        "!"
      ] }),
      match.common.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: "Both loved" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-1.5", children: match.common.slice(0, 12).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-1 rounded-full bg-primary/20 border border-primary/30", children: t }, t)) })
      ] }),
      match.commonGenres.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-2", children: "Shared genres" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-1.5", children: match.commonGenres.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-1 rounded-full glass", children: g }, g)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
        " Generate your link"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: name, onChange: (e) => setName(e.target.value), placeholder: "Your name (e.g. Abhishek)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: generate, className: "w-full", children: "Generate & copy link" }),
      link && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { readOnly: true, value: link, className: "font-mono text-xs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", onClick: () => navigator.clipboard.writeText(link).then(() => toast.success("Copied")), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Profile includes your top 5 genres & up to 30 highly-rated titles. Nothing is uploaded — encoded directly into the link." })
    ] })
  ] }) });
}
export {
  ShareTaste as component
};
