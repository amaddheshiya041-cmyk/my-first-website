"use client";

import { memo, useState } from "react";
import {
  Heart,
  Plus,
  Minus,
  Edit3,
  Trash2,
  Share2,
  MoveRight,
  Film,
  Tv,
  Sparkles,
  Loader2,
  AlertTriangle,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MediaItem, Category } from "@/lib/db";
import { putItem, deleteItem } from "@/lib/db";
import { toast } from "sonner";
import { type DetailsTarget } from "@/components/details-modal";
import { LazyImage } from "@/components/lazy-image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const CAT_ICON = { movie: Film, series: Tv, anime: Sparkles } as const;
const STATUS_LABEL: Record<MediaItem["status"], string> = {
  watched: "Watched",
  watching: "Watching",
  plan: "Plan",
  dropped: "Dropped",
};
const STATUS_COLOR: Record<MediaItem["status"], string> = {
  watched: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  watching: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  plan: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  dropped: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

function fmtDate(t: number) {
  return new Date(t).toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getFallbackLanguages(category: Category, industry?: string): string[] {
  if (category === "anime") {
    return ["Japanese", "English"];
  }
  const ind = (industry || "").toLowerCase();
  if (ind.includes("india") || ind.includes("hindi")) {
    return ["Hindi", "English", "Tamil", "Telugu"];
  }
  if (ind.includes("korea") || ind.includes("k-drama") || ind.includes("kr")) {
    return ["Korean", "Hindi"];
  }
  if (ind.includes("hollywood") || ind.includes("us") || ind.includes("en") || ind.includes("uk")) {
    return ["English", "Hindi"];
  }
  return ["English"];
}

interface Props {
  item: MediaItem;
  onPatch: (id: string, patch: Partial<MediaItem> | null) => void;
  onRefresh: () => void;
  onEdit: (item: MediaItem) => void;
  onShare: (item: MediaItem) => void;
  setSelectedMovie: (movie: any) => void;
}

function ItemCardImpl({ item, onPatch, onRefresh, onEdit, onShare, setSelectedMovie }: Props) {
  const Icon = CAT_ICON[item.category];
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function toggleFav() {
    const next = { favorite: !item.favorite, updatedAt: Date.now() };
    onPatch(item.id, next);
    await putItem({ ...item, ...next });
  }
  async function bump(field: "seasons" | "episodes", delta: number) {
    const value = Math.max(0, (item[field] ?? 0) + delta);
    const next = { [field]: value, updatedAt: Date.now() } as Partial<MediaItem>;
    onPatch(item.id, next);
    await putItem({ ...item, ...next });
  }
  async function move(to: Category) {
    if (to === item.category) return;
    const newId = item.tmdbId ? `${to}:${item.tmdbId}` : item.id.replace(/^[^:]+:/, `${to}:`);
    try {
      await putItem({ ...item, id: newId, category: to, updatedAt: Date.now() });
      await deleteItem(item.id);
      onPatch(item.id, null);
      toast.success(`Moved to ${to}`);
      onRefresh();
    } catch (e: any) {
      toast.error(e?.message ?? "Move failed");
    }
  }

  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await deleteItem(item.id);
      onPatch(item.id, null);
      toast.success(`"${item.title}" removed from your list`);
    } catch (e: any) {
      toast.error(e?.message ?? "Delete failed");
      onRefresh();
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  async function cycleStatus() {
    const order: MediaItem["status"][] = ["watched", "watching", "plan", "dropped"];
    const status = order[(order.indexOf(item.status) + 1) % order.length];
    const updatedAt = Date.now();
    onPatch(item.id, { status, updatedAt });
    try {
      await putItem({ ...item, status, updatedAt });
    } catch (e: any) {
      toast.error(e?.message ?? "Status update failed");
      onRefresh();
    }
  }

  return (
    <>
      <div 
        onClick={() => setSelectedMovie(item)}
        className="group relative z-50 cursor-pointer pointer-events-auto rounded-2xl overflow-hidden glass border border-border/50 transition-all hover:border-primary/40 hover:shadow-elegant gpu-card"
      >
        {/* Poster Area — click opens full details modal */}
        <div className="w-full relative">
          <div
            className="w-full relative select-none aspect-[1/1.481]"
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
          {/* Favorite heart — z-[55] sits above the card's z-50 click-catcher */}
          {item.favorite && (
            <div className="absolute top-2 left-2 z-[55] rounded-full bg-rose-500/90 p-1.5 shadow-glow pointer-events-none">
              <Heart className="h-3 w-3 fill-current text-white" />
            </div>
          )}
          {/* Status badge — z-[55], stopPropagation so it only cycles status */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              cycleStatus();
            }}
            className={`absolute top-2 right-2 z-[55] text-[9px] font-semibold px-2 py-0.5 rounded-full border cursor-pointer hover:opacity-80 transition ${STATUS_COLOR[item.status]}`}
            title="Cycle status"
          >
            {STATUS_LABEL[item.status]}
          </button>
          {/* Rating badge — z-[55], purely visual */}
          {item.tmdbRating ? (
            <span className="absolute bottom-2 right-2 z-[55] text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/90 text-black inline-flex items-center gap-0.5 pointer-events-none">
              ★ {item.tmdbRating.toFixed(1)}
            </span>
          ) : null}
        </div>

        <div className="p-3 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-tight truncate" title={item.title}>
                {item.title}
              </h3>
              <p className="text-[11px] text-muted-foreground truncate">
                {item.year ?? "—"}
                {item.industry ? ` · ${item.industry}` : ""}
              </p>
            </div>
            <Icon className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
          </div>

          {item.category !== "movie" && (
            <div className="flex flex-wrap items-center gap-2 text-[11px]" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-0.5">
                <span className="text-muted-foreground">S</span>
                <button onClick={() => bump("seasons", -1)} className="rounded p-0.5 hover:bg-accent">
                  <Minus className="h-2.5 w-2.5" />
                </button>
                <span className="w-4 text-center font-medium">{item.seasons ?? 0}</span>
                <button onClick={() => bump("seasons", 1)} className="rounded p-0.5 hover:bg-accent">
                  <Plus className="h-2.5 w-2.5" />
                </button>
              </div>
              <div className="flex items-center gap-0.5">
                <span className="text-muted-foreground">E</span>
                <button
                  onClick={() => bump("episodes", -1)}
                  className="rounded p-0.5 hover:bg-accent"
                >
                  <Minus className="h-2.5 w-2.5" />
                </button>
                <span className="w-6 text-center font-medium">{item.episodes ?? 0}</span>
                <button onClick={() => bump("episodes", 1)} className="rounded p-0.5 hover:bg-accent">
                  <Plus className="h-2.5 w-2.5" />
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-1 gap-2">
            <span className="text-[10px] text-muted-foreground truncate">
              Added {fmtDate(item.addedAt)}
            </span>
            <div 
              className="flex items-center gap-0.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={() => onShare(item)}
                title="Share card"
              >
                <Share2 className="h-3 w-3" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={() => onEdit(item)}
                title="Edit"
              >
                <Edit3 className="h-3 w-3" />
              </Button>
              <MoveButton current={item.category} onMove={move} />
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 text-destructive hover:text-red-400"
                onClick={(e) => {
                  e.stopPropagation();
                  setConfirmOpen(true);
                }}
                title="Delete"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
        <AlertDialogContent className="glass border-border/50 max-w-sm bg-[#0b0817] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              Remove from List
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/60 pt-1 leading-relaxed">
              Remove{" "}
              <span className="font-semibold text-white">"{item.title}"</span> from your list?
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2">
            <AlertDialogCancel
              disabled={deleting}
              className="bg-white/10 hover:bg-white/15 text-white border-none cursor-pointer"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700 text-white cursor-pointer"
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> Removing…
                </>
              ) : (
                "Remove"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export const ItemCard = memo(
  ItemCardImpl,
  (a, b) =>
    a.item === b.item &&
    a.onPatch === b.onPatch &&
    a.onRefresh === b.onRefresh &&
    a.onEdit === b.onEdit &&
    a.onShare === b.onShare &&
    a.setSelectedMovie === b.setSelectedMovie,
);

function MoveButton({ current, onMove }: { current: Category; onMove: (c: Category) => void }) {
  const others: Category[] = (["movie", "series", "anime"] as Category[]).filter(
    (c) => c !== current,
  );
  return (
    <div className="relative group/move">
      <Button size="icon" variant="ghost" className="h-6 w-6" title="Move">
        <MoveRight className="h-3 w-3" />
      </Button>
      <div className="absolute right-0 bottom-full mb-1 hidden group-hover/move:flex flex-col rounded-lg glass border border-border p-1 z-20">
        {others.map((c) => (
          <button
            key={c}
            onClick={() => onMove(c)}
            className="text-[11px] px-2 py-1 rounded hover:bg-accent text-left whitespace-nowrap capitalize"
          >
            {c === "movie" ? "Movie" : c === "series" ? "Series" : "Anime"}
          </button>
        ))}
      </div>
    </div>
  );
}
