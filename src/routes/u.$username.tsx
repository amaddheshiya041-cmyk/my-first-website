"use client";

import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/page-transition";
import { NumberTicker } from "@/components/number-ticker";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Heart, Star, Film, Tv, Sparkles, ArrowLeft, Play } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { getPublicProfile, type PublicProfile, type PublicMediaItem } from "@/lib/media.functions";
import { isFollowing, follow, unfollow } from "@/lib/social";
import { useAuth } from "@/lib/auth-context";
import { putItem, makeId, type MediaItem } from "@/lib/db";

export const Route = createFileRoute("/u/$username")({
  head: ({ params }) => ({
    meta: [
      { title: `@${params.username} · CineTrack Pro` },
      { name: "description", content: `Public CineTrack profile for @${params.username}.` },
    ],
  }),
  component: PublicProfilePage,
  errorComponent: ({ error }) => (
    <div className="p-8 text-center text-destructive">Profile error: {error.message}</div>
  ),
  notFoundComponent: () => <div className="p-8">Profile not found.</div>,
});

function PublicProfilePage() {
  const { username } = Route.useParams();
  const { user } = useAuth();
  const fetchProfile = useServerFn(getPublicProfile);
  const [profile, setProfile] = useState<PublicProfile | null | undefined>(undefined);
  const [follows, setFollows] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setProfile(undefined);
    fetchProfile({ data: { username } })
      .then((p) => {
        if (!cancelled) setProfile(p);
      })
      .catch((e) => {
        if (!cancelled) {
          toast.error(e instanceof Error ? e.message : "Failed to load profile");
          setProfile(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [username, fetchProfile]);

  useEffect(() => {
    if (!profile || !user || profile.id === user.id) {
      setFollows(null);
      return;
    }
    isFollowing(profile.id)
      .then(setFollows)
      .catch(() => setFollows(false));
  }, [profile, user]);

  async function toggleFollow() {
    if (!profile) return;
    setBusy(true);
    try {
      if (follows) {
        await unfollow(profile.id);
        setFollows(false);
        toast.success(`Unfollowed @${profile.username}`);
      } else {
        await follow(profile.id);
        setFollows(true);
        toast.success(`Following @${profile.username}`);
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }

  if (profile === undefined) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <Skeleton className="h-40 w-full rounded-3xl" />
        <div className="grid grid-cols-3 gap-3">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
        <Skeleton className="h-96 w-full rounded-3xl" />
      </div>
    );
  }
  if (profile === null) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-3">
        <h1 className="text-2xl font-bold">No such user</h1>
        <p className="text-muted-foreground">We couldn't find anyone with username "{username}".</p>
        <Link to="/profile">
          <Button variant="secondary">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to your profile
          </Button>
        </Link>
      </div>
    );
  }

  const isMe = user?.id === profile.id;
  const movies = profile.items.filter((i) => i.category === "movie");
  const series = profile.items.filter((i) => i.category === "series");
  const anime = profile.items.filter((i) => i.category === "anime");

  return (
    <PageTransition>
      <div className="bg-aurora min-h-screen">
        <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
          <div className="glass rounded-3xl p-6 border border-border/50 flex flex-wrap items-start gap-6">
            <Avatar className="h-24 w-24 ring-2 ring-primary/40">
              <AvatarImage src={profile.avatar_url ?? undefined} />
              <AvatarFallback className="text-2xl">
                {(profile.username || "U").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-[220px]">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {profile.display_name || profile.username}
                </h1>
                <span className="text-muted-foreground">@{profile.username}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {profile.followers} followers · {profile.following} following
              </div>
              {profile.bio && (
                <p className="text-sm mt-3 max-w-2xl whitespace-pre-wrap">{profile.bio}</p>
              )}
              {!isMe && (
                <div className="mt-4">
                  <Button
                    size="sm"
                    variant={follows ? "secondary" : "default"}
                    onClick={toggleFollow}
                    disabled={busy || follows === null}
                  >
                    {busy && <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />}
                    {follows ? "Unfollow" : "Follow"}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Independent counters (mirrors dashboard) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FriendCounter
              emoji="🎬"
              label="Movies Watched"
              value={profile.counts.movies_watched}
              total={profile.counts.movies}
              accent="text-orange-300"
              ring="ring-orange-500/40"
              gradient="from-orange-500/30 via-rose-500/20 to-amber-500/10"
            />
            <FriendCounter
              emoji="📺"
              label="Web Series Completed"
              value={profile.counts.series_completed}
              total={profile.counts.series}
              accent="text-sky-300"
              ring="ring-sky-500/40"
              gradient="from-sky-500/30 via-indigo-500/20 to-cyan-500/10"
            />
            <FriendCounter
              emoji="🌸"
              label="Anime Watched"
              value={profile.counts.anime_watched}
              total={profile.counts.anime}
              accent="text-fuchsia-300"
              ring="ring-fuchsia-500/40"
              gradient="from-fuchsia-500/30 via-pink-500/20 to-purple-500/10"
            />
          </section>

          {profile.top_favorites?.length ? (
            <section className="glass rounded-3xl p-6 border border-border/50">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-400" /> All-Time Top 4
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {profile.top_favorites.slice(0, 4).map((f) => (
                  <div
                    key={f.tmdbId}
                    className="rounded-xl overflow-hidden glass border border-border/50"
                    style={{ aspectRatio: "1 / 1.481" }}
                  >
                    {f.poster ? (
                      <img src={f.poster} alt={f.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full bg-muted flex items-center justify-center">
                        <Star className="h-8 w-8 opacity-40" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <Tabs defaultValue="movies">
            <TabsList className="grid grid-cols-3 max-w-md">
              <TabsTrigger value="movies">
                <Film className="h-3.5 w-3.5 mr-1.5" />
                Movies ({movies.length})
              </TabsTrigger>
              <TabsTrigger value="series">
                <Tv className="h-3.5 w-3.5 mr-1.5" />
                Series ({series.length})
              </TabsTrigger>
              <TabsTrigger value="anime">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Anime ({anime.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="movies" className="mt-4">
              <PublicGrid items={movies} isMe={isMe} />
            </TabsContent>
            <TabsContent value="series" className="mt-4">
              <PublicGrid items={series} isMe={isMe} />
            </TabsContent>
            <TabsContent value="anime" className="mt-4">
              <PublicGrid items={anime} isMe={isMe} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageTransition>
  );
}

function FriendCounter({
  emoji,
  label,
  value,
  total,
  accent,
  ring,
  gradient,
}: {
  emoji: string;
  label: string;
  value: number;
  total: number;
  accent: string;
  ring: string;
  gradient: string;
}) {
  return (
    <div
      className={`relative glass rounded-3xl p-6 border border-border/50 ring-1 ${ring} overflow-hidden`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 pointer-events-none`}
      />
      <div className="relative flex flex-col gap-1">
        <div className="text-3xl">{emoji}</div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
        <div className={`text-5xl font-bold ${accent}`}>
          <NumberTicker value={value} />
        </div>
        <div className="text-xs text-muted-foreground">{total} Total in library</div>
      </div>
    </div>
  );
}

function PublicGrid({
  items,
  isMe,
}: {
  items: PublicMediaItem[];
  isMe: boolean;
}) {
  const [addingIds, setAddingIds] = useState<Set<string>>(new Set());

  async function addToMyList(it: PublicMediaItem, e: React.MouseEvent) {
    e.stopPropagation();
    if (addingIds.has(it.id)) return;
    setAddingIds((prev) => new Set(prev).add(it.id));
    try {
      const newItem: MediaItem = {
        id: makeId(it.category, it.tmdbId, it.title),
        tmdbId: it.tmdbId,
        category: it.category,
        title: it.title,
        year: it.year,
        poster: it.poster,
        industry: it.industry,
        genres: it.genres,
        tmdbRating: it.tmdbRating,
        status: "plan",
        favorite: false,
        rating: undefined,
        seasons: undefined,
        episodes: undefined,
        runtimeMinutes: undefined,
        notes: undefined,
        addedAt: Date.now(),
        updatedAt: Date.now(),
      };
      await putItem(newItem);
      toast.success("Added!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add");
    } finally {
      setAddingIds((prev) => {
        const next = new Set(prev);
        next.delete(it.id);
        return next;
      });
    }
  }

  if (!items.length)
    return (
      <div className="glass rounded-2xl p-10 text-center text-sm text-muted-foreground">
        Nothing here yet.
      </div>
    );
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
      {items.map((it) => (
        <PublicGridCard
          key={it.id}
          it={it}
          isMe={isMe}
          addingIds={addingIds}
          addToMyList={addToMyList}
        />
      ))}
    </div>
  );
}

function PublicGridCard({
  it,
  isMe,
  addingIds,
  addToMyList,
}: {
  it: PublicMediaItem;
  isMe: boolean;
  addingIds: Set<string>;
  addToMyList: (it: PublicMediaItem, e: React.MouseEvent) => void;
}) {
  return (
    <div className="group relative rounded-2xl overflow-hidden glass border border-border/50 text-left focus-within:ring-2 focus-within:ring-primary/60 transition flex flex-col">
      {/* Poster Area */}
      <div
        className="w-full relative z-50 cursor-pointer pointer-events-auto select-none"
        style={{ aspectRatio: "1 / 1.481" }}
      >
        <div className="bg-muted relative w-full h-full">
          {it.poster ? (
            <img
              src={it.poster}
              alt={it.title}
              loading="lazy"
              className="h-full w-full object-cover animate-fade-in"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-muted-foreground text-xs px-2 text-center bg-card">
              {it.title}
            </div>
          )}

          {/* Play Icon in the center — visible on hover with scale animation */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            <div className="rounded-full bg-primary/95 p-3.5 text-primary-foreground shadow-elegant transform scale-90 group-hover:scale-100 transition-transform duration-300 ease-out">
              <Play className="h-6 w-6 fill-current translate-x-0.5" />
            </div>
          </div>
          {it.industry && (
            <span className="absolute top-2 left-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-black/65 text-white border border-white/10 max-w-[80%] truncate pointer-events-none">
              {it.industry}
            </span>
          )}
          {it.tmdbRating ? (
            <span className="absolute top-2 right-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/90 text-black pointer-events-none">
              ★ {it.tmdbRating.toFixed(1)}
            </span>
          ) : null}
          <span className="absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-black/60 text-white capitalize border border-white/10 pointer-events-none">
            {it.status}
          </span>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition pointer-events-none" />

          {/* Add to My List button */}
          {!isMe && (
            <motion.button
              type="button"
              onClick={(e) => addToMyList(it, e)}
              disabled={addingIds.has(it.id)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 1.22 }}
              transition={{ type: "spring", stiffness: 500, damping: 12 }}
              className="absolute bottom-2 right-2 z-10 flex items-center gap-1 px-2 py-1 rounded-full bg-primary/90 text-primary-foreground text-[10px] font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-primary disabled:opacity-60 cursor-pointer"
              title="Add to My List"
            >
              {addingIds.has(it.id) ? <Loader2 className="h-3 w-3 animate-spin" /> : <>➕ Add</>}
            </motion.button>
          )}
        </div>
      </div>

      <div className="p-2.5 flex flex-col gap-0.5">
        <div className="text-xs font-semibold truncate" title={it.title}>
          {it.title}
        </div>
        <div className="text-[10px] text-muted-foreground">{it.year ?? "—"}</div>
      </div>
    </div>
  );
}
