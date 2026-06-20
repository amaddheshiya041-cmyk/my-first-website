"use client";

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Heart,
  MessageCircle,
  Loader2,
  Send,
  Film,
  Tv,
  Sparkles,
  Star,
  PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { DetailsModal, type DetailsTarget } from "@/components/details-modal";
import { PageTransition } from "@/components/page-transition";
import type { Category } from "@/lib/db";
import {
  loadFeed,
  toggleLike,
  loadComments,
  addComment,
  subscribeFeed,
  type ActivityRow,
  type CommentRow,
} from "@/lib/social";

export const Route = createFileRoute("/feed")({
  head: () => ({ meta: [{ title: "Dosto ka Adda — CineTrack Pro" }] }),
  component: FeedPage,
  errorComponent: ({ error }) => <div className="p-8 text-center">Feed error: {error.message}</div>,
  notFoundComponent: () => <div className="p-8">Not found.</div>,
});

const CAT_ICON: Record<string, any> = { movie: Film, series: Tv, anime: Sparkles };

const LINKS_KEY = "ct_bhai_ye_dekh_links";

interface VideoLink {
  id: string;
  url: string;
  addedAt: number;
}

function parseYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split("/")[0];
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
  } catch {
    /* ignore */
  }
  return null;
}

function parseInstagramId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("instagram.com")) {
      const m = u.pathname.match(/\/(reel|p)\/([^/]+)/);
      return m ? m[2] : null;
    }
  } catch {
    /* ignore */
  }
  return null;
}

