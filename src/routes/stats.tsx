import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { listItems, type MediaItem } from "@/lib/db";
import { WorldMap } from "@/components/world-map";
import { NumberTicker } from "@/components/number-ticker";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Visual Stats Dashboard · CineTrack Pro" },
      {
        name: "description",
        content: "Interactive map, genre breakdown, and watch-status analytics.",
      },
    ],
  }),
  component: StatsPage,
});

const COLORS = [
  "#f97316",
  "#22d3ee",
  "#a855f7",
  "#10b981",
  "#eab308",
  "#f43f5e",
  "#3b82f6",
  "#84cc16",
];

function StatsPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  useEffect(() => {
    listItems().then(setItems);
  }, []);

  const genreData = useMemo(() => {
    const map = new Map<string, number>();
    items.forEach((i) => i.genres.forEach((g) => map.set(g, (map.get(g) ?? 0) + 1)));
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [items]);

  const statusData = useMemo(() => {
    const map = new Map<string, number>();
    items.forEach((i) => map.set(i.status, (map.get(i.status) ?? 0) + 1));
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [items]);

  const totals = useMemo(() => {
    const movies = items.filter((i) => i.category === "movie").length;
    const series = items.filter((i) => i.category === "series").length;
    const anime = items.filter((i) => i.category === "anime").length;
    const watched = items.filter((i) => i.status === "watched").length;
    return { movies, series, anime, watched, total: items.length };
  }, [items]);

  useEffect(() => {
    const h = () => listItems().then(setItems);
    window.addEventListener("ct:items-changed", h);
    return () => window.removeEventListener("ct:items-changed", h);
  }, []);

  return (
    <div className="bg-aurora min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Visual <span className="text-gradient">Stats</span>
          </h1>
          <p className="text-muted-foreground mt-1">Where your taste lives on the world map.</p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total", value: totals.total, accent: "text-gradient" },
            { label: "Movies", value: totals.movies },
            { label: "Web Series", value: totals.series },
            { label: "Anime", value: totals.anime },
            { label: "Watched", value: totals.watched },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-4 border border-border/50">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
              <div className={`text-3xl font-bold mt-1 ${s.accent ?? ""}`}>
                <NumberTicker value={s.value} />
              </div>
            </div>
          ))}
        </div>

        <div className="glass rounded-3xl p-6 border border-border/50">
          <h2 className="text-lg font-semibold mb-3">Interactive World Map</h2>
          <WorldMap items={items} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-3xl p-6 border border-border/50">
            <h2 className="text-lg font-semibold mb-3">Top Genres</h2>
            {genreData.length ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={genreData} layout="vertical" margin={{ left: 30 }}>
                  <XAxis type="number" stroke="currentColor" opacity={0.5} fontSize={11} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="currentColor"
                    opacity={0.7}
                    fontSize={11}
                    width={90}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                    {genreData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <Empty />
            )}
          </div>

          <div className="glass rounded-3xl p-6 border border-border/50">
            <h2 className="text-lg font-semibold mb-3">Watch Status</h2>
            {statusData.length ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={100}
                    paddingAngle={3}
                  >
                    {statusData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <Empty />
            )}
            <div className="flex flex-wrap gap-2 mt-3 justify-center">
              {statusData.map((s, i) => (
                <span key={s.name} className="text-xs px-2 py-1 rounded-full glass capitalize">
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  {s.name}: {s.value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Empty() {
  return (
    <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">
      Add items to see analytics.
    </div>
  );
}
