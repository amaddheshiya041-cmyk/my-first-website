import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import { Film, Tv, Sparkles, ArrowRight } from "lucide-react";
import { TrendingRow } from "@/components/trending-row";
import { useMediaStore } from "@/lib/stores/media-store";
import { PageTransition } from "@/components/page-transition";
import { NumberTicker } from "@/components/number-ticker";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · CineTrack Pro" },
      {
        name: "description",
        content: "Trending this week + your personal counters for movies, web series, and anime.",
      },
    ],
  }),
  component: DashboardPage,
  errorComponent: ({ error }) => (
    <div className="p-8 text-center text-destructive">Dashboard error: {error.message}</div>
  ),
  notFoundComponent: () => <div className="p-8">Not found.</div>,
});

function DashboardPage() {
  // Select primitive/stable slices only — never a function call that returns a new object.
  const items = useMediaStore((s) => s.items);
  const loaded = useMediaStore((s) => s.loaded);
  const refresh = useMediaStore((s) => s.refresh);

  // Trigger initial load exactly once (refresh is stable from zustand).
  useEffect(() => {
    if (!loaded) refresh();
  }, [loaded, refresh]);

  // Derive counters with useMemo so the object reference is stable across renders.
  const counts = useMemo(() => {
    const by = (cat: "movie" | "series" | "anime", watchedOnly = false) =>
      items.filter((x) => x.category === cat && (!watchedOnly || x.status === "watched")).length;
    return {
      movies: by("movie"),
      series: by("series"),
      anime: by("anime"),
      movies_watched: by("movie", true),
      series_completed: by("series", true),
      anime_watched: by("anime", true),
    };
  }, [items]);

  return (
    <PageTransition>
      <div className="bg-aurora min-h-screen">
        <div className="mx-auto max-w-7xl px-4 py-8 space-y-10">
          <header>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Your <span className="text-gradient">CineTrack</span>
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Trending this week · your independent counters · everything in one glance.
            </p>
          </header>

          {/* Independent counter cards — never aggregated */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <CounterCard
              to="/movies"
              label="Total Movies Watched"
              emoji="🎬"
              value={counts.movies_watched}
              secondary={`${counts.movies} Total in your library`}
              gradient="from-orange-500/30 via-rose-500/20 to-amber-500/10"
              ring="ring-orange-500/40"
              accent="text-orange-300"
            />
            <CounterCard
              to="/series"
              label="Total Web Series Completed"
              emoji="📺"
              value={counts.series_completed}
              secondary={`${counts.series} Total in your library`}
              gradient="from-sky-500/30 via-indigo-500/20 to-cyan-500/10"
              ring="ring-sky-500/40"
              accent="text-sky-300"
            />
            <CounterCard
              to="/anime"
              label="Total Anime Watched"
              emoji="🌸"
              value={counts.anime_watched}
              secondary={`${counts.anime} Total in your library`}
              gradient="from-fuchsia-500/30 via-pink-500/20 to-purple-500/10"
              ring="ring-fuchsia-500/40"
              accent="text-fuchsia-300"
            />
          </section>

          {/* Trending rows */}
          <TrendingRow kind="movie" title="Trending Movies This Week" accent="bg-orange-400" />
          <TrendingRow kind="series" title="Trending Web Series This Week" accent="bg-sky-400" />
          <TrendingRow kind="anime" title="Trending Anime This Week" accent="bg-fuchsia-400" />
        </div>
      </div>
    </PageTransition>
  );
}

function CounterCard({
  to,
  label,
  emoji,
  value,
  secondary,
  gradient,
  ring,
  accent,
}: {
  to: string;
  label: string;
  emoji: string;
  value: number;
  secondary: string;
  gradient: string;
  ring: string;
  accent: string;
}) {
  return (
    <Link
      to={to}
      className={`group relative glass rounded-3xl p-6 border border-border/50 ring-1 ${ring} overflow-hidden transition hover:-translate-y-0.5 hover:shadow-elegant`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 pointer-events-none`}
      />
      <div className="relative flex flex-col gap-2">
        <div className="text-3xl">{emoji}</div>
        <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
        <div className={`text-5xl font-bold ${accent}`}>
          <NumberTicker value={value} />
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-muted-foreground">{secondary}</span>
          <ArrowRight className="h-4 w-4 opacity-50 group-hover:translate-x-1 transition" />
        </div>
      </div>
    </Link>
  );
}

// Icons imported but unused — keep tree-shake friendly.
void Film;
void Tv;
void Sparkles;
