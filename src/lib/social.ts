// Social helpers: profile fetch/save, follows, activity feed, likes, comments.
import { supabase } from "@/integrations/supabase/client";

export interface ProfileRow {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  top_favorites: TopFavorite[];
}

export interface TopFavorite {
  tmdbId: number;
  title: string;
  poster?: string;
  category: "movie" | "series" | "anime";
  year?: number;
}

export type ActivityKind = "added" | "status_change" | "rated" | "favorited";

export interface ActivityRow {
  id: string;
  user_id: string;
  kind: ActivityKind;
  media_id: string | null;
  media_title: string | null;
  media_poster: string | null;
  media_category: string | null;
  payload: Record<string, unknown>;
  created_at: string;
  profile?: ProfileRow;
  like_count?: number;
  liked_by_me?: boolean;
  comment_count?: number;
}

export async function getProfile(userId: string): Promise<ProfileRow | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id,username,display_name,avatar_url,bio,top_favorites")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { ...data, top_favorites: (data.top_favorites as TopFavorite[] | null) ?? [] };
}

export async function updateProfile(patch: Partial<Omit<ProfileRow, "id">>) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const { error } = await supabase
    .from("profiles")
    .update(patch as any)
    .eq("id", uid);
  if (error) throw error;
}

export async function uploadAvatar(file: File): Promise<string> {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${uid}/avatar-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from("avatars").upload(path, file, {
    upsert: true,
    contentType: file.type || "image/jpeg",
  });
  if (error) throw error;
  // Private bucket → signed URL (long-lived).
  const { data: signed, error: sErr } = await supabase.storage
    .from("avatars")
    .createSignedUrl(path, 60 * 60 * 24 * 365);
  if (sErr) throw sErr;
  return signed.signedUrl;
}

export async function searchUsers(q: string): Promise<ProfileRow[]> {
  if (!q.trim()) return [];
  const { data, error } = await supabase
    .from("profiles")
    .select("id,username,display_name,avatar_url,bio,top_favorites")
    .ilike("username", `%${q.trim()}%`)
    .limit(20);
  if (error) throw error;
  return (data ?? []).map((r) => ({
    ...r,
    top_favorites: (r.top_favorites as TopFavorite[] | null) ?? [],
  }));
}

export async function follow(targetId: string) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  if (uid === targetId) throw new Error("Can't follow yourself");
  const { error } = await supabase
    .from("follows")
    .insert({ follower_id: uid, following_id: targetId });
  if (error && !/duplicate/i.test(error.message)) throw error;
}

export async function unfollow(targetId: string) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const { error } = await supabase
    .from("follows")
    .delete()
    .eq("follower_id", uid)
    .eq("following_id", targetId);
  if (error) throw error;
}

export async function listFollowing(userId: string): Promise<ProfileRow[]> {
  const { data, error } = await supabase
    .from("follows")
    .select(
      "following_id, profiles!follows_following_id_fkey(id,username,display_name,avatar_url,bio,top_favorites)",
    )
    .eq("follower_id", userId);
  // The FK alias above may not match; fallback by manual join.
  if (error) {
    const { data: rows } = await supabase
      .from("follows")
      .select("following_id")
      .eq("follower_id", userId);
    const ids = (rows ?? []).map((r) => r.following_id);
    if (!ids.length) return [];
    const { data: ps } = await supabase
      .from("profiles")
      .select("id,username,display_name,avatar_url,bio,top_favorites")
      .in("id", ids);
    return (ps ?? []).map((r) => ({
      ...r,
      top_favorites: (r.top_favorites as TopFavorite[] | null) ?? [],
    }));
  }
  return (data ?? [])
    .map((r: any) => r.profiles)
    .filter(Boolean)
    .map((p: any) => ({ ...p, top_favorites: (p.top_favorites as TopFavorite[] | null) ?? [] }));
}

export async function listFollowers(userId: string): Promise<ProfileRow[]> {
  const { data: rows, error } = await supabase
    .from("follows")
    .select("follower_id")
    .eq("following_id", userId);
  if (error) throw error;
  const ids = (rows ?? []).map((r) => r.follower_id);
  if (!ids.length) return [];
  const { data: ps } = await supabase
    .from("profiles")
    .select("id,username,display_name,avatar_url,bio,top_favorites")
    .in("id", ids);
  return (ps ?? []).map((r) => ({
    ...r,
    top_favorites: (r.top_favorites as TopFavorite[] | null) ?? [],
  }));
}

export async function isFollowing(targetId: string): Promise<boolean> {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) return false;
  const { count } = await supabase
    .from("follows")
    .select("follower_id", { count: "exact", head: true })
    .eq("follower_id", uid)
    .eq("following_id", targetId);
  return (count ?? 0) > 0;
}

