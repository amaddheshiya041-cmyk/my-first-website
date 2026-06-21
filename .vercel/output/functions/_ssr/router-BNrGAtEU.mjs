import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider, u as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useRouterState, L as Link } from "../_libs/tanstack__react-router.mjs";
import { I as redirect } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-C4x1U8zH.mjs";
import { S as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { R as Root2, T as Trigger, P as Portal2, C as Content2, L as Label2, I as Item2, S as Separator2, a as SubTrigger2, b as SubContent2, c as CheckboxItem2, d as ItemIndicator2, e as RadioItem2 } from "../_libs/radix-ui__react-dropdown-menu.mjs";
import { T as Toaster$1, t as toast } from "../_libs/sonner.mjs";
import { R as Root } from "../_libs/radix-ui__react-label.mjs";
import { R as Root2$1, L as List, T as Trigger$1, C as Content } from "../_libs/radix-ui__react-tabs.mjs";
import { R as Root2$2, V as Value, T as Trigger$2, I as Icon, P as Portal, C as Content2$1, a as Viewport, b as Item, c as ItemIndicator, d as ItemText, S as ScrollUpButton, e as ScrollDownButton, L as Label$1, f as Separator } from "../_libs/radix-ui__react-select.mjs";
import { o as openDB } from "../_libs/idb.mjs";
import { F as Film, L as LayoutDashboard, T as Tv, S as Sparkles, C as CalendarDays, H as Heart, B as BrainCircuit, a as ChartColumn, U as Users, b as ShieldAlert, c as Shuffle, d as Share2, D as Download, P as Palette, e as Type, f as User, g as Settings, h as LogOut, i as LoaderCircle, A as ArrowLeft, j as ChevronDown, k as Check, l as ChevronUp, m as ChevronRight, n as Circle } from "../_libs/lucide-react.mjs";
import { c as create } from "../_libs/zustand.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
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
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const appCss = "/assets/styles-BL7LMVy5.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const Ctx$1 = reactExports.createContext(null);
const THEMES = ["dark", "light", "cyber", "midnight"];
const FONTS = ["sans", "sci", "mono"];
function AppearanceProvider({ children }) {
  const [theme, setThemeState] = reactExports.useState("dark");
  const [font, setFontState] = reactExports.useState("sans");
  reactExports.useEffect(() => {
    try {
      const t = localStorage.getItem("ct-theme");
      const f = localStorage.getItem("ct-font");
      if (t && THEMES.includes(t)) setThemeState(t);
      if (f && FONTS.includes(f)) setFontState(f);
    } catch {
    }
  }, []);
  reactExports.useEffect(() => {
    const root = document.documentElement;
    THEMES.forEach((t) => root.classList.remove(`theme-${t}`));
    root.classList.add(`theme-${theme}`);
    root.classList.toggle("dark", theme !== "light");
    root.style.colorScheme = theme === "light" ? "light" : "dark";
    try {
      localStorage.setItem("ct-theme", theme);
    } catch {
    }
  }, [theme]);
  reactExports.useEffect(() => {
    const root = document.documentElement;
    FONTS.forEach((f) => root.classList.remove(`font-${f}`));
    root.classList.add(`font-${font}`);
    try {
      localStorage.setItem("ct-font", font);
    } catch {
    }
  }, [font]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx$1.Provider, { value: { theme, font, setTheme: setThemeState, setFont: setFontState }, children });
}
function useAppearance() {
  const v = reactExports.useContext(Ctx$1);
  if (!v) throw new Error("useAppearance must be used inside AppearanceProvider");
  return v;
}
function rowToItem(r) {
  return {
    id: r.id,
    tmdbId: r.tmdb_id ?? void 0,
    category: r.category,
    title: r.title,
    year: r.year ?? void 0,
    poster: r.poster ?? void 0,
    industry: r.industry ?? void 0,
    genres: Array.isArray(r.genres) ? r.genres : [],
    rating: r.rating ?? void 0,
    tmdbRating: r.tmdb_rating ?? void 0,
    status: r.status ?? "plan",
    favorite: Boolean(r.favorite),
    seasons: r.seasons ?? void 0,
    episodes: r.episodes ?? void 0,
    runtimeMinutes: r.runtime_minutes ?? void 0,
    notes: r.notes ?? void 0,
    addedAt: Number(r.added_at ?? Date.now()),
    updatedAt: Number(r.updated_at ?? Date.now())
  };
}
function itemToRow(item, userId) {
  return {
    user_id: userId,
    id: item.id,
    tmdb_id: item.tmdbId ?? null,
    category: item.category,
    title: item.title,
    year: item.year ?? null,
    poster: item.poster ?? null,
    industry: item.industry ?? null,
    genres: item.genres ?? [],
    rating: item.rating ?? null,
    tmdb_rating: item.tmdbRating ?? null,
    status: item.status,
    favorite: item.favorite,
    seasons: item.seasons ?? null,
    episodes: item.episodes ?? null,
    runtime_minutes: item.runtimeMinutes ?? null,
    notes: item.notes ?? null,
    added_at: item.addedAt,
    updated_at: Date.now()
  };
}
async function requireUserId() {
  const { data } = await supabase.auth.getSession();
  const uid = data.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  return uid;
}
async function listItems(category) {
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) return [];
  let q = supabase.from("media_items").select("*").eq("user_id", sess.session.user.id);
  if (category) q = q.eq("category", category);
  const { data, error } = await q.order("added_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToItem);
}
async function getItem(id) {
  const uid = await requireUserId();
  const { data, error } = await supabase.from("media_items").select("*").eq("user_id", uid).eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? rowToItem(data) : void 0;
}
async function putItem(item) {
  const uid = await requireUserId();
  const prev = await supabase.from("media_items").select("status,rating,favorite").eq("user_id", uid).eq("id", item.id).maybeSingle();
  const { error } = await supabase.from("media_items").upsert(itemToRow(item, uid));
  if (error) throw error;
  try {
    const base = {
      media_id: item.id,
      media_title: item.title,
      media_poster: item.poster,
      media_category: item.category
    };
    if (!prev.data) {
      await supabase.from("activity_feed").insert({
        user_id: uid,
        kind: "added",
        ...base,
        payload: { status: item.status }
      });
    } else {
      if (prev.data.status !== item.status) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "status_change",
          ...base,
          payload: { from: prev.data.status, to: item.status }
        });
      }
      if ((item.rating ?? null) !== (prev.data.rating ?? null) && item.rating != null) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "rated",
          ...base,
          payload: { rating: item.rating }
        });
      }
      if (Boolean(prev.data.favorite) !== Boolean(item.favorite) && item.favorite) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "favorited",
          ...base,
          payload: {}
        });
      }
    }
  } catch {
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ct:items-changed"));
}
async function deleteItem(id) {
  const uid = await requireUserId();
  const { error } = await supabase.from("media_items").delete().eq("user_id", uid).eq("id", id);
  if (error) throw error;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ct:items-changed"));
}
async function exists(id) {
  const uid = await requireUserId();
  const { count, error } = await supabase.from("media_items").select("id", { count: "exact", head: true }).eq("user_id", uid).eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}
