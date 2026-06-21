import { s as supabase } from "./client-C4x1U8zH.mjs";
async function getProfile(userId) {
  const { data, error } = await supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").eq("id", userId).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { ...data, top_favorites: data.top_favorites ?? [] };
}
async function updateProfile(patch) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const { error } = await supabase.from("profiles").update(patch).eq("id", uid);
  if (error) throw error;
}
async function uploadAvatar(file) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${uid}/avatar-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from("avatars").upload(path, file, {
    upsert: true,
    contentType: file.type || "image/jpeg"
  });
  if (error) throw error;
  const { data: signed, error: sErr } = await supabase.storage.from("avatars").createSignedUrl(path, 60 * 60 * 24 * 365);
  if (sErr) throw sErr;
  return signed.signedUrl;
}
async function searchUsers(q) {
  if (!q.trim()) return [];
  const { data, error } = await supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").ilike("username", `%${q.trim()}%`).limit(20);
  if (error) throw error;
  return (data ?? []).map((r) => ({
    ...r,
    top_favorites: r.top_favorites ?? []
  }));
}
async function follow(targetId) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  if (uid === targetId) throw new Error("Can't follow yourself");
  const { error } = await supabase.from("follows").insert({ follower_id: uid, following_id: targetId });
  if (error && !/duplicate/i.test(error.message)) throw error;
}
async function unfollow(targetId) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const { error } = await supabase.from("follows").delete().eq("follower_id", uid).eq("following_id", targetId);
  if (error) throw error;
}
async function listFollowing(userId) {
  const { data, error } = await supabase.from("follows").select(
    "following_id, profiles!follows_following_id_fkey(id,username,display_name,avatar_url,bio,top_favorites)"
  ).eq("follower_id", userId);
  if (error) {
    const { data: rows } = await supabase.from("follows").select("following_id").eq("follower_id", userId);
    const ids = (rows ?? []).map((r) => r.following_id);
    if (!ids.length) return [];
    const { data: ps } = await supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").in("id", ids);
    return (ps ?? []).map((r) => ({
      ...r,
      top_favorites: r.top_favorites ?? []
    }));
  }
  return (data ?? []).map((r) => r.profiles).filter(Boolean).map((p) => ({ ...p, top_favorites: p.top_favorites ?? [] }));
}
async function listFollowers(userId) {
  const { data: rows, error } = await supabase.from("follows").select("follower_id").eq("following_id", userId);
  if (error) throw error;
  const ids = (rows ?? []).map((r) => r.follower_id);
  if (!ids.length) return [];
  const { data: ps } = await supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").in("id", ids);
  return (ps ?? []).map((r) => ({
    ...r,
    top_favorites: r.top_favorites ?? []
  }));
}
async function isFollowing(targetId) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) return false;
  const { count } = await supabase.from("follows").select("follower_id", { count: "exact", head: true }).eq("follower_id", uid).eq("following_id", targetId);
  return (count ?? 0) > 0;
}
async function loadFeed(limit = 50) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) return [];
  const { data, error } = await supabase.from("activity_feed").select("*").order("created_at", { ascending: false }).limit(limit);
  if (error) throw error;
  const rows = data ?? [];
  if (!rows.length) return rows;
  const userIds = Array.from(new Set(rows.map((r) => r.user_id)));
  const ids = rows.map((r) => r.id);
  const [{ data: profs }, { data: likes }, { data: myLikes }, { data: comments }] = await Promise.all([
    supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").in("id", userIds),
    supabase.from("activity_likes").select("activity_id").in("activity_id", ids),
    supabase.from("activity_likes").select("activity_id").in("activity_id", ids).eq("user_id", uid),
    supabase.from("activity_comments").select("activity_id").in("activity_id", ids)
  ]);
  const pMap = new Map(
    (profs ?? []).map((p) => [
      p.id,
      { ...p, top_favorites: p.top_favorites ?? [] }
    ])
  );
  const likeCount = /* @__PURE__ */ new Map();
  for (const l of likes ?? [])
    likeCount.set(l.activity_id, (likeCount.get(l.activity_id) ?? 0) + 1);
  const mySet = new Set((myLikes ?? []).map((l) => l.activity_id));
  const commentCount = /* @__PURE__ */ new Map();
  for (const c of comments ?? [])
    commentCount.set(c.activity_id, (commentCount.get(c.activity_id) ?? 0) + 1);
  return rows.map((r) => ({
    ...r,
    profile: pMap.get(r.user_id),
    like_count: likeCount.get(r.id) ?? 0,
    liked_by_me: mySet.has(r.id),
    comment_count: commentCount.get(r.id) ?? 0
  }));
}
async function toggleLike(activityId, liked) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  if (liked) {
    await supabase.from("activity_likes").delete().eq("activity_id", activityId).eq("user_id", uid);
  } else {
    await supabase.from("activity_likes").insert({ activity_id: activityId, user_id: uid });
  }
}
async function loadComments(activityId) {
  const { data, error } = await supabase.from("activity_comments").select("*").eq("activity_id", activityId).order("created_at", { ascending: true });
  if (error) throw error;
  const rows = data ?? [];
  if (!rows.length) return rows;
  const ids = Array.from(new Set(rows.map((r) => r.user_id)));
  const { data: profs } = await supabase.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").in("id", ids);
  const pMap = new Map(
    (profs ?? []).map((p) => [
      p.id,
      { ...p, top_favorites: p.top_favorites ?? [] }
    ])
  );
  return rows.map((r) => ({ ...r, profile: pMap.get(r.user_id) }));
}
async function addComment(activityId, body) {
  const { data: sess } = await supabase.auth.getSession();
  const uid = sess.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  const trimmed = body.trim();
  if (!trimmed) throw new Error("Comment can't be empty");
  if (trimmed.length > 1e3) throw new Error("Comment too long");
  const { error } = await supabase.from("activity_comments").insert({ activity_id: activityId, user_id: uid, body: trimmed });
  if (error) throw error;
}
function subscribeFeed(onChange) {
  const ch = supabase.channel("social-feed").on(
    "postgres_changes",
    { event: "*", schema: "public", table: "activity_feed" },
    () => onChange()
  ).on(
    "postgres_changes",
    { event: "*", schema: "public", table: "activity_likes" },
    () => onChange()
  ).on(
    "postgres_changes",
    { event: "*", schema: "public", table: "activity_comments" },
    () => onChange()
  ).subscribe();
  return () => {
    supabase.removeChannel(ch);
  };
}
export {
  listFollowers as a,
  uploadAvatar as b,
  unfollow as c,
  subscribeFeed as d,
  loadFeed as e,
  follow as f,
  getProfile as g,
  loadComments as h,
  isFollowing as i,
  addComment as j,
  listFollowing as l,
  searchUsers as s,
  toggleLike as t,
  updateProfile as u
};
