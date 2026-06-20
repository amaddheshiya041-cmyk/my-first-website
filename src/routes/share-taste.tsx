import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { listItems, type MediaItem } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Share2, Sparkles } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/share-taste")({
  head: () => ({
    meta: [
      { title: "Friend Taste Match · CineTrack Pro" },
      {
        name: "description",
        content: "Share your taste profile and see how much you match with a friend.",
      },
    ],
  }),
  component: ShareTaste,
});

interface Profile {
  name: string;
  topGenres: string[];
  titles: string[];
}

function encodeProfile(p: Profile) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(p))));
}
function decodeProfile(s: string): Profile | null {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  } catch {
    return null;
  }
}

function buildProfile(items: MediaItem[], name: string): Profile {
  const genreMap = new Map<string, number>();
  items.forEach((i) => i.genres.forEach((g) => genreMap.set(g, (genreMap.get(g) ?? 0) + 1)));
  const topGenres = [...genreMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([g]) => g);
  const titles = items
    .filter((i) => i.status === "watched" && (i.rating ?? i.tmdbRating ?? 0) >= 7)
    .sort((a, b) => (b.rating ?? b.tmdbRating ?? 0) - (a.rating ?? a.tmdbRating ?? 0))
    .slice(0, 30)
    .map((i) => i.title);
  return { name, topGenres, titles };
}

function ShareTaste() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [name, setName] = useState("Me");
  const [link, setLink] = useState("");
  const [friend, setFriend] = useState<Profile | null>(null);

  useEffect(() => {
    listItems().then(setItems);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    const m = hash.match(/data=([^&]+)/);
    if (m) {
      const p = decodeProfile(decodeURIComponent(m[1]));
      if (p) setFriend(p);
    }
  }, []);

  function generate() {
    const profile = buildProfile(items, name || "Friend");
    const encoded = encodeProfile(profile);
    const url = `${window.location.origin}/share-taste#data=${encodeURIComponent(encoded)}`;
    setLink(url);
    navigator.clipboard
      .writeText(url)
      .then(() => toast.success("Link copied!"))
      .catch(() => {});
  }

  const match = useMemo(() => {
    if (!friend) return null;
    const me = buildProfile(items, "You");
    const titleSet = new Set(me.titles.map((t) => t.toLowerCase()));
    const common = friend.titles.filter((t) => titleSet.has(t.toLowerCase()));
    const genreSet = new Set(me.topGenres.map((g) => g.toLowerCase()));
    const commonGenres = friend.topGenres.filter((g) => genreSet.has(g.toLowerCase()));
    const titleScore = friend.titles.length
      ? (common.length / Math.min(friend.titles.length, me.titles.length || 1)) * 100
      : 0;
    const genreScore = friend.topGenres.length
      ? (commonGenres.length / Math.min(friend.topGenres.length, me.topGenres.length || 1)) * 100
      : 0;
    const score = Math.round(titleScore * 0.65 + genreScore * 0.35);
    return { score: Math.min(100, score), common, commonGenres };
  }, [friend, items]);

  return (
    <div className="bg-aurora min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-10 space-y-8">
        <header className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs">
            <Sparkles className="h-3 w-3" /> Friend Match
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-3">
            Share Your <span className="text-gradient">Taste Profile</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Generate a link. When a friend opens it on their CineTrack Pro, they'll see your match
            %.
          </p>
        </header>

        {friend && match && (
          <div className="glass rounded-3xl p-8 text-center border border-border/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Taste Match
            </div>
            <div className="text-7xl font-black text-gradient my-3">{match.score}%</div>
            <p className="text-lg">
              Your taste matches <span className="font-semibold">{match.score}%</span> with{" "}
              <span className="font-semibold">{friend.name}</span>!
            </p>
            {match.common.length > 0 && (
              <div className="mt-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Both loved
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {match.common.slice(0, 12).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-full bg-primary/20 border border-primary/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {match.commonGenres.length > 0 && (
              <div className="mt-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Shared genres
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {match.commonGenres.map((g) => (
                    <span key={g} className="text-xs px-2 py-1 rounded-full glass">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="glass rounded-3xl p-6 border border-border/50 space-y-3">
          <h2 className="font-semibold flex items-center gap-2">
            <Share2 className="h-4 w-4" /> Generate your link
          </h2>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (e.g. Abhishek)"
          />
          <Button onClick={generate} className="w-full">
            Generate & copy link
          </Button>
          {link && (
            <div className="flex gap-2">
              <Input readOnly value={link} className="font-mono text-xs" />
              <Button
                size="icon"
                variant="ghost"
                onClick={() =>
                  navigator.clipboard.writeText(link).then(() => toast.success("Copied"))
                }
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Profile includes your top 5 genres & up to 30 highly-rated titles. Nothing is uploaded —
            encoded directly into the link.
          </p>
        </div>
      </div>
    </div>
  );
}
