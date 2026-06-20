import { memo, useMemo, useState } from "react";
import type { MediaItem } from "@/lib/db";

interface Region {
  id: string;
  label: string;
  match: (it: MediaItem) => boolean;
  // simplified blob path on a 1000x500 canvas
  d: string;
}

const REGIONS: Region[] = [
  {
    id: "us",
    label: "USA (Hollywood)",
    match: (i) => /hollywood|us|usa|united states/i.test(i.industry ?? ""),
    d: "M 120 150 Q 180 120 280 140 L 320 220 Q 260 260 180 250 Q 130 220 120 150 Z",
  },
  {
    id: "in",
    label: "India (Bollywood & South)",
    match: (i) => /india|bollywood|hindi|tamil|telugu/i.test(i.industry ?? ""),
    d: "M 620 220 Q 670 200 700 240 L 690 310 Q 650 330 620 300 Q 600 260 620 220 Z",
  },
  {
    id: "kr",
    label: "South Korea (K-Drama)",
    match: (i) => /korea|korean/i.test(i.industry ?? ""),
    d: "M 820 200 Q 845 195 855 215 L 850 245 Q 830 250 820 235 Z",
  },
  {
    id: "jp",
    label: "Japan (Anime)",
    match: (i) => i.category === "anime" || /japan|anime/i.test(i.industry ?? ""),
    d: "M 870 195 Q 905 185 915 210 L 920 245 Q 895 255 875 235 Z",
  },
];

function WorldMapImpl({ items }: { items: MediaItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  const counts = useMemo(() => {
    const m: Record<string, MediaItem[]> = {};
    REGIONS.forEach((r) => (m[r.id] = items.filter(r.match)));
    return m;
  }, [items]);

  const activeRegion = REGIONS.find((r) => r.id === active);

  return (
    <div className="grid md:grid-cols-[1fr_280px] gap-4">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-background border border-border/50">
        <svg viewBox="0 0 1000 500" className="w-full h-auto">
          {/* simple ocean dots backdrop */}
          {Array.from({ length: 40 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 73) % 1000}
              cy={(i * 41) % 500}
              r="1"
              className="fill-foreground/10"
            />
          ))}
          {REGIONS.map((r) => {
            const isActive = active === r.id;
            const has = counts[r.id].length > 0;
            return (
              <g key={r.id}>
                <path
                  d={r.d}
                  className={`cursor-pointer transition-all ${isActive ? "fill-primary" : has ? "fill-primary/60" : "fill-muted-foreground/20"} hover:fill-primary stroke-foreground/30`}
                  strokeWidth={1}
                  onClick={() => setActive(r.id === active ? null : r.id)}
                />
                {has && (
                  <text
                    x={getCenter(r.d).x}
                    y={getCenter(r.d).y}
                    textAnchor="middle"
                    className="fill-foreground font-bold pointer-events-none"
                    fontSize="14"
                  >
                    {counts[r.id].length}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-2 left-3 text-[10px] text-muted-foreground">
          Click a region for details
        </div>
      </div>

      <div className="glass rounded-2xl p-4 border border-border/50">
        {activeRegion ? (
          <>
            <h3 className="font-semibold">{activeRegion.label}</h3>
            <div className="text-xs text-muted-foreground mb-3">
              {counts[activeRegion.id].length} title(s)
            </div>
            <div className="space-y-1 max-h-72 overflow-auto pr-1">
              {counts[activeRegion.id].slice(0, 30).map((it) => (
                <div
                  key={it.id}
                  className="text-xs flex justify-between gap-2 py-1 border-b border-border/40"
                >
                  <span className="truncate">{it.title}</span>
                  <span className="text-muted-foreground shrink-0">{it.year ?? ""}</span>
                </div>
              ))}
              {!counts[activeRegion.id].length && (
                <div className="text-xs text-muted-foreground">Nothing yet from this region.</div>
              )}
            </div>
          </>
        ) : (
          <div className="text-sm text-muted-foreground">
            <div className="font-semibold text-foreground mb-2">Regions</div>
            {REGIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className="w-full flex justify-between items-center py-1.5 text-xs hover:text-foreground"
              >
                <span>{r.label}</span>
                <span className="text-muted-foreground">{counts[r.id].length}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function getCenter(d: string) {
  const nums = d.match(/-?\d+\.?\d*/g)?.map(Number) ?? [];
  let sx = 0,
    sy = 0,
    n = 0;
  for (let i = 0; i < nums.length - 1; i += 2) {
    sx += nums[i];
    sy += nums[i + 1];
    n++;
  }
  return n ? { x: sx / n, y: sy / n } : { x: 0, y: 0 };
}

export const WorldMap = memo(WorldMapImpl);
