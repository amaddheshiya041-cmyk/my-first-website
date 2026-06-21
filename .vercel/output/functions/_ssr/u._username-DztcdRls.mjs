import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./page-transition-B1bmA6zc.mjs";
import { N as NumberTicker } from "./number-ticker-C8OIqyEO.mjs";
import { u as useServerFn, c as createSsrRpc } from "./createSsrRpc-Bvy5rdjI.mjs";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-Bklmns0P.mjs";
import { R as Route, u as useAuth, B as Button, T as Tabs, a as TabsList, b as TabsTrigger, d as TabsContent, m as makeId, p as putItem } from "./router-BNrGAtEU.mjs";
import { S as Skeleton } from "./skeleton-DGlVEHfk.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import { i as isFollowing, c as unfollow, f as follow } from "./social-Bpqlyo1E.mjs";
import "../_libs/idb.mjs";
import "../_libs/seroval.mjs";
import { A as ArrowLeft, i as LoaderCircle, H as Heart, u as Star, F as Film, T as Tv, S as Sparkles, z as Play } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
import "../_libs/radix-ui__react-avatar.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/@radix-ui/react-use-is-hydrated+[...].mjs";
import "../_libs/use-sync-external-store.mjs";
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
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
const ByUsernameSchema = objectType({
  username: stringType().min(1).max(64)
});
const getPublicProfile = createServerFn({
  method: "POST"
}).inputValidator((d) => ByUsernameSchema.parse(d)).handler(createSsrRpc("395a9f93db0c489a47cbc4380554985d3c9f1ae09512ee49a8420b2524e5b1d8"));
function PublicProfilePage() {
  const {
    username
  } = Route.useParams();
  const {
    user
  } = useAuth();
  const fetchProfile = useServerFn(getPublicProfile);
  const [profile, setProfile] = reactExports.useState(void 0);
  const [follows, setFollows] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
    let cancelled = false;
    setProfile(void 0);
    fetchProfile({
      data: {
        username
      }
    }).then((p) => {
      if (!cancelled) setProfile(p);
    }).catch((e) => {
      if (!cancelled) {
        toast.error(e instanceof Error ? e.message : "Failed to load profile");
        setProfile(null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [username, fetchProfile]);
  reactExports.useEffect(() => {
    if (!profile || !user || profile.id === user.id) {
      setFollows(null);
      return;
    }
    isFollowing(profile.id).then(setFollows).catch(() => setFollows(false));
  }, [profile, user]);
  async function toggleFollow() {
    if (!profile) return;
    setBusy(true);
    try {
      if (follows) {
        await unfollow(profile.id);
        setFollows(false);
        toast.success(`Unfollowed @${profile.username}`);
      } else {
        await follow(profile.id);
        setFollows(true);
        toast.success(`Following @${profile.username}`);
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }
  if (profile === void 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 w-full rounded-3xl" })
    ] });
  }
  if (profile === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-16 text-center space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "No such user" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
        `We couldn't find anyone with username "`,
        username,
        '".'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profile", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "secondary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-1" }),
        " Back to your profile"
      ] }) })
    ] });
  }
  const isMe = user?.id === profile.id;
  const movies = profile.items.filter((i) => i.category === "movie");
  const series = profile.items.filter((i) => i.category === "series");
  const anime = profile.items.filter((i) => i.category === "anime");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-aurora min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50 flex flex-wrap items-start gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-24 w-24 ring-2 ring-primary/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: profile.avatar_url ?? void 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-2xl", children: (profile.username || "U").slice(0, 2).toUpperCase() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[220px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: profile.display_name || profile.username }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            "@",
            profile.username
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
          profile.followers,
          " followers · ",
          profile.following,
          " following"
        ] }),
        profile.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-3 max-w-2xl whitespace-pre-wrap", children: profile.bio }),
        !isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: follows ? "secondary" : "default", onClick: toggleFollow, disabled: busy || follows === null, children: [
          busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin mr-1.5" }),
          follows ? "Unfollow" : "Follow"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FriendCounter, { emoji: "🎬", label: "Movies Watched", value: profile.counts.movies_watched, total: profile.counts.movies, accent: "text-orange-300", ring: "ring-orange-500/40", gradient: "from-orange-500/30 via-rose-500/20 to-amber-500/10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FriendCounter, { emoji: "📺", label: "Web Series Completed", value: profile.counts.series_completed, total: profile.counts.series, accent: "text-sky-300", ring: "ring-sky-500/40", gradient: "from-sky-500/30 via-indigo-500/20 to-cyan-500/10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FriendCounter, { emoji: "🌸", label: "Anime Watched", value: profile.counts.anime_watched, total: profile.counts.anime, accent: "text-fuchsia-300", ring: "ring-fuchsia-500/40", gradient: "from-fuchsia-500/30 via-pink-500/20 to-purple-500/10" })
    ] }),
    profile.top_favorites?.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "glass rounded-3xl p-6 border border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4 text-rose-400" }),
        " All-Time Top 4"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: profile.top_favorites.slice(0, 4).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl overflow-hidden glass border border-border/50", style: {
        aspectRatio: "1 / 1.481"
      }, children: f.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: f.poster, alt: f.title, className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-8 w-8 opacity-40" }) }) }, f.tmdbId)) })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "movies", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "grid grid-cols-3 max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "movies", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "h-3.5 w-3.5 mr-1.5" }),
          "Movies (",
          movies.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "series", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tv, { className: "h-3.5 w-3.5 mr-1.5" }),
          "Series (",
          series.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "anime", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 mr-1.5" }),
          "Anime (",
          anime.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "movies", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PublicGrid, { items: movies, isMe }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "series", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PublicGrid, { items: series, isMe }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "anime", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PublicGrid, { items: anime, isMe }) })
    ] })
  ] }) }) });
}
function FriendCounter({
  emoji,
  label,
  value,
  total,
  accent,
  ring,
  gradient
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative glass rounded-3xl p-6 border border-border/50 ring-1 ${ring} overflow-hidden`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 pointer-events-none` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: emoji }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-[0.18em] text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-5xl font-bold ${accent}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NumberTicker, { value }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
        total,
        " Total in library"
      ] })
    ] })
  ] });
}
function PublicGrid({
  items,
  isMe
}) {
  const [addingIds, setAddingIds] = reactExports.useState(/* @__PURE__ */ new Set());
  async function addToMyList(it, e) {
    e.stopPropagation();
    if (addingIds.has(it.id)) return;
    setAddingIds((prev) => new Set(prev).add(it.id));
    try {
      const newItem = {
        id: makeId(it.category, it.tmdbId, it.title),
        tmdbId: it.tmdbId,
        category: it.category,
        title: it.title,
        year: it.year,
        poster: it.poster,
        industry: it.industry,
        genres: it.genres,
        tmdbRating: it.tmdbRating,
        status: "plan",
        favorite: false,
        rating: void 0,
        seasons: void 0,
        episodes: void 0,
        runtimeMinutes: void 0,
        notes: void 0,
        addedAt: Date.now(),
        updatedAt: Date.now()
      };
      await putItem(newItem);
      toast.success("Added!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add");
    } finally {
      setAddingIds((prev) => {
        const next = new Set(prev);
        next.delete(it.id);
        return next;
      });
    }
  }
  if (!items.length) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-10 text-center text-sm text-muted-foreground", children: "Nothing here yet." });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(PublicGridCard, { it, isMe, addingIds, addToMyList }, it.id)) });
}
function PublicGridCard({
  it,
  isMe,
  addingIds,
  addToMyList
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative rounded-2xl overflow-hidden glass border border-border/50 text-left focus-within:ring-2 focus-within:ring-primary/60 transition flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full relative z-50 cursor-pointer pointer-events-auto select-none", style: {
      aspectRatio: "1 / 1.481"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted relative w-full h-full", children: [
      it.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.poster, alt: it.title, loading: "lazy", className: "h-full w-full object-cover animate-fade-in" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center text-muted-foreground text-xs px-2 text-center bg-card", children: it.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-6 w-6 fill-current translate-x-0.5" }) }) }),
      it.industry && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 left-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-black/65 text-white border border-white/10 max-w-[80%] truncate pointer-events-none", children: it.industry }),
      it.tmdbRating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-2 right-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/90 text-black pointer-events-none", children: [
        "★ ",
        it.tmdbRating.toFixed(1)
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-black/60 text-white capitalize border border-white/10 pointer-events-none", children: it.status }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition pointer-events-none" }),
      !isMe && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.button, { type: "button", onClick: (e) => addToMyList(it, e), disabled: addingIds.has(it.id), whileHover: {
        scale: 1.08
      }, whileTap: {
        scale: 1.22
      }, transition: {
        type: "spring",
        stiffness: 500,
        damping: 12
      }, className: "absolute bottom-2 right-2 z-10 flex items-center gap-1 px-2 py-1 rounded-full bg-primary/90 text-primary-foreground text-[10px] font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-primary disabled:opacity-60 cursor-pointer", title: "Add to My List", children: addingIds.has(it.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "➕ Add" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5 flex flex-col gap-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold truncate", title: it.title, children: it.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: it.year ?? "—" })
    ] })
  ] });
}
export {
  PublicProfilePage as component
};