function makeId(category, tmdbId, title) {
  if (tmdbId) return `${category}:${tmdbId}`;
  return `${category}:custom:${(title ?? "untitled").toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
}
async function exportAll() {
  const all = await listItems();
  return JSON.stringify({ app: "CineTrack Pro", exportedAt: Date.now(), items: all }, null, 2);
}
async function bulkUpsert(items, userIdOverride) {
  if (!items.length) return 0;
  const uid = userIdOverride ?? await requireUserId();
  const rows = items.map((it) => itemToRow(it, uid));
  const CHUNK = 200;
  for (let i = 0; i < rows.length; i += CHUNK) {
    const { error } = await supabase.from("media_items").upsert(rows.slice(i, i + CHUNK));
    if (error) throw error;
  }
  return items.length;
}
function subscribeToItems(userId, onChange) {
  const channel = supabase.channel(`media_items:${userId}`).on(
    "postgres_changes",
    { event: "*", schema: "public", table: "media_items", filter: `user_id=eq.${userId}` },
    () => onChange()
  ).subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}
const Ctx = reactExports.createContext({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {
  }
});
function AuthProvider({ children }) {
  const [session, setSession] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setLoading(false);
      if (s && typeof window !== "undefined") {
        if (!localStorage.getItem("ct_session_started_at")) {
          localStorage.setItem("ct_session_started_at", Date.now().toString());
        }
      } else if (!s && typeof window !== "undefined") {
        localStorage.removeItem("ct_session_started_at");
      }
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
      if (data.session && typeof window !== "undefined") {
        if (!localStorage.getItem("ct_session_started_at")) {
          localStorage.setItem("ct_session_started_at", Date.now().toString());
        }
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  reactExports.useEffect(() => {
    if (!session || typeof window === "undefined") return;
    const checkExpiry = () => {
      const startStr = localStorage.getItem("ct_session_started_at");
      if (startStr) {
        const start = parseInt(startStr, 10);
        if (!isNaN(start)) {
          const elapsed = Date.now() - start;
          const limit = 24 * 60 * 60 * 1e3;
          if (elapsed >= limit) {
            console.warn("Session expired (24h limit reached). Logging out.");
            supabase.auth.signOut().then(() => {
              localStorage.removeItem("ct_session_started_at");
              setSession(null);
            });
          }
        }
      }
    };
    checkExpiry();
    const interval = setInterval(checkExpiry, 15e3);
    return () => clearInterval(interval);
  }, [session]);
  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signOut: async () => {
      await supabase.auth.signOut();
      if (typeof window !== "undefined") {
        localStorage.removeItem("ct_session_started_at");
      }
      setSession(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value, children });
}
function useAuth() {
  return reactExports.useContext(Ctx);
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = reactExports.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const DropdownMenu = Root2;
const DropdownMenuTrigger = Trigger;
const DropdownMenuSubTrigger = reactExports.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  SubTrigger2,
  {
    ref,
    className: cn(
      "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
const DropdownMenuSubContent = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  SubContent2,
  {
    ref,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = SubContent2.displayName;
const DropdownMenuContent = reactExports.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = Content2.displayName;
const DropdownMenuItem = reactExports.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Item2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = Item2.displayName;
const DropdownMenuCheckboxItem = reactExports.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  CheckboxItem2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
const DropdownMenuRadioItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  RadioItem2,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
const DropdownMenuLabel = reactExports.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label2,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
    ...props
  }
));
DropdownMenuLabel.displayName = Label2.displayName;
const DropdownMenuSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator2,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = Separator2.displayName;
const useMediaStore = create((set, get) => ({
  items: [],
  loaded: false,
  loading: false,
  refresh: async () => {
    if (get().loading) return;
    set({ loading: true });
    try {
      const items = await listItems();
      set({ items, loaded: true });
    } catch {
      set({ loaded: true });
    } finally {
      set({ loading: false });
    }
  },
  counts: () => {
    const it = get().items;
    const by = (cat, watched = false) => it.filter((x) => x.category === cat && (!watched || x.status === "watched")).length;
    return {
      movies: by("movie"),
      series: by("series"),
      anime: by("anime"),
      movies_watched: by("movie", true),
      series_completed: by("series", true),
      anime_watched: by("anime", true)
    };
  }
}));
function initMediaStoreListeners() {
  if (typeof window === "undefined") return () => {
  };
  const handler = () => {
    useMediaStore.getState().refresh();
  };
  window.addEventListener("ct:items-changed", handler);
  return () => window.removeEventListener("ct:items-changed", handler);
}
const TABS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/movies", label: "Movies", icon: Film },
  { to: "/series", label: "Web Series", icon: Tv },
  { to: "/anime", label: "Anime", icon: Sparkles },
  { to: "/coming-soon", label: "Coming Soon", icon: CalendarDays },
  { to: "/feed", label: "Dosto ka Adda", icon: Heart },
  { to: "/recommendations", label: "AI Recs", icon: BrainCircuit },
  { to: "/stats", label: "Stats", icon: ChartColumn },
  { to: "/profile", label: "Profile", icon: Users }
];
function fmtMinutes(mins) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ${h % 24}h`;
  return `${h}h ${mins % 60}m`;
}
function AppHeader() {
  const { theme, setTheme, font, setFont } = useAppearance();
  const { user, signOut } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = reactExports.useMemo(() => {
    if (!user) return false;
    const username = user.user_metadata?.username;
    return user.id === "abhimaddheshiya45" || username?.toLowerCase() === "abhimaddheshiya45" || user.email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local";
  }, [user]);
  const [items, setItems] = reactExports.useState([]);
  reactExports.useEffect(() => {
    let mounted = true;
    const refresh = () => listItems().then((r) => mounted && setItems(r)).catch(() => {
    });
    refresh();
    useMediaStore.getState().refresh().catch(() => {
    });
    const unsub = initMediaStoreListeners();
    const handler = () => refresh();
    window.addEventListener("ct:items-changed", handler);
    return () => {
      mounted = false;
      window.removeEventListener("ct:items-changed", handler);
      unsub();
    };
  }, [user?.id]);
  const stats = reactExports.useMemo(() => {
    const total = items.length;
    const mins = items.reduce((acc, it) => {
      const per = it.runtimeMinutes ?? (it.category === "movie" ? 110 : 24);
      const eps = it.category === "movie" ? 1 : Math.max(1, it.episodes ?? (it.seasons ?? 1) * 10);
      return acc + per * eps;
    }, 0);
    return { total, mins };
  }, [items]);
  async function pickRandom() {
    const planned = items.filter((i) => i.status === "plan").sort((a, b) => (b.tmdbRating ?? 0) - (a.tmdbRating ?? 0));
    const pool = planned.length ? planned.slice(0, 20) : items;
    if (!pool.length) return toast.error("Nothing to pick yet. Add titles first!");
    const pick = pool[Math.floor(Math.random() * pool.length)];
    toast.success(`Tonight: ${pick.title}`, {
      description: `${pick.category.toUpperCase()} · ${pick.year ?? ""}`
    });
  }
  async function doBackup() {
    const json = await exportAll();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cinetrack-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Backup downloaded");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 glass border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 flex-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 mr-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-9 w-9 rounded-xl bg-aurora flex items-center justify-center glow-ring", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "h-4 w-4 text-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-lg font-bold tracking-tight", children: [
          "CineTrack ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "Pro" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.2em] text-muted-foreground hidden sm:block", children: "Movies · Series · Anime" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1 ml-auto md:ml-0 order-3 md:order-none w-full md:w-auto overflow-x-auto md:overflow-visible no-scrollbar", children: [
      TABS.map(({ to, label, icon: Icon2 }) => {
        const active = pathname === to;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to,
            className: `group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all whitespace-nowrap ${active ? "bg-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
            ]
          },
          to
        );
      }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/admin",
          className: `group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all whitespace-nowrap ${pathname === "/admin" ? "bg-violet-600 text-white shadow-glow" : "text-violet-400 hover:text-violet-300 hover:bg-violet-950/20"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-3.5 w-3.5 animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Admin Panel" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-1.5 rounded-lg glass text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Items" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: stats.total })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-px bg-border hidden md:inline-block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden md:inline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Binge" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-gradient", children: fmtMinutes(stats.mins) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "secondary", onClick: pickRandom, className: "gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "h-3.5 w-3.5" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Kya Dekhu?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/share-taste", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "ghost", className: "gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-3.5 w-3.5" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden lg:inline", children: "Share Taste" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", variant: "ghost", onClick: doBackup, className: "gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden lg:inline", children: "Backup" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "h-4 w-4" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", className: "glass", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuLabel, { children: "Theme" }),
          ["dark", "light", "cyber", "midnight"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            DropdownMenuItem,
            {
              onClick: () => setTheme(t),
              className: theme === t ? "bg-accent" : "",
              children: [
                t === "dark" && "Classic Dark",
                t === "light" && "Clean Light",
                t === "cyber" && "Cyberpunk Neon",
                t === "midnight" && "Midnight Blue"
              ]
            },
            t
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuLabel, { children: "Font" }),
          ["sans", "sci", "mono"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            DropdownMenuItem,
            {
              onClick: () => setFont(f),
              className: font === f ? "bg-accent" : "",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Type, { className: "h-3.5 w-3.5 mr-2" }),
                f === "sans" && "Modern Sans",
                f === "sci" && "Futuristic Sci-Fi",
                f === "mono" && "Retro Monospace"
              ]
            },
            f
          ))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", variant: "ghost", title: user?.email ?? "Account", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", className: "glass", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuLabel, { className: "max-w-[220px] truncate", children: user?.email ?? "Account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: "cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-3.5 w-3.5 mr-2" }),
            " Settings"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", className: "cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { className: "cursor-pointer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-3.5 w-3.5 mr-2 text-violet-400" }),
              " Admin Panel"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {})
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuItem, { onClick: () => signOut(), className: "cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-3.5 w-3.5 mr-2" }),
            " Sign out"
          ] })
        ] })
      ] })
    ] })
  ] }) });
}
const Input = reactExports.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
const Label = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = Root.displayName;
const Tabs = Root2$1;
const TabsList = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  List,
  {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className
    ),
    ...props
  }
));
TabsList.displayName = List.displayName;
const TabsTrigger = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Trigger$1,
  {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = Trigger$1.displayName;
const TabsContent = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content,
  {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    ),
    ...props
  }
));
TabsContent.displayName = Content.displayName;
const Select = Root2$2;
const SelectValue = Value;
const SelectTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger$2,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = Trigger$2.displayName;
const SelectScrollUpButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = ScrollUpButton.displayName;
const SelectScrollDownButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = ScrollDownButton.displayName;
const SelectContent = reactExports.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Content2$1,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = Content2$1.displayName;
const SelectLabel = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label$1,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = Label$1.displayName;
const SelectItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ItemText, { children })
    ]
  }
));
SelectItem.displayName = Item.displayName;
const SelectSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = Separator.displayName;
const EMAIL_DOMAIN = "cinetrack.local";
const USERNAME_RE = /^[a-zA-Z0-9_.-]{3,24}$/;
const SECURITY_QUESTIONS = [
  "What was your first favorite movie?",
  "Name of your childhood pet?",
  "Mother's maiden name?",
  "Favorite movie character of all time?",
  "City you were born in?"
];
function usernameToEmail(username) {
  return `${username.trim().toLowerCase()}@${EMAIL_DOMAIN}`;
}
function AuthPage({ forceShowSuccess = false, successUsername = "" }) {
  const [mode, setMode] = reactExports.useState("signin");
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [secQ, setSecQ] = reactExports.useState(SECURITY_QUESTIONS[0]);
  const [secA, setSecA] = reactExports.useState("");
  const [fpAnswer, setFpAnswer] = reactExports.useState("");
  const [fpNewPassword, setFpNewPassword] = reactExports.useState("");
  const [fpFetchedQ, setFpFetchedQ] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    const uname = username.trim().toLowerCase();
    if (!USERNAME_RE.test(uname)) {
      toast.error("Username must be 3–24 chars: letters, numbers, . _ -");
      return;
    }
    setBusy(true);
    try {
      const email = usernameToEmail(uname);
      if (mode === "signup") {
        if (!secA.trim()) throw new Error("Please answer the security question.");
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              username: uname,
              display_name: displayName.trim() || uname,
              security_question: secQ,
              security_answer: secA
            }
          }
        });
        if (error) {
          if (/already/i.test(error.message)) throw new Error("That username is already taken.");
          throw error;
        }
        toast.success("Account created! You're signed in.");
        sessionStorage.setItem("ct_show_success_animation", displayName.trim() || uname);
        window.dispatchEvent(new CustomEvent("ct:auth-success"));
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (/invalid login/i.test(error.message))
            throw new Error("Invalid username or password.");
          throw error;
        }
        toast.success("Welcome back!");
        const nameToUse = username;
        sessionStorage.setItem("ct_show_success_animation", nameToUse);
        window.dispatchEvent(new CustomEvent("ct:auth-success"));
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }
  async function lookupSecQ() {
    const uname = username.trim().toLowerCase();
    if (!USERNAME_RE.test(uname)) {
      toast.error("Enter your username first.");
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("get_security_question", {
        _username: uname
      });
      if (error) throw error;
      if (!data) {
        throw new Error("No security question on file for that user.");
      }
      setFpFetchedQ(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lookup failed");
    } finally {
      setBusy(false);
    }
  }
  async function resetPwd(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("reset_password_with_security_answer", {
        _username: username.trim().toLowerCase(),
        _answer: fpAnswer,
        _new_password: fpNewPassword
      });
      if (error) throw error;
      if (!data) throw new Error("Incorrect answer.");
      toast.success("Password reset. Sign in with your new password.");
      setMode("signin");
      setPassword("");
      setFpAnswer("");
      setFpNewPassword("");
      setFpFetchedQ(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Reset failed");
    } finally {
      setBusy(false);
    }
  }
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 14
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen w-full bg-[#03000a] flex items-center justify-center px-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none animate-pulse duration-[8s]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[150px] pointer-events-none animate-pulse duration-[10s]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none animate-pulse duration-[12s]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        variants: containerVariants,
        initial: "hidden",
        animate: "visible",
        style: {
          backdropFilter: "blur(15px)",
          background: "rgba(255, 255, 255, 0.05)"
        },
        className: "w-full max-w-md rounded-3xl p-8 border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "text-center space-y-2 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 select-none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3 text-violet-400" }),
              " CineTrack Pro"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight text-white font-display", children: mode === "signup" ? "Create your account" : mode === "forgot" ? "Reset password" : "Welcome back" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/60", children: mode === "forgot" ? "Answer your security question to set a new password." : "Sync your library across every device." })
          ] }),
          mode === "forgot" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: resetPwd, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.button,
              {
                variants: itemVariants,
                type: "button",
                onClick: () => {
                  setMode("signin");
                  setFpFetchedQ(null);
                },
                className: "text-xs text-white/60 inline-flex items-center gap-1 hover:text-white transition duration-200 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3 w-3" }),
                  " Back to sign in"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-username", className: "text-white/80", children: "Username" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fp-username",
                  required: true,
                  value: username,
                  onChange: (e) => {
                    setUsername(e.target.value);
                    setFpFetchedQ(null);
                  },
                  placeholder: "yourname",
                  autoCapitalize: "off",
                  spellCheck: false,
                  className: "bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
                }
              )
            ] }),
            !fpFetchedQ ? /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: itemVariants, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                className: "w-full bg-white/10 hover:bg-white/15 text-white border-none cursor-pointer",
                onClick: lookupSecQ,
                disabled: busy,
                children: [
                  busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
                  " Find security question"
                ]
              }
            ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  variants: itemVariants,
                  className: "rounded-lg border border-white/15 bg-white/5 p-3 text-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/40 mb-1", children: "Security question" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-white/90", children: fpFetchedQ })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-answer", className: "text-white/80", children: "Your answer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fp-answer",
                    required: true,
                    value: fpAnswer,
                    onChange: (e) => setFpAnswer(e.target.value),
                    placeholder: "case doesn't matter",
                    className: "bg-white/5 border-white/10 text-white placeholder-white/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-newpass", className: "text-white/80", children: "New password" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fp-newpass",
                    type: "password",
                    required: true,
                    minLength: 6,
                    value: fpNewPassword,
                    onChange: (e) => setFpNewPassword(e.target.value),
                    placeholder: "At least 6 characters",
                    className: "bg-white/5 border-white/10 text-white placeholder-white/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: itemVariants, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "w-full bg-violet-600 hover:bg-violet-700 text-white cursor-pointer",
                  disabled: busy,
                  children: [
                    busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
                    " Reset password"
                  ]
                }
              ) })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: mode, onValueChange: (v) => setMode(v), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: itemVariants, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "grid grid-cols-2 w-full mb-6 bg-white/5 border border-white/10 text-white/60 p-1 rounded-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "signin",
                  className: "data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg cursor-pointer transition duration-300",
                  children: "Sign in"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "signup",
                  className: "data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg cursor-pointer transition duration-300",
                  children: "Sign up"
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "signup", className: "space-y-4 mt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", className: "text-white/80", children: "Display name (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    value: displayName,
                    onChange: (e) => setDisplayName(e.target.value),
                    placeholder: "Your name",
                    autoComplete: "name",
                    className: "bg-white/5 border-white/10 text-white placeholder-white/30"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "username", className: "text-white/80", children: "Username" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "username",
                    name: "username",
                    required: true,
                    value: username,
                    onChange: (e) => setUsername(e.target.value),
                    placeholder: "yourname",
                    autoComplete: "username",
                    autoCapitalize: "off",
                    spellCheck: false,
                    className: "bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", className: "text-white/80", children: "Password" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "password",
                    name: "password",
                    type: "password",
                    required: true,
                    minLength: 6,
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    placeholder: "At least 6 characters",
                    autoComplete: mode === "signup" ? "new-password" : "current-password",
                    className: "bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "signup", className: "space-y-4 mt-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/80", children: "Security question" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: secQ, onValueChange: setSecQ, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "bg-white/5 border-white/10 text-white cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-[#0b0817] border-white/15 text-white", children: SECURITY_QUESTIONS.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: q, className: "focus:bg-white/15 cursor-pointer", children: q }, q)) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "secA", className: "text-white/80", children: "Your answer (used for password reset)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "secA",
                      required: mode === "signup",
                      value: secA,
                      onChange: (e) => setSecA(e.target.value),
                      placeholder: "case doesn't matter",
                      className: "bg-white/5 border-white/10 text-white placeholder-white/30"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: itemVariants, className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "w-full bg-violet-600 hover:bg-violet-700 text-white cursor-pointer transition duration-300 border-none h-10 shadow-lg shadow-violet-900/30",
                  disabled: busy,
                  children: [
                    busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
                    mode === "signup" ? "Create account" : "Sign in"
                  ]
                }
              ) }),
              mode === "signin" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.button,
                {
                  variants: itemVariants,
                  type: "button",
                  onClick: () => setMode("forgot"),
                  className: "block mx-auto text-xs text-white/50 hover:text-white transition duration-200 cursor-pointer",
                  children: "Forgot password?"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { variants: itemVariants, className: "text-xs text-white/40 text-center mt-6", children: "Your library syncs in real-time to every device you sign in on." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: forceShowSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.6, y: 50, opacity: 0 },
            animate: { scale: 1, y: 0, opacity: 1 },
            exit: { scale: 0.8, y: -20, opacity: 0 },
            transition: { type: "spring", stiffness: 300, damping: 20 },
            style: {
              backdropFilter: "blur(20px)",
              background: "rgba(255, 255, 255, 0.08)"
            },
            className: "max-w-xs w-full p-8 rounded-3xl border border-white/20 text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-violet-400 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-violet-500/20 border border-violet-500/35 flex items-center justify-center text-3xl select-none animate-bounce", children: "😄" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold text-white tracking-wide leading-tight", children: [
                    "Welcome back, ",
                    successUsername,
                    "! 😄"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50", children: "Redirecting to your dashboard..." })
                ] })
              ] })
            ]
          }
        )
      }
    ) })
  ] });
}
const IMPORTED_FLAG = "cinetrack-pro:imported-into-cloud";
let dbPromise = null;
function getDB() {
  if (typeof window === "undefined") return null;
  if (!dbPromise) {
    dbPromise = openDB("cinetrack-pro", 1, {
      upgrade(db) {
        const s = db.createObjectStore("items", { keyPath: "id" });
        s.createIndex("by-category", "category");
        s.createIndex("by-addedAt", "addedAt");
      }
    });
  }
  return dbPromise;
}
async function readLocalItems() {
  try {
    const db = await getDB();
    if (!db) return [];
    return await db.getAll("items");
  } catch {
    return [];
  }
}
function hasImportedFlag(userId) {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(`${IMPORTED_FLAG}:${userId}`) === "1";
}
function setImportedFlag(userId) {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${IMPORTED_FLAG}:${userId}`, "1");
}
function Inner({ children }) {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const importedRef = reactExports.useRef(null);
  const [authSuccessUsername, setAuthSuccessUsername] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let timer;
    const checkAuthSuccess = () => {
      const stored = sessionStorage.getItem("ct_show_success_animation");
      if (stored) {
        setAuthSuccessUsername(stored);
        timer = setTimeout(() => {
          sessionStorage.removeItem("ct_show_success_animation");
          setAuthSuccessUsername(null);
        }, 1500);
      }
    };
    checkAuthSuccess();
    window.addEventListener("ct:auth-success", checkAuthSuccess);
    return () => {
      window.removeEventListener("ct:auth-success", checkAuthSuccess);
      if (timer) clearTimeout(timer);
    };
  }, []);
  reactExports.useEffect(() => {
    if (!user) return;
    if (importedRef.current === user.id) return;
    if (hasImportedFlag(user.id)) {
      importedRef.current = user.id;
      return;
    }
    importedRef.current = user.id;
    (async () => {
      try {
        const local = await readLocalItems();
        if (local.length > 0) {
          const n = await bulkUpsert(local, user.id);
          toast.success(`Imported ${n} item${n === 1 ? "" : "s"} from this device.`);
        }
        setImportedFlag(user.id);
      } catch (e) {
        console.error("Local import failed", e);
      }
    })();
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const unsub = subscribeToItems(user.id, () => {
      queryClient.invalidateQueries();
      window.dispatchEvent(new CustomEvent("ct:items-changed"));
    });
    return unsub;
  }, [user, queryClient]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-aurora", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" }) });
  }
  if (!user || authSuccessUsername) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AuthPage,
      {
        forceShowSuccess: !!authSuccessUsername,
        successUsername: authSuccessUsername || ""
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function AppGate({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Inner, { children }) });
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-aurora px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center glass p-10 rounded-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-gradient", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "This reel doesn't exist." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: "/",
        className: "mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
        children: "Go home"
      }
    )
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-aurora px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center glass p-10 rounded-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
        children: "Try again"
      }
    )
  ] }) });
}
const Route$f = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#0a0a14" },
      { title: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        name: "description",
        content: "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats."
      },
      { property: "og:title", content: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        property: "og:description",
        content: "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        name: "twitter:description",
        content: "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats."
      },
      {
        property: "og:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/933cd366-1e5c-421a-9007-214dbcf643cc/id-preview-ec1c4b91--1b329db8-fa50-4aaf-9d66-729f96dcd72e.lovable.app-1780505256381.png"
      },
      {
        name: "twitter:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/933cd366-1e5c-421a-9007-214dbcf643cc/id-preview-ec1c4b91--1b329db8-fa50-4aaf-9d66-729f96dcd72e.lovable.app-1780505256381.png"
      }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Orbitron:wght@500;700;900&family=JetBrains+Mono:wght@400;600&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", className: "theme-dark dark font-sans", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$f.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AppearanceProvider, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AppGate, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AppHeader, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border/40 mt-12 py-6 text-center text-xs text-muted-foreground", children: [
        "Designed & Developed by",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Abhishek Maddheshiya" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "bottom-center" })
  ] }) });
}
const $$splitComponentImporter$c = () => import("./stats-D-ikyost.mjs");
const Route$e = createFileRoute("/stats")({
  head: () => ({
    meta: [{
      title: "Visual Stats Dashboard · CineTrack Pro"
    }, {
      name: "description",
      content: "Interactive map, genre breakdown, and watch-status analytics."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const BASE_URL = "";
const Route$d = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = ["/", "/series", "/anime", "/recommendations", "/stats", "/share-taste"];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...paths.map(
            (p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`
          ),
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$b = () => import("./share-taste-C0Ngye7H.mjs");
const Route$c = createFileRoute("/share-taste")({
  head: () => ({
    meta: [{
      title: "Friend Taste Match · CineTrack Pro"
    }, {
      name: "description",
      content: "Share your taste profile and see how much you match with a friend."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./settings-D7OlTzqm.mjs");
const Route$b = createFileRoute("/settings")({
  head: () => ({
    meta: [{
      title: "Settings · CineTrack Pro"
    }, {
      name: "description",
      content: "Manage your account, profile details and security settings."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./series-Cns5u5vE.mjs");
const Route$a = createFileRoute("/series")({
  head: () => ({
    meta: [{
      title: "Web Series · CineTrack Pro"
    }, {
      name: "description",
      content: "Track binge-worthy web series with season and episode counters."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./recommendations-xAI2i_eA.mjs");
const Route$9 = createFileRoute("/recommendations")({
  head: () => ({
    meta: [{
      title: "Smart AI Recommendations · CineTrack Pro"
    }, {
      name: "description",
      content: "Personalized AI recommendations based on what you've watched and loved."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitNotFoundComponentImporter$3 = () => import("./profile-DdZY6PcY.mjs");
const $$splitErrorComponentImporter$3 = () => import("./profile-Bp2a6Mfg.mjs");
const $$splitComponentImporter$7 = () => import("./profile-5Occc8LQ.mjs");
const Route$8 = createFileRoute("/profile")({
  head: () => ({
    meta: [{
      title: "Profile — CineTrack Pro"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$3, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$3, "notFoundComponent")
});
const $$splitComponentImporter$6 = () => import("./movies-CgjH-NSO.mjs");
const Route$7 = createFileRoute("/movies")({
  head: () => ({
    meta: [{
      title: "Movies · CineTrack Pro"
    }, {
      name: "description",
      content: "Track every movie you've watched, plan to watch, or loved."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitNotFoundComponentImporter$2 = () => import("./feed-DdZY6PcY.mjs");
const $$splitErrorComponentImporter$2 = () => import("./feed-J8meccwi.mjs");
const $$splitComponentImporter$5 = () => import("./feed-CMi36j6D.mjs");
const Route$6 = createFileRoute("/feed")({
  head: () => ({
    meta: [{
      title: "Dosto ka Adda — CineTrack Pro"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$2, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent")
});
const Route$5 = createFileRoute("/dashboard")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  }
});
const $$splitComponentImporter$4 = () => import("./coming-soon-vt9h9YJ2.mjs");
const Route$4 = createFileRoute("/coming-soon")({
  head: () => ({
    meta: [{
      title: "Coming Soon · CineTrack Pro"
    }, {
      name: "description",
      content: "Upcoming releases, Indian titles, Korean dramas, and Hollywood hits."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./anime-QYmr-0-1.mjs");
const Route$3 = createFileRoute("/anime")({
  head: () => ({
    meta: [{
      title: "Anime · CineTrack Pro"
    }, {
      name: "description",
      content: "Your anime backlog, watching list, and all-time favorites."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./admin-CibNK3_V.mjs");
const Route$2 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Super Admin Panel · CineTrack Pro"
    }, {
      name: "description",
      content: "Secure User Directory and Account Administration Dashboard."
    }]
  }),
  beforeLoad: async () => {
    const {
      data
    } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) {
      throw redirect({
        to: "/"
      });
    }
    const {
      data: profile
    } = await supabase.from("profiles").select("username").eq("id", user.id).maybeSingle();
    const isSuper = user.id === "abhimaddheshiya45" || profile?.username?.toLowerCase() === "abhimaddheshiya45" || user.email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local";
    if (!isSuper) {
      throw redirect({
        to: "/"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitNotFoundComponentImporter$1 = () => import("./index-DdZY6PcY.mjs");
const $$splitErrorComponentImporter$1 = () => import("./index-b1coD-dH.mjs");
const $$splitComponentImporter$1 = () => import("./index-DsLEqtMG.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Dashboard · CineTrack Pro"
    }, {
      name: "description",
      content: "Trending this week + your personal counters for movies, web series, and anime."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
const $$splitNotFoundComponentImporter = () => import("./u._username-DyWVghCR.mjs");
const $$splitErrorComponentImporter = () => import("./u._username-yblH7Gep.mjs");
const $$splitComponentImporter = () => import("./u._username-DztcdRls.mjs");
const Route = createFileRoute("/u/$username")({
  head: ({
    params
  }) => ({
    meta: [{
      title: `@${params.username} · CineTrack Pro`
    }, {
      name: "description",
      content: `Public CineTrack profile for @${params.username}.`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
const StatsRoute = Route$e.update({
  id: "/stats",
  path: "/stats",
  getParentRoute: () => Route$f
});
const SitemapDotxmlRoute = Route$d.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$f
});
const ShareTasteRoute = Route$c.update({
  id: "/share-taste",
  path: "/share-taste",
  getParentRoute: () => Route$f
});
const SettingsRoute = Route$b.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$f
});
const SeriesRoute = Route$a.update({
  id: "/series",
  path: "/series",
  getParentRoute: () => Route$f
});
const RecommendationsRoute = Route$9.update({
  id: "/recommendations",
  path: "/recommendations",
  getParentRoute: () => Route$f
});
const ProfileRoute = Route$8.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => Route$f
});
const MoviesRoute = Route$7.update({
  id: "/movies",
  path: "/movies",
  getParentRoute: () => Route$f
});
const FeedRoute = Route$6.update({
  id: "/feed",
  path: "/feed",
  getParentRoute: () => Route$f
});
const DashboardRoute = Route$5.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$f
});
const ComingSoonRoute = Route$4.update({
  id: "/coming-soon",
  path: "/coming-soon",
  getParentRoute: () => Route$f
});
const AnimeRoute = Route$3.update({
  id: "/anime",
  path: "/anime",
  getParentRoute: () => Route$f
});
const AdminRoute = Route$2.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$f
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$f
});
const UUsernameRoute = Route.update({
  id: "/u/$username",
  path: "/u/$username",
  getParentRoute: () => Route$f
});
const rootRouteChildren = {
  IndexRoute,
  AdminRoute,
  AnimeRoute,
  ComingSoonRoute,
  DashboardRoute,
  FeedRoute,
  MoviesRoute,
  ProfileRoute,
  RecommendationsRoute,
  SeriesRoute,
  SettingsRoute,
  ShareTasteRoute,
  SitemapDotxmlRoute,
  StatsRoute,
  UUsernameRoute
};
const routeTree = Route$f._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Button as B,
  Input as I,
  Label as L,
  Route as R,
  Select as S,
  Tabs as T,
  TabsList as a,
  TabsTrigger as b,
  cn as c,
  TabsContent as d,
  deleteItem as e,
  exists as f,
  SelectTrigger as g,
  SelectValue as h,
  SelectContent as i,
  SelectItem as j,
  getItem as k,
  listItems as l,
  makeId as m,
  buttonVariants as n,
  useMediaStore as o,
  putItem as p,
  router as r,
  useAuth as u
};
