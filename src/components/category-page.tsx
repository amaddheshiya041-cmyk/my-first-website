import { useState } from "react";
import { useCallback, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/page-transition";
import { listItems, type Category, type MediaItem } from "@/lib/db";
import { ItemCard } from "@/components/item-card";
import { AddDialog } from "@/components/add-dialog";
import { EditDialog } from "@/components/edit-dialog";
import { ShareCardDialog } from "@/components/share-card-dialog";
import { DetailsModal } from "@/components/details-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search } from "lucide-react";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } },
} as const;
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" as const } },
} as const;

type Sort = "az" | "updated" | "added";

const PAGE_SIZE = 60;

interface Props {
  category: Category;
  title: string;
  blurb: string;
}

export function CategoryPage({ category, title, blurb }: Props) {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<MediaItem | null>(null);
  const [shareTarget, setShareTarget] = useState<MediaItem | null>(null);
  const [sort, setSort] = useState<Sort>("added");
  const [status, setStatus] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const refresh = useCallback(() => {
    listItems(category).then(setItems);
  }, [category]);

  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener("ct:items-changed", handler);
    return () => window.removeEventListener("ct:items-changed", handler);
  }, [refresh]);

  // Optimistic local patch — avoids re-reading the entire DB on every +/- click.
  const patchItem = useCallback((id: string, patch: Partial<MediaItem> | null) => {
    setItems((prev) => {
      if (patch === null) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, ...patch } : i));
    });
  }, []);

  const filtered = useMemo(() => {
    let r = items;
    if (status !== "all") r = r.filter((i) => i.status === status);
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter(
        (i) =>
          i.title.toLowerCase().includes(q) || i.genres.some((g) => g.toLowerCase().includes(q)),
      );
    }
    const sorter = (a: MediaItem, b: MediaItem) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "updated") return b.updatedAt - a.updatedAt;
      return b.addedAt - a.addedAt;
    };
    return [...r].sort((a, b) => {
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
      return sorter(a, b);
    });
  }, [items, sort, status, query]);

  // reset pagination when the filtered set changes meaningfully
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [category, status, query, sort]);

  const pageItems = useMemo(() => filtered.slice(0, visible), [filtered, visible]);

  const onEdit = useCallback((it: MediaItem) => setEditTarget(it), []);
  const onShare = useCallback((it: MediaItem) => setShareTarget(it), []);

  return (
    <PageTransition>
      <div className="bg-aurora min-h-screen">
        <div className="mx-auto max-w-7xl px-4 py-6 space-y-5">
          <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {title}{" "}
                <span className="text-muted-foreground font-semibold">({items.length})</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-1 max-w-xl">{blurb}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search…"
                  className="pl-9 w-44"
                />
              </div>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All status</SelectItem>
                  <SelectItem value="watched">Watched</SelectItem>
                  <SelectItem value="watching">Watching</SelectItem>
                  <SelectItem value="plan">Plan to Watch</SelectItem>
                  <SelectItem value="dropped">Dropped</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="added">Date Added</SelectItem>
                  <SelectItem value="updated">Last Updated</SelectItem>
                  <SelectItem value="az">A → Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </header>

          {filtered.length === 0 ? (
            <div className="rounded-3xl glass p-16 text-center">
              <h3 className="text-xl font-semibold">Your {title.toLowerCase()} shelf is empty</h3>
              <p className="text-muted-foreground mt-1 mb-4">
                Tap the + button to add your first title.
              </p>
              <Button onClick={() => setAddOpen(true)}>
                <Plus className="h-4 w-4 mr-1" /> Add now
              </Button>
            </div>
          ) : (
            <>
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
                variants={gridVariants}
                initial="hidden"
                animate="show"
              >
                {pageItems.map((it) => (
                  <motion.div
                    key={it.id}
                    variants={cardVariants}
                    style={{ willChange: "transform, opacity" }}
                  >
                    <ItemCard
                      item={it}
                      onPatch={patchItem}
                      onRefresh={refresh}
                      onEdit={onEdit}
                      onShare={onShare}
                      setSelectedMovie={setSelectedMovie}
                    />
                  </motion.div>
                ))}
              </motion.div>
              {visible < filtered.length && (
                <div className="flex justify-center pt-2">
                  <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Load more ({filtered.length - visible} left)
                  </Button>
                </div>
              )}
            </>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => setAddOpen(true)}
          className="fixed bottom-6 right-6 z-30 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-elegant glow-ring flex items-center justify-center hover:scale-105 transition animate-float"
          aria-label="Add"
        >
          <Plus className="h-6 w-6" />
        </motion.button>

        <AddDialog open={addOpen} onOpenChange={setAddOpen} category={category} onAdded={refresh} />
        <EditDialog item={editTarget} onClose={() => setEditTarget(null)} onSaved={refresh} />
        <ShareCardDialog item={shareTarget} onClose={() => setShareTarget(null)} />
        {selectedMovie && (
          <DetailsModal
            item={selectedMovie}
            onClose={() => setSelectedMovie(null)}
            onAdded={refresh}
          />
        )}
      </div>
    </PageTransition>
  );
}
