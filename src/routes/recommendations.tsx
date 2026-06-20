import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { BrainCircuit, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { smartRecommend } from "@/lib/ai.functions";
import { listItems } from "@/lib/db";
import { toast } from "sonner";

export const Route = createFileRoute("/recommendations")({
  head: () => ({
    meta: [
      { title: "Smart AI Recommendations · CineTrack Pro" },
      {
        name: "description",
        content: "Personalized AI recommendations based on what you've watched and loved.",
      },
    ],
  }),
  component: RecsPage,
});

interface Rec {
  title: string;
  category: string;
  reason: string;
}

function RecsPage() {
  const ai = useServerFn(smartRecommend);
  const [recs, setRecs] = useState<Rec[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    listItems().then((i) => setCount(i.length));
  }, []);

  async function run() {
    setLoading(true);
    try {
      const items = await listItems();
      const watched = items
        .filter((i) => i.status === "watched")
        .sort((a, b) => (b.rating ?? b.tmdbRating ?? 0) - (a.rating ?? a.tmdbRating ?? 0))
        .slice(0, 40)
        .map((i) => ({
          title: i.title,
          genres: i.genres,
          rating: i.rating ?? i.tmdbRating,
          category: i.category,
        }));
      if (!watched.length) {
        toast.error("Add and mark some titles as Watched first.");
        return;
      }
      const res = await ai({ data: { watched } });
      setRecs(res.recommendations ?? []);
    } catch (e: any) {
      toast.error(e.message ?? "AI failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-aurora min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs">
            <Sparkles className="h-3 w-3" /> Powered by Lovable AI
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Smart <span className="text-gradient">Recommendations</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Pulls your top-rated picks from IndexedDB and asks AI for what to watch next.
          </p>
          <Button size="lg" onClick={run} disabled={loading} className="gap-2">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <BrainCircuit className="h-4 w-4" />
            )}
            Generate from my {count} item{count !== 1 ? "s" : ""}
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {recs.map((r, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-5 border border-border/50 hover:border-primary/40 transition"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {r.category}
              </div>
              <h3 className="text-lg font-semibold mt-1">{r.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{r.reason}</p>
            </div>
          ))}
          {!recs.length && !loading && (
            <div className="sm:col-span-2 text-center text-sm text-muted-foreground py-12">
              No recommendations yet — tap Generate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
