"use client";

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, Film, Tv, X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import {
  tmdbUpcomingIndia,
  tmdbUpcomingCustom,
  type TMDBSearchItem,
} from "@/lib/tmdb.functions";
import { LazyImage } from "@/components/lazy-image";
import { DetailsModal } from "@/components/details-modal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/coming-soon")({
  head: () => ({
    meta: [
      { title: "Coming Soon · CineTrack Pro" },
      {
        name: "description",
        content: "Upcoming releases, Indian titles, Korean dramas, and Hollywood hits.",
      },
    ],
  }),
  component: ComingSoonPage,
});

type Kind = "movie" | "series";
const TABS: { kind: Kind; label: string; icon: typeof Film }[] = [
  { kind: "movie", label: "Indian Movies", icon: Film },
  { kind: "series", label: "Indian Web Series", icon: Tv },
];

const TABS_NAV = [
  { id: "released", label: "Released" },
  { id: "upcoming", label: "Upcoming" },
  { id: "announced", label: "Announced" },
] as const;

type ActiveTab = (typeof TABS_NAV)[number]["id"];

function ComingSoonPage() {
  const fetchUpcoming = useServerFn(tmdbUpcomingIndia);
  const fetchCustomUpcoming = useServerFn(tmdbUpcomingCustom);

  const [kind, setKind] = useState<Kind>("movie");
  const [activeTab, setActiveTab] = useState<ActiveTab>("upcoming");
  const [cache, setCache] = useState<Record<Kind, TMDBSearchItem[] | null>>({
    movie: null,
    series: null,
  });
  const [error, setError] = useState<string | null>(null);
  const [kdramas, setKdramas] = useState<TMDBSearchItem[] | null>(null);
  const [hollywood, setHollywood] = useState<TMDBSearchItem[] | null>(null);
  const [loadingCustom, setLoadingCustom] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<TMDBSearchItem | null>(null);

  useEffect(() => {
    if (cache[kind] !== null) return;
    let cancelled = false;
    setError(null);
    fetchUpcoming({ data: { kind } })
      .then((r) => {
        if (!cancelled) setCache((c) => ({ ...c, [kind]: r }));
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
      });
    return () => {
      cancelled = true;
    };
  }, [kind, cache, fetchUpcoming]);

  useEffect(() => {
    let cancelled = false;
    setLoadingCustom(true);
    Promise.all([
      fetchCustomUpcoming({ data: { category: "kdrama" } }),
      fetchCustomUpcoming({ data: { category: "hollywood" } }),
    ])
      .then(([kd, hw]) => {
        if (!cancelled) {
          setKdramas(kd);
          setHollywood(hw);
        }
      })
      .catch((e) => {
        console.error("Failed to load custom upcoming", e);
      })
      .finally(() => {
        if (!cancelled) setLoadingCustom(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchCustomUpcoming]);

  const items = cache[kind];

  const todayStr = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  const filterByTab = useCallback((list: TMDBSearchItem[] | null) => {
    if (!list) return null;
    return list.filter((it) => {
      if (activeTab === "released") {
        return it.releaseDate && it.releaseDate < todayStr;
      }
      if (activeTab === "upcoming") {
        return it.releaseDate && it.releaseDate >= todayStr;
      }
      // "announced"
      return !it.releaseDate;
    });
  }, [activeTab, todayStr]);

  const sorted = useMemo(() => {
    if (!items) return null;
    return [...items].sort((a, b) => (a.releaseDate || "").localeCompare(b.releaseDate || ""));
  }, [items]);

  const filteredSorted = useMemo(() => {
    return filterByTab(sorted);
  }, [sorted, filterByTab]);

  const filteredKdramas = useMemo(() => {
    return filterByTab(kdramas);
  }, [kdramas, filterByTab]);

  const filteredHollywood = useMemo(() => {
    return filterByTab(hollywood);
  }, [hollywood, filterByTab]);

  const kdramaTitle = useMemo(() => {
    if (activeTab === "released") return "Released K-Dramas (Hindi Dubbed) 🇰🇷";
    if (activeTab === "announced") return "Announced K-Dramas (Hindi Dubbed) 🇰🇷";
    return "Upcoming K-Dramas (Hindi Dubbed) 🇰🇷";
  }, [activeTab]);

  const hollywoodTitle = useMemo(() => {
    if (activeTab === "released") return "Released Hollywood Hits 🎬";
    if (activeTab === "announced") return "Announced Hollywood Hits 🎬";
    return "Popular Hollywood Releases 🎬";
  }, [activeTab]);

  // Compute releasing this month vs later releases
  const currentMonthStats = useMemo(() => {
    if (!filteredSorted) return { thisMonth: [], others: [] };
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-based month index (0 = Jan, 11 = Dec)

    const thisMonth: TMDBSearchItem[] = [];
    const others: TMDBSearchItem[] = [];

    filteredSorted.forEach((it) => {
      if (!it.releaseDate) {
        others.push(it);
        return;
      }
      const parts = it.releaseDate.split("-");
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const monthIndex = parseInt(parts[1], 10) - 1; // Convert 1-based month string to 0-based index
        if (year === currentYear && monthIndex === currentMonth) {
          thisMonth.push(it);
        } else {
          others.push(it);
        }
      } else {
        others.push(it);
      }
    });

    return { thisMonth, others };
  }, [filteredSorted]);

  return (
    <div className="bg-aurora min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
            <CalendarDays className="h-7 w-7 text-primary" />
            Coming Soon <span className="text-gradient">India &amp; Global</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tracking highly anticipated upcoming releases across India, Korea, and Hollywood.
          </p>
        </header>

        {/* Sleek Horizontal Tab Navigation Menu */}
        <div className="relative border-b border-white/10 pb-px flex gap-6">
          {TABS_NAV.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer duration-200 outline-none ${
                  isActive ? "text-white" : "text-muted-foreground hover:text-white"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          {TABS.map(({ kind: k, label, icon: Icon }) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                kind === k
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {error ? (
          <div className="glass rounded-2xl p-4 text-sm text-destructive border border-destructive/30">
            {error}
          </div>
        ) : !filteredSorted ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="w-full rounded-xl shimmer" style={{ aspectRatio: "1 / 1.481" }} />
                <div className="h-3 shimmer rounded w-3/4" />
                <div className="h-3 shimmer rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredSorted.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">
            No {activeTab} Indian {kind === "movie" ? "movies" : "series"} found.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Releasing This Month Highlight Section */}
            {currentMonthStats.thisMonth.length > 0 && (
              <section className="space-y-4 p-5 glass rounded-3xl border border-primary/20 bg-primary/5">
                <h2 className="text-xl font-bold tracking-tight text-gradient flex items-center gap-2">
                  <span>🔥</span> Releasing This Month ({currentMonthStats.thisMonth.length})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                   {currentMonthStats.thisMonth.map((it) => (
                    <UpcomingCard
                      key={it.tmdbId}
                      item={it}
                      kind={kind}
                      onClick={() => setSelectedMovie(it)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Rest of the Indian upcoming list */}
            <section className="space-y-4">
              {currentMonthStats.thisMonth.length > 0 && (
                <h2 className="text-lg font-semibold tracking-tight text-muted-foreground">
                  Later Releases
                </h2>
              )}
              {currentMonthStats.others.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">
                  No further releases found.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                   {currentMonthStats.others.map((it) => (
                    <UpcomingCard
                      key={it.tmdbId}
                      item={it}
                      kind={kind}
                      onClick={() => setSelectedMovie(it)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

         {/* Dedicated Row: K-Dramas */}
        <UpcomingRow
          title={kdramaTitle}
          items={filteredKdramas}
          loading={loadingCustom}
          activeTab={activeTab}
          onClick={(movie) => setSelectedMovie(movie)}
        />

        {/* Dedicated Row: Hollywood Hits */}
        <UpcomingRow
          title={hollywoodTitle}
          items={filteredHollywood}
          loading={loadingCustom}
          activeTab={activeTab}
          onClick={(movie) => setSelectedMovie(movie)}
        />
      </div>

      {selectedMovie && (
        <DetailsModal
          item={{
            tmdbId: selectedMovie.tmdbId,
            category: selectedMovie.industry === "K-Drama" 
              ? "series" 
              : (kind === "series" ? "series" : "movie"),
            title: selectedMovie.title,
            poster: selectedMovie.poster,
            industry: selectedMovie.industry,
            isDubbed: selectedMovie.industry === "K-Drama" || selectedMovie.title.toLowerCase().includes("dubbed") ? true : undefined,
            language: selectedMovie.industry === "K-Drama" || selectedMovie.title.toLowerCase().includes("dubbed") ? "Hindi" : undefined
          }}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

function formatReleaseDate(iso?: string): { full: string; rel: string } {
  if (!iso) return { full: "TBA", rel: "" };
  const d = new Date(iso + "T00:00:00");
  const full = d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const days = Math.round((d.getTime() - Date.now()) / 86400000);
  const rel =
    days <= 0
      ? "Today"
      : days === 1
        ? "Tomorrow"
        : days < 30
          ? `in ${days} days`
          : days < 365
            ? `in ${Math.round(days / 30)} mo`
            : `in ${Math.round(days / 365)} yr`;
  return { full, rel };
}

function UpcomingCard({
  item,
  onClick,
}: {
  item: TMDBSearchItem;
  kind: Kind;
  onClick: () => void;
}) {
  const { full, rel } = formatReleaseDate(item.releaseDate);

  return (
    <div className="group text-left rounded-xl transition flex flex-col h-full">
      <div
        className="w-full relative z-50 cursor-pointer pointer-events-auto select-none aspect-[1/1.481] rounded-xl overflow-hidden"
        onClick={onClick}
      >
        {item.poster ? (
          <LazyImage
            src={item.poster}
            alt={item.title}
            className="h-full w-full object-cover animate-fade-in"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted-foreground text-xs px-2 text-center bg-card">
            {item.title}
          </div>
        )}
        {/* Play Icon in the center — visible on hover with scale animation */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
          <div className="rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out">
            <Play className="h-6 w-6 fill-current translate-x-0.5" />
          </div>
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <div className="text-sm font-semibold truncate">{item.title}</div>
        <div className="text-[11px] text-muted-foreground">{full}</div>
      </div>
    </div>
  );
}

function UpcomingRow({
  title,
  items,
  loading,
  activeTab,
  onClick,
}: {
  title: string;
  items: TMDBSearchItem[] | null;
  loading: boolean;
  activeTab: string;
  onClick: (movie: TMDBSearchItem) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  }

  return (
    <section className="space-y-3 pt-8 border-t border-border/40">
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight">{title}</h2>
        <div className="hidden md:flex gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            className="cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            className="cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {loading ? (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="shrink-0 w-[150px] md:w-[170px] space-y-2 animate-pulse">
              <div className="w-full rounded-xl bg-muted" style={{ aspectRatio: "1 / 1.481" }} />
              <div className="h-3 bg-muted rounded mt-2 w-3/4" />
            </div>
          ))}
        </div>
      ) : !items?.length ? (
        <div className="glass rounded-xl p-6 text-center text-xs text-muted-foreground">
          No {activeTab} titles found.
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth no-scrollbar"
        >
          {items.map((it) => (
            <div key={it.tmdbId} className="shrink-0 snap-start w-[150px] md:w-[170px]">
              <UpcomingCard
                item={it}
                kind={it.industry === "K-Drama" ? "series" : "movie"}
                onClick={() => onClick(it)}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}


