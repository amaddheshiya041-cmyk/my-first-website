import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Upload, X, Search, UserPlus, UserMinus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import {
  getProfile,
  updateProfile,
  uploadAvatar,
  searchUsers,
  follow,
  unfollow,
  isFollowing,
  listFollowing,
  listFollowers,
  type ProfileRow,
  type TopFavorite,
} from "@/lib/social";
import { tmdbSearch, type TMDBSearchItem } from "@/lib/tmdb.functions";
import { ChangePasswordModal } from "@/components/change-password-modal";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — CineTrack Pro" }] }),
  component: ProfilePage,
  errorComponent: ({ error }) => (
    <div className="p-8 text-center">Profile error: {error.message}</div>
  ),
  notFoundComponent: () => <div className="p-8">Not found.</div>,
});

function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [bio, setBio] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [favorites, setFavorites] = useState<TopFavorite[]>([]);
  const [busy, setBusy] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [following, setFollowingList] = useState<ProfileRow[]>([]);
  const [followers, setFollowers] = useState<ProfileRow[]>([]);
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState<ProfileRow[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!user) return;
    getProfile(user.id).then((p) => {
      setProfile(p);
      setBio(p?.bio ?? "");
      setDisplayName(p?.display_name ?? "");
      setFavorites(p?.top_favorites ?? []);
    });
    listFollowing(user.id).then(setFollowingList);
    listFollowers(user.id).then(setFollowers);
  }, [user]);

  async function save() {
    setBusy(true);
    try {
      await updateProfile({
        bio: bio.trim() || null,
        display_name: displayName.trim() || null,
        top_favorites: favorites as any,
      });
      toast.success("Profile saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function onAvatar(file: File) {
    setUploadingAvatar(true);
    try {
      const url = await uploadAvatar(file);
      await updateProfile({ avatar_url: url });
      setProfile((p) => (p ? { ...p, avatar_url: url } : p));
      toast.success("Avatar updated");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function doSearch() {
    setSearching(true);
    try {
      const res = await searchUsers(searchQ);
      setSearchResults(res.filter((p) => p.id !== user?.id));
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="glass rounded-3xl p-6 border border-border/50 flex items-start gap-5 flex-wrap">
        <div className="relative">
          <Avatar className="h-24 w-24 ring-2 ring-primary/40">
            <AvatarImage src={profile?.avatar_url ?? undefined} />
            <AvatarFallback className="text-2xl">
              {(profile?.username ?? "U").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <label className="absolute -bottom-1 -right-1 rounded-full bg-primary text-primary-foreground p-1.5 cursor-pointer hover:scale-110 transition">
            {uploadingAvatar ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onAvatar(f);
              }}
            />
          </label>
        </div>
        <div className="flex-1 min-w-[240px] space-y-3">
          <div>
            <div className="text-2xl font-bold">@{profile?.username ?? "…"}</div>
            <div className="text-xs text-muted-foreground">
              {followers.length} followers · {following.length} following
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dn">Display name</Label>
            <Input
              id="dn"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell people about your taste…"
              maxLength={280}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={save} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />} Save profile
            </Button>
            <ChangePasswordModal />
          </div>
        </div>
      </div>

      <Tabs defaultValue="favorites">
        <TabsList>
          <TabsTrigger value="favorites">All-Time Top 4</TabsTrigger>
          <TabsTrigger value="discover">Find Friends</TabsTrigger>
          <TabsTrigger value="friends">My Friends</TabsTrigger>
        </TabsList>

        <TabsContent value="favorites" className="mt-4">
          <FavoritesEditor
            favorites={favorites}
            setFavorites={setFavorites}
            onSave={save}
            busy={busy}
          />
        </TabsContent>

        <TabsContent value="discover" className="mt-4 space-y-4">
          <div className="flex gap-2">
            <Input
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && doSearch()}
              placeholder="Search username…"
            />
            <Button onClick={doSearch} disabled={searching}>
              {searching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {searchResults.map((p) => (
              <UserCard
                key={p.id}
                profile={p}
                onChanged={() => {
                  if (user) {
                    listFollowing(user.id).then(setFollowingList);
                    listFollowers(user.id).then(setFollowers);
                  }
                }}
              />
            ))}
            {!searching && !searchResults.length && searchQ && (
              <div className="text-sm text-muted-foreground col-span-full">
                No users matched "{searchQ}".
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="friends" className="mt-4 space-y-6">
          <section>
            <h3 className="text-sm font-semibold mb-3">Following ({following.length})</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {following.map((p) => (
                <UserCard
                  key={p.id}
                  profile={p}
                  onChanged={() => user && listFollowing(user.id).then(setFollowingList)}
                />
              ))}
              {!following.length && (
                <div className="text-sm text-muted-foreground">
                  You're not following anyone yet.
                </div>
              )}
            </div>
          </section>
          <section>
            <h3 className="text-sm font-semibold mb-3">Followers ({followers.length})</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {followers.map((p) => (
                <UserCard
                  key={p.id}
                  profile={p}
                  onChanged={() => user && listFollowing(user.id).then(setFollowingList)}
                />
              ))}
              {!followers.length && (
                <div className="text-sm text-muted-foreground">No followers yet.</div>
              )}
            </div>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function UserCard({ profile, onChanged }: { profile: ProfileRow; onChanged: () => void }) {
  const [follows, setFollows] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    isFollowing(profile.id).then(setFollows);
  }, [profile.id]);
  async function toggle() {
    setBusy(true);
    try {
      if (follows) {
        await unfollow(profile.id);
        setFollows(false);
      } else {
        await follow(profile.id);
        setFollows(true);
      }
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="glass rounded-2xl p-3 border border-border/50 flex items-center gap-3">
      <Link
        to="/u/$username"
        params={{ username: profile.username ?? "" }}
        className="flex items-center gap-3 flex-1 min-w-0 group"
      >
        <Avatar className="group-hover:ring-2 group-hover:ring-primary/40 transition">
          <AvatarImage src={profile.avatar_url ?? undefined} />
          <AvatarFallback>{(profile.username ?? "U").slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate group-hover:underline">
            {profile.display_name || profile.username}
          </div>
          <div className="text-xs text-muted-foreground truncate">@{profile.username}</div>
        </div>
      </Link>
      <Button
        size="sm"
        variant={follows ? "secondary" : "default"}
        onClick={toggle}
        disabled={busy || follows === null}
      >
        {busy ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : follows ? (
          <>
            <UserMinus className="h-3.5 w-3.5 mr-1" />
            Unfollow
          </>
        ) : (
          <>
            <UserPlus className="h-3.5 w-3.5 mr-1" />
            Follow
          </>
        )}
      </Button>
    </div>
  );
}

function FavoritesEditor({
  favorites,
  setFavorites,
  onSave,
  busy,
}: {
  favorites: TopFavorite[];
  setFavorites: (f: TopFavorite[]) => void;
  onSave: () => void;
  busy: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => {
          const f = favorites[i];
          return (
            <div key={i} className="relative">
              {f ? (
                <div className="group relative rounded-xl overflow-hidden glass border border-border/50 aspect-[2/3]">
                  {f.poster ? (
                    <img src={f.poster} alt={f.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center">
                      <Star className="h-8 w-8 opacity-40" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="text-xs font-semibold text-white truncate">{f.title}</div>
                    <div className="text-[10px] text-white/70">{f.year}</div>
                  </div>
                  <button
                    onClick={() => setFavorites(favorites.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 rounded-full bg-black/60 p-1 hover:bg-rose-600"
                  >
                    <X className="h-3 w-3 text-white" />
                  </button>
                </div>
              ) : (
                <PickFavorite onPick={(item) => setFavorites([...favorites, item].slice(0, 4))} />
              )}
            </div>
          );
        })}
      </div>
      <Button onClick={onSave} disabled={busy}>
        {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Save Top 4
      </Button>
    </div>
  );
}

function PickFavorite({ onPick }: { onPick: (f: TopFavorite) => void }) {
  const search = useServerFn(tmdbSearch);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"movie" | "series" | "anime">("movie");
  const [results, setResults] = useState<TMDBSearchItem[]>([]);
  const [busy, setBusy] = useState(false);
  async function go() {
    if (!q.trim()) return;
    setBusy(true);
    try {
      setResults(await search({ data: { query: q, category: cat } }));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Search failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="aspect-[2/3] w-full rounded-xl border-2 border-dashed border-border/60 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/60 hover:text-primary transition">
          <Star className="h-8 w-8 mb-2" />
          <span className="text-xs">Add favorite</span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Pick from TMDB</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value as any)}
            className="rounded-md border border-border bg-background px-2 text-sm"
          >
            <option value="movie">Movie</option>
            <option value="series">Series</option>
            <option value="anime">Anime</option>
          </select>
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && go()}
            placeholder="Title…"
          />
          <Button onClick={go} disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto">
          {results.map((r) => (
            <button
              key={r.tmdbId}
              onClick={() => {
                onPick({
                  tmdbId: r.tmdbId,
                  title: r.title,
                  poster: r.poster,
                  year: r.year,
                  category: cat,
                });
                setOpen(false);
              }}
              className="text-left group"
            >
              <div className="aspect-[2/3] rounded-lg overflow-hidden bg-muted">
                {r.poster ? (
                  <img
                    src={r.poster}
                    alt={r.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                    <Star className="h-6 w-6" />
                  </div>
                )}
              </div>
              <div className="text-xs mt-1 truncate">{r.title}</div>
              <div className="text-[10px] text-muted-foreground">{r.year}</div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
