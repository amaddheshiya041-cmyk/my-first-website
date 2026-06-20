import { Link, useRouterState } from "@tanstack/react-router";
import {
  Film,
  Tv,
  Sparkles,
  BrainCircuit,
  BarChart3,
  Palette,
  Type,
  Download,
  Shuffle,
  Share2,
  LogOut,
  User as UserIcon,
  Users,
  Heart,
  LayoutDashboard,
  CalendarDays,
  ShieldAlert,
  Settings,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAppearance, type Theme, type Font } from "@/lib/appearance";
import { listItems, exportAll, type MediaItem } from "@/lib/db";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { initMediaStoreListeners, useMediaStore } from "@/lib/stores/media-store";

const TABS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/movies", label: "Movies", icon: Film },
  { to: "/series", label: "Web Series", icon: Tv },
  { to: "/anime", label: "Anime", icon: Sparkles },
  { to: "/coming-soon", label: "Coming Soon", icon: CalendarDays },
  { to: "/feed", label: "Dosto ka Adda", icon: Heart },
  { to: "/recommendations", label: "AI Recs", icon: BrainCircuit },
  { to: "/stats", label: "Stats", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: Users },
] as const;

function fmtMinutes(mins: number) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ${h % 24}h`;
  return `${h}h ${mins % 60}m`;
}

export function AppHeader() {
  const { theme, setTheme, font, setFont } = useAppearance();
  const { user, signOut } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  
  const isAdmin = useMemo(() => {
    if (!user) return false;
    const username = user.user_metadata?.username;
    return (
      user.id === "abhimaddheshiya45" ||
      username?.toLowerCase() === "abhimaddheshiya45" ||
      user.email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local"
    );
  }, [user]);
  const [items, setItems] = useState<MediaItem[]>([]);

  useEffect(() => {
    let mounted = true;
    const refresh = () =>
      listItems()
        .then((r) => mounted && setItems(r))
        .catch(() => {});
    refresh();
    // Refresh the dashboard counter store too so values are always live.
    useMediaStore
      .getState()
      .refresh()
      .catch(() => {});
    const unsub = initMediaStoreListeners();
    const handler = () => refresh();
    window.addEventListener("ct:items-changed", handler);
    return () => {
      mounted = false;
      window.removeEventListener("ct:items-changed", handler);
      unsub();
    };
  }, [user?.id]);

  const stats = useMemo(() => {
    const total = items.length;
    const mins = items.reduce((acc, it) => {
      const per = it.runtimeMinutes ?? (it.category === "movie" ? 110 : 24);
      const eps = it.category === "movie" ? 1 : Math.max(1, it.episodes ?? (it.seasons ?? 1) * 10);
      return acc + per * eps;
    }, 0);
    return { total, mins };
  }, [items]);

  async function pickRandom() {
    const planned = items
      .filter((i) => i.status === "plan")
      .sort((a, b) => (b.tmdbRating ?? 0) - (a.tmdbRating ?? 0));
    const pool = planned.length ? planned.slice(0, 20) : items;
    if (!pool.length) return toast.error("Nothing to pick yet. Add titles first!");
    const pick = pool[Math.floor(Math.random() * pool.length)];
    toast.success(`Tonight: ${pick.title}`, {
      description: `${pick.category.toUpperCase()} · ${pick.year ?? ""}`,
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

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 flex-wrap">
        <Link to="/" className="flex items-center gap-2 mr-2">
          <div className="relative h-9 w-9 rounded-xl bg-aurora flex items-center justify-center glow-ring">
            <Film className="h-4 w-4 text-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight">
              CineTrack <span className="text-gradient">Pro</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hidden sm:block">
              Movies · Series · Anime
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-1 ml-auto md:ml-0 order-3 md:order-none w-full md:w-auto overflow-x-auto md:overflow-visible no-scrollbar">
          {TABS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all whitespace-nowrap ${active ? "bg-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              to="/admin"
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all whitespace-nowrap ${pathname === "/admin" ? "bg-violet-600 text-white shadow-glow" : "text-violet-400 hover:text-violet-300 hover:bg-violet-950/20"}`}
            >
              <ShieldAlert className="h-3.5 w-3.5 animate-pulse" />
              <span>Admin Panel</span>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg glass text-xs">
            <span>
              <span className="text-muted-foreground">Items</span>{" "}
              <span className="font-semibold">{stats.total}</span>
            </span>
            <span className="h-3 w-px bg-border hidden md:inline-block" />
            <span className="hidden md:inline">
              <span className="text-muted-foreground">Binge</span>{" "}
              <span className="font-semibold text-gradient">{fmtMinutes(stats.mins)}</span>
            </span>
          </div>

          <Button size="sm" variant="secondary" onClick={pickRandom} className="gap-1.5">
            <Shuffle className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Kya Dekhu?</span>
          </Button>

          <Link to="/share-taste">
            <Button size="sm" variant="ghost" className="gap-1.5">
              <Share2 className="h-3.5 w-3.5" />{" "}
              <span className="hidden lg:inline">Share Taste</span>
            </Button>
          </Link>

          <Button size="sm" variant="ghost" onClick={doBackup} className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> <span className="hidden lg:inline">Backup</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <Palette className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              <DropdownMenuLabel>Theme</DropdownMenuLabel>
              {(["dark", "light", "cyber", "midnight"] as Theme[]).map((t) => (
                <DropdownMenuItem
                  key={t}
                  onClick={() => setTheme(t)}
                  className={theme === t ? "bg-accent" : ""}
                >
                  {t === "dark" && "Classic Dark"}
                  {t === "light" && "Clean Light"}
                  {t === "cyber" && "Cyberpunk Neon"}
                  {t === "midnight" && "Midnight Blue"}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Font</DropdownMenuLabel>
              {(["sans", "sci", "mono"] as Font[]).map((f) => (
                <DropdownMenuItem
                  key={f}
                  onClick={() => setFont(f)}
                  className={font === f ? "bg-accent" : ""}
                >
                  <Type className="h-3.5 w-3.5 mr-2" />
                  {f === "sans" && "Modern Sans"}
                  {f === "sci" && "Futuristic Sci-Fi"}
                  {f === "mono" && "Retro Monospace"}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" title={user?.email ?? "Account"}>
                <UserIcon className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              <DropdownMenuLabel className="max-w-[220px] truncate">
                {user?.email ?? "Account"}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <Link to="/settings" className="cursor-pointer">
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="h-3.5 w-3.5 mr-2" /> Settings
                </DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator />
              {isAdmin && (
                <>
                  <Link to="/admin" className="cursor-pointer">
                    <DropdownMenuItem className="cursor-pointer">
                      <ShieldAlert className="h-3.5 w-3.5 mr-2 text-violet-400" /> Admin Panel
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer">
                <LogOut className="h-3.5 w-3.5 mr-2" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