export async function logActivity(input: {
  kind: ActivityKind;
  media_id?: string;
  media_title?: string;
  media_poster?: string;
  media_category?: string;
  payload?: Record<string, unknown>;
}) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) return;
  await supabase.from("activity_feed").insert({
    user_id: uid,
    kind: input.kind,
    media_id: input.media_id ?? null,
    media_title: input.media_title ?? null,
    media_poster: input.media_poster ?? null,
    media_category: input.media_category ?? null,
    payload: (input.payload ?? {}) as any,
  });
}

export async function loadFeed(limit = 50): Promise<ActivityRow[]> {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) return [];
  const { data, error } = await supabase
    .from("activity_feed")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  const rows = (data ?? []) as ActivityRow[];
  if (!rows.length) return rows;
  const userIds = Array.from(new Set(rows.map((r) => r.user_id)));
  const ids = rows.map((r) => r.id);
  const [{ data: profs }, { data: likes }, { data: myLikes }, { data: comments }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id,username,display_name,avatar_url,bio,top_favorites")
        .in("id", userIds),
      supabase.from("activity_likes").select("activity_id").in("activity_id", ids),
      supabase
        .from("activity_likes")
        .select("activity_id")
        .in("activity_id", ids)
        .eq("user_id", uid),
      supabase.from("activity_comments").select("activity_id").in("activity_id", ids),
    ]);
  const pMap = new Map(
    (profs ?? []).map((p: any) => [
      p.id,
      { ...p, top_favorites: (p.top_favorites as TopFavorite[] | null) ?? [] },
    ]),
  );
  const likeCount = new Map<string, number>();
  for (const l of likes ?? [])
    likeCount.set(l.activity_id as string, (likeCount.get(l.activity_id as string) ?? 0) + 1);
  const mySet = new Set((myLikes ?? []).map((l: any) => l.activity_id));
  const commentCount = new Map<string, number>();
  for (const c of comments ?? [])
    commentCount.set(c.activity_id as string, (commentCount.get(c.activity_id as string) ?? 0) + 1);
  return rows.map((r) => ({
    ...r,
    profile: pMap.get(r.user_id) as ProfileRow | undefined,
    like_count: likeCount.get(r.id) ?? 0,
    liked_by_me: mySet.has(r.id),
    comment_count: commentCount.get(r.id) ?? 0,
  }));
}

export async function toggleLike(activityId: string, liked: boolean) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  if (liked) {
    await supabase.from("activity_likes").delete().eq("activity_id", activityId).eq("user_id", uid);
  } else {
    await supabase.from("activity_likes").insert({ activity_id: activityId, user_id: uid });
  }
}

export interface CommentRow {
  id: string;
  activity_id: string;
  user_id: string;
  body: string;
  created_at: string;
  profile?: ProfileRow;
}

export async function loadComments(activityId: string): Promise<CommentRow[]> {
  const { data, error } = await supabase
    .from("activity_comments")
    .select("*")
    .eq("activity_id", activityId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  const rows = (data ?? []) as CommentRow[];
  if (!rows.length) return rows;
  const ids = Array.from(new Set(rows.map((r) => r.user_id)));
  const { data: profs } = await supabase
    .from("profiles")
    .select("id,username,display_name,avatar_url,bio,top_favorites")
    .in("id", ids);
  const pMap = new Map(
    (profs ?? []).map((p: any) => [
      p.id,
      { ...p, top_favorites: (p.top_favorites as TopFavorite[] | null) ?? [] },
    ]),
  );
  return rows.map((r) => ({ ...r, profile: pMap.get(r.user_id) as ProfileRow | undefined }));
}

export async function addComment(activityId: string, body: string) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const trimmed = body.trim();
  if (!trimmed) throw new Error("Comment can't be empty");
  if (trimmed.length > 1000) throw new Error("Comment too long");
  const { error } = await supabase
    .from("activity_comments")
    .insert({ activity_id: activityId, user_id: uid, body: trimmed });
  if (error) throw error;
}

export async function deleteComment(commentId: string) {
  const { error } = await supabase.from("activity_comments").delete().eq("id", commentId);
  if (error) throw error;
}

export function subscribeFeed(onChange: () => void) {
  const ch = supabase
    .channel("social-feed")
    .on("postgres_changes", { event: "*", schema: "public", table: "activity_feed" }, () =>
      onChange(),
    )
    .on("postgres_changes", { event: "*", schema: "public", table: "activity_likes" }, () =>
      onChange(),
    )
    .on("postgres_changes", { event: "*", schema: "public", table: "activity_comments" }, () =>
      onChange(),
    )
    .subscribe();
  return () => {
    supabase.removeChannel(ch);
  };
}