function loadLinks(): VideoLink[] {
  try {
    return JSON.parse(localStorage.getItem(LINKS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLinks(links: VideoLink[]) {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

function FeedPage() {
  const [rows, setRows] = useState<ActivityRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState<DetailsTarget | null>(null);

  // Bhai Ye Dekh state
  const [videoLinks, setVideoLinks] = useState<VideoLink[]>(loadLinks);
  const [linkDraft, setLinkDraft] = useState("");

  function addVideoLink() {
    const url = linkDraft.trim();
    if (!url) return;
    try {
      new URL(url);
    } catch {
      toast.error("Please enter a valid URL");
      return;
    }
    const isYT = url.includes("youtube.com") || url.includes("youtu.be");
    const isIG = url.includes("instagram.com");
    if (!isYT && !isIG) {
      toast.error("Only YouTube and Instagram links are supported");
      return;
    }
    const link: VideoLink = { id: `vl_${Date.now()}`, url, addedAt: Date.now() };
    const updated = [link, ...videoLinks];
    setVideoLinks(updated);
    saveLinks(updated);
    setLinkDraft("");
    toast.success("Link added! 🎬");
  }

  function removeVideoLink(id: string) {
    const updated = videoLinks.filter((l) => l.id !== id);
    setVideoLinks(updated);
    saveLinks(updated);
    toast.success("Link removed");
  }

  async function refresh() {
    try {
      setRows(await loadFeed());
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Feed failed");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    refresh();
    const unsub = subscribeFeed(refresh);
    return unsub;
  }, []);

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dosto ka Adda</h1>
          <p className="text-sm text-muted-foreground">
            Live activity from the friends you follow.
          </p>
        </div>

        {/* ── Bhai Ye Dekh Section ───────────────────────────── */}
        <section className="glass rounded-2xl border border-border/50 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🔥</span>
            <h2 className="text-base font-semibold">Bhai Ye Dekh</h2>
          </div>
          <div className="flex gap-2">
            <Input
              value={linkDraft}
              onChange={(e) => setLinkDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addVideoLink()}
              placeholder="Paste YouTube / Instagram link…"
              className="flex-1"
            />
            <Button size="sm" onClick={addVideoLink} disabled={!linkDraft.trim()}>
              <Send className="h-4 w-4 mr-1" /> Share
            </Button>
          </div>
          {videoLinks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {videoLinks.map((link) => (
                <VideoLinkCard key={link.id} link={link} onRemove={removeVideoLink} />
              ))}
            </div>
          )}
        </section>

        {/* ── Activity Feed ──────────────────────────────────── */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : !rows.length ? (
          <div className="glass rounded-2xl p-8 text-center border border-border/40">
            <div className="text-lg font-semibold">It's quiet here…</div>
            <p className="text-sm text-muted-foreground mt-1">
              Follow some friends from your Profile tab to see their activity.
            </p>
          </div>
        ) : (
          rows.map((r) => (
            <ActivityCard key={r.id} row={r} onChanged={refresh} onOpen={setDetails} />
          ))
        )}
        <DetailsModal item={details} onClose={() => setDetails(null)} />
      </div>
    </PageTransition>
  );
}

function VideoLinkCard({ link, onRemove }: { link: VideoLink; onRemove: (id: string) => void }) {
  const ytId = parseYouTubeId(link.url);
  const igId = parseInstagramId(link.url);

  return (
    <div className="group relative glass rounded-xl border border-border/50 overflow-hidden">
      {ytId ? (
        <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={`https://www.youtube.com/embed/${ytId}`}
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      ) : igId ? (
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 hover:bg-accent/30 transition"
        >
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shrink-0">
            <PlayCircle className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold">Instagram Reel</div>
            <div className="text-xs text-muted-foreground truncate">{link.url}</div>
          </div>
        </a>
      ) : (
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 hover:bg-accent/30 transition"
        >
          <PlayCircle className="h-6 w-6 text-muted-foreground shrink-0" />
          <div className="text-xs text-muted-foreground truncate flex-1">{link.url}</div>
        </a>
      )}
      <button
        type="button"
        onClick={() => onRemove(link.id)}
        className="absolute top-2 right-2 z-10 h-6 w-6 rounded-full bg-black/60 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer hover:bg-destructive"
        title="Remove"
      >
        ✕
      </button>
    </div>
  );
}

function verbLine(r: ActivityRow) {
  switch (r.kind) {
    case "added":
      return "added";
    case "status_change":
      return `moved to ${(r.payload as any)?.to ?? ""}`;
    case "rated":
      return `rated ★ ${(r.payload as any)?.rating ?? ""}`;
    case "favorited":
      return "favorited";
    default:
      return "updated";
  }
}

function ActivityCard({
  row,
  onChanged,
  onOpen,
}: {
  row: ActivityRow;
  onChanged: () => void;
  onOpen: (t: DetailsTarget) => void;
}) {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [draft, setDraft] = useState("");
  const [posting, setPosting] = useState(false);
  const [liking, setLiking] = useState(false);
  const Icon = CAT_ICON[row.media_category ?? ""] ?? Star;

  async function onLike() {
    setLiking(true);
    try {
      await toggleLike(row.id, !!row.liked_by_me);
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Like failed");
    } finally {
      setLiking(false);
    }
  }

  async function openComments() {
    setShowComments((v) => !v);
    if (!showComments) setComments(await loadComments(row.id));
  }

  async function postComment() {
    if (!draft.trim()) return;
    setPosting(true);
    try {
      await addComment(row.id, draft);
      setDraft("");
      setComments(await loadComments(row.id));
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Comment failed");
    } finally {
      setPosting(false);
    }
  }

  return (
    <article className="glass rounded-2xl border border-border/50 overflow-hidden">
      <header className="p-4 flex items-center gap-3">
        <Link
          to="/u/$username"
          params={{ username: row.profile?.username ?? "" }}
          className="shrink-0"
        >
          <Avatar className="hover:ring-2 hover:ring-primary/40 transition">
            <AvatarImage src={row.profile?.avatar_url ?? undefined} />
            <AvatarFallback>
              {(row.profile?.username ?? "U").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="text-sm">
            <Link
              to="/u/$username"
              params={{ username: row.profile?.username ?? "" }}
              className="font-semibold hover:underline"
            >
              {row.profile?.display_name || row.profile?.username || "User"}
            </Link>{" "}
            <span className="text-muted-foreground">{verbLine(row)}</span>
          </div>
          <div className="text-[11px] text-muted-foreground">
            {new Date(row.created_at).toLocaleString()}
          </div>
        </div>
      </header>
      {row.media_title &&
        (() => {
          const parts = (row.media_id ?? "").split(":");
          const tmdbId = parts.length === 2 ? Number(parts[1]) : NaN;
          const cat = (parts[0] as Category) || "movie";
          const canOpen = Number.isFinite(tmdbId) && tmdbId > 0;
          return (
            <button
              type="button"
              onClick={() => {
                const movie = {
                  id: row.media_id,
                  tmdbId,
                  category: cat,
                  title: row.media_title,
                  poster: row.media_poster,
                };
                console.log("Clicked Movie Data:", movie);
                if (canOpen) {
                  onOpen({
                    tmdbId,
                    category: cat,
                    title: row.media_title!,
                    poster: row.media_poster ?? undefined,
                  });
                }
              }}
              disabled={!canOpen}
              className="w-full text-left px-4 pb-3 flex gap-3 group/media hover:bg-accent/30 transition disabled:cursor-default"
            >
              <div className="relative h-28 w-20 shrink-0">
                {row.media_poster ? (
                  <img
                    src={row.media_poster}
                    alt={row.media_title}
                    className="h-full w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-full w-full rounded-lg bg-muted flex items-center justify-center">
                    <Icon className="h-6 w-6 opacity-40" />
                  </div>
                )}
                {canOpen && (
                  <div className="absolute inset-0 rounded-lg bg-black/0 group-hover/media:bg-black/40 transition flex items-center justify-center pointer-events-none">
                    <PlayCircle className="h-7 w-7 text-white opacity-0 group-hover/media:opacity-90 transition pointer-events-none" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="font-semibold flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  {row.media_title}
                </div>
                <div className="text-xs text-muted-foreground capitalize">{row.media_category}</div>
              </div>
            </button>
          );
        })()}

      <div className="px-2 pb-2 flex items-center gap-1 border-t border-border/40">
        <Button size="sm" variant="ghost" onClick={onLike} disabled={liking} className="gap-1.5">
          <Heart className={`h-4 w-4 ${row.liked_by_me ? "fill-rose-500 text-rose-500" : ""}`} />
          {row.like_count ?? 0}
        </Button>
        <Button size="sm" variant="ghost" onClick={openComments} className="gap-1.5">
          <MessageCircle className="h-4 w-4" />
          {row.comment_count ?? 0}
        </Button>
      </div>
      {showComments && (
        <div className="px-4 pb-4 space-y-3 border-t border-border/40 pt-3">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <Avatar className="h-7 w-7">
                <AvatarImage src={c.profile?.avatar_url ?? undefined} />
                <AvatarFallback className="text-[10px]">
                  {(c.profile?.username ?? "U").slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 text-sm">
                <span className="font-semibold">
                  {c.profile?.display_name || c.profile?.username}
                </span>{" "}
                <span>{c.body}</span>
                <div className="text-[10px] text-muted-foreground">
                  {new Date(c.created_at).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
          <div className="flex gap-2">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !posting && postComment()}
              placeholder="Write a comment…"
              maxLength={1000}
            />
            <Button size="sm" onClick={postComment} disabled={posting || !draft.trim()}>
              {posting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
