import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { I as Input, B as Button } from "./router-BNrGAtEU.mjs";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-Bklmns0P.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { D as DetailsModal } from "./details-modal-BRnSM-fq.mjs";
import { P as PageTransition } from "./page-transition-B1bmA6zc.mjs";
import { d as subscribeFeed, e as loadFeed, t as toggleLike, h as loadComments, j as addComment } from "./social-Bpqlyo1E.mjs";
import "../_libs/idb.mjs";
import "../_libs/seroval.mjs";
import { x as Send, i as LoaderCircle, y as CirclePlay, S as Sparkles, T as Tv, F as Film, u as Star, H as Heart, M as MessageCircle } from "../_libs/lucide-react.mjs";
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
import "../_libs/radix-ui__react-avatar.mjs";
import "../_libs/@radix-ui/react-use-is-hydrated+[...].mjs";
import "../_libs/use-sync-external-store.mjs";
import "./createSsrRpc-Bvy5rdjI.mjs";
import "./server-WIAnQ0Eq.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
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
import "./skeleton-DGlVEHfk.mjs";
import "./tmdb.functions-Cd9pf_T7.mjs";
import "./auth-middleware-BBoQAbU0.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/zod.mjs";
const CAT_ICON = {
  movie: Film,
  series: Tv,
  anime: Sparkles
};
const LINKS_KEY = "ct_bhai_ye_dekh_links";
function parseYouTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split("/")[0];
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
  } catch {
  }
  return null;
}
function parseInstagramId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("instagram.com")) {
      const m = u.pathname.match(/\/(reel|p)\/([^/]+)/);
      return m ? m[2] : null;
    }
  } catch {
  }
  return null;
}
function loadLinks() {
  try {
    return JSON.parse(localStorage.getItem(LINKS_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveLinks(links) {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}
function FeedPage() {
  const [rows, setRows] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [details, setDetails] = reactExports.useState(null);
  const [videoLinks, setVideoLinks] = reactExports.useState(loadLinks);
  const [linkDraft, setLinkDraft] = reactExports.useState("");
  function addVideoLink() {
    const url = linkDraft.trim();
    if (!url) return;
    try {
      new URL(url);
    } catch {
      toast.error("Please enter a valid URL");
      return;
    }
    const isYT = url.includes("youtube.com") || url.includes("youtu.be");
    const isIG = url.includes("instagram.com");
    if (!isYT && !isIG) {
      toast.error("Only YouTube and Instagram links are supported");
      return;
    }
    const link = {
      id: `vl_${Date.now()}`,
      url,
      addedAt: Date.now()
    };
    const updated = [link, ...videoLinks];
    setVideoLinks(updated);
    saveLinks(updated);
    setLinkDraft("");
    toast.success("Link added! 🎬");
  }
  function removeVideoLink(id) {
    const updated = videoLinks.filter((l) => l.id !== id);
    setVideoLinks(updated);
    saveLinks(updated);
    toast.success("Link removed");
  }
  async function refresh() {
    try {
      setRows(await loadFeed());
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Feed failed");
    } finally {
      setLoading(false);
    }
  }
  reactExports.useEffect(() => {
    refresh();
    const unsub = subscribeFeed(refresh);
    return unsub;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Dosto ka Adda" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Live activity from the friends you follow." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "glass rounded-2xl border border-border/50 p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🔥" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold", children: "Bhai Ye Dekh" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: linkDraft, onChange: (e) => setLinkDraft(e.target.value), onKeyDown: (e) => e.key === "Enter" && addVideoLink(), placeholder: "Paste YouTube / Instagram link…", className: "flex-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", onClick: addVideoLink, disabled: !linkDraft.trim(), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4 mr-1" }),
          " Share"
        ] })
      ] }),
      videoLinks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: videoLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(VideoLinkCard, { link, onRemove: removeVideoLink }, link.id)) })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin" }) }) : !rows.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8 text-center border border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-semibold", children: "It's quiet here…" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Follow some friends from your Profile tab to see their activity." })
    ] }) : rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityCard, { row: r, onChanged: refresh, onOpen: setDetails }, r.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DetailsModal, { item: details, onClose: () => setDetails(null) })
  ] }) });
}
function VideoLinkCard({
  link,
  onRemove
}) {
  const ytId = parseYouTubeId(link.url);
  const igId = parseInstagramId(link.url);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative glass rounded-xl border border-border/50 overflow-hidden", children: [
    ytId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full", style: {
      aspectRatio: "16 / 9"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: `https://www.youtube.com/embed/${ytId}`, title: "YouTube video", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: true, className: "absolute inset-0 w-full h-full" }) }) : igId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-3 p-4 hover:bg-accent/30 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "h-6 w-6 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: "Instagram Reel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: link.url })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-3 p-4 hover:bg-accent/30 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "h-6 w-6 text-muted-foreground shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate flex-1", children: link.url })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onRemove(link.id), className: "absolute top-2 right-2 z-10 h-6 w-6 rounded-full bg-black/60 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer hover:bg-destructive", title: "Remove", children: "✕" })
  ] });
}
function verbLine(r) {
  switch (r.kind) {
    case "added":
      return "added";
    case "status_change":
      return `moved to ${r.payload?.to ?? ""}`;
    case "rated":
      return `rated ★ ${r.payload?.rating ?? ""}`;
    case "favorited":
      return "favorited";
    default:
      return "updated";
  }
}
function ActivityCard({
  row,
  onChanged,
  onOpen
}) {
  const [showComments, setShowComments] = reactExports.useState(false);
  const [comments, setComments] = reactExports.useState([]);
  const [draft, setDraft] = reactExports.useState("");
  const [posting, setPosting] = reactExports.useState(false);
  const [liking, setLiking] = reactExports.useState(false);
  const Icon = CAT_ICON[row.media_category ?? ""] ?? Star;
  async function onLike() {
    setLiking(true);
    try {
      await toggleLike(row.id, !!row.liked_by_me);
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Like failed");
    } finally {
      setLiking(false);
    }
  }
  async function openComments() {
    setShowComments((v) => !v);
    if (!showComments) setComments(await loadComments(row.id));
  }
  async function postComment() {
    if (!draft.trim()) return;
    setPosting(true);
    try {
      await addComment(row.id, draft);
      setDraft("");
      setComments(await loadComments(row.id));
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Comment failed");
    } finally {
      setPosting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "glass rounded-2xl border border-border/50 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "p-4 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
        username: row.profile?.username ?? ""
      }, className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "hover:ring-2 hover:ring-primary/40 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: row.profile?.avatar_url ?? void 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: (row.profile?.username ?? "U").slice(0, 2).toUpperCase() })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
            username: row.profile?.username ?? ""
          }, className: "font-semibold hover:underline", children: row.profile?.display_name || row.profile?.username || "User" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: verbLine(row) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: new Date(row.created_at).toLocaleString() })
      ] })
    ] }),
    row.media_title && (() => {
      const parts = (row.media_id ?? "").split(":");
      const tmdbId = parts.length === 2 ? Number(parts[1]) : NaN;
      const cat = parts[0] || "movie";
      const canOpen = Number.isFinite(tmdbId) && tmdbId > 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
        const movie = {
          id: row.media_id,
          tmdbId,
          category: cat,
          title: row.media_title,
          poster: row.media_poster
        };
        console.log("Clicked Movie Data:", movie);
        if (canOpen) {
          onOpen({
            tmdbId,
            category: cat,
            title: row.media_title,
            poster: row.media_poster ?? void 0
          });
        }
      }, disabled: !canOpen, className: "w-full text-left px-4 pb-3 flex gap-3 group/media hover:bg-accent/30 transition disabled:cursor-default", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 w-20 shrink-0", children: [
          row.media_poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: row.media_poster, alt: row.media_title, className: "h-full w-full rounded-lg object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-lg bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 opacity-40" }) }),
          canOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-lg bg-black/0 group-hover/media:bg-black/40 transition flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "h-7 w-7 text-white opacity-0 group-hover/media:opacity-90 transition pointer-events-none" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-muted-foreground" }),
            row.media_title
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground capitalize", children: row.media_category })
        ] })
      ] });
    })(),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-2 pb-2 flex items-center gap-1 border-t border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "ghost", onClick: onLike, disabled: liking, className: "gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `h-4 w-4 ${row.liked_by_me ? "fill-rose-500 text-rose-500" : ""}` }),
        row.like_count ?? 0
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "ghost", onClick: openComments, className: "gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
        row.comment_count ?? 0
      ] })
    ] }),
    showComments && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 space-y-3 border-t border-border/40 pt-3", children: [
      comments.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-7 w-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: c.profile?.avatar_url ?? void 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-[10px]", children: (c.profile?.username ?? "U").slice(0, 2).toUpperCase() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: c.profile?.display_name || c.profile?.username }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.body }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: new Date(c.created_at).toLocaleString() })
        ] })
      ] }, c.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: draft, onChange: (e) => setDraft(e.target.value), onKeyDown: (e) => e.key === "Enter" && !posting && postComment(), placeholder: "Write a comment…", maxLength: 1e3 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", onClick: postComment, disabled: posting || !draft.trim(), children: posting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }) })
      ] })
    ] })
  ] });
}
export {
  FeedPage as component
};
