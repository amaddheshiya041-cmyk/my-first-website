// Cloud-backed media store. Keeps the original IndexedDB API surface
// (listItems / putItem / deleteItem / exists / makeId / exportAll /
// importAll) so existing components don't need to change.
//
// Backed by Supabase `public.media_items`. RLS scopes all reads/writes
// to the signed-in user. Realtime keeps multiple devices in sync.
import { supabase } from "@/integrations/supabase/client";

export type Category = "movie" | "series" | "anime";
export type Status = "watched" | "watching" | "plan" | "dropped";

export interface MediaItem {
  id: string;
  tmdbId?: number;
  category: Category;
  title: string;
  year?: number;
  poster?: string;
  industry?: string;
  genres: string[];
  rating?: number;
  tmdbRating?: number;
  status: Status;
  favorite: boolean;
  seasons?: number;
  episodes?: number;
  runtimeMinutes?: number;
  notes?: string;
  addedAt: number;
  updatedAt: number;
  trailerKey?: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */

function rowToItem(r: any): MediaItem {
  return {
    id: r.id,
    tmdbId: r.tmdb_id ?? undefined,
    category: r.category as Category,
    title: r.title,
    year: r.year ?? undefined,
    poster: r.poster ?? undefined,
    industry: r.industry ?? undefined,
    genres: Array.isArray(r.genres) ? r.genres : [],
    rating: r.rating ?? undefined,
    tmdbRating: r.tmdb_rating ?? undefined,
    status: (r.status ?? "plan") as Status,
    favorite: Boolean(r.favorite),
    seasons: r.seasons ?? undefined,
    episodes: r.episodes ?? undefined,
    runtimeMinutes: r.runtime_minutes ?? undefined,
    notes: r.notes ?? undefined,
    addedAt: Number(r.added_at ?? Date.now()),
    updatedAt: Number(r.updated_at ?? Date.now()),
  };
}

function itemToRow(item: MediaItem, userId: string) {
  return {
    user_id: userId,
    id: item.id,
    tmdb_id: item.tmdbId ?? null,
    category: item.category,
    title: item.title,
    year: item.year ?? null,
    poster: item.poster ?? null,
    industry: item.industry ?? null,
    genres: item.genres ?? [],
    rating: item.rating ?? null,
    tmdb_rating: item.tmdbRating ?? null,
    status: item.status,
    favorite: item.favorite,
    seasons: item.seasons ?? null,
    episodes: item.episodes ?? null,
    runtime_minutes: item.runtimeMinutes ?? null,
    notes: item.notes ?? null,
    added_at: item.addedAt,
    updated_at: Date.now(),
  };
}

async function requireUserId(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const uid = data.session?.user.id;
  if (!uid) throw new Error("Not signed in");
  return uid;
}

export async function listItems(category?: Category): Promise<MediaItem[]> {
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) return [];
  let q = supabase.from("media_items").select("*").eq("user_id", sess.session.user.id);
  if (category) q = q.eq("category", category);
  const { data, error } = await q.order("added_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToItem);
}

export async function getItem(id: string): Promise<MediaItem | undefined> {
  const uid = await requireUserId();
  const { data, error } = await supabase
    .from("media_items")
    .select("*")
    .eq("user_id", uid)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? rowToItem(data) : undefined;
}

export async function putItem(item: MediaItem) {
  const uid = await requireUserId();
  // Detect whether this is a brand-new row or status/rating change to log activity.
  const prev = await supabase
    .from("media_items")
    .select("status,rating,favorite")
    .eq("user_id", uid)
    .eq("id", item.id)
    .maybeSingle();
  const { error } = await supabase.from("media_items").upsert(itemToRow(item, uid));
  if (error) throw error;
  // Best-effort activity log; never block UI on failure.
  try {
    const base = {
      media_id: item.id,
      media_title: item.title,
      media_poster: item.poster,
      media_category: item.category,
    };
    if (!prev.data) {
      await supabase.from("activity_feed").insert({
        user_id: uid,
        kind: "added",
        ...base,
        payload: { status: item.status } as any,
      });
    } else {
      if (prev.data.status !== item.status) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "status_change",
          ...base,
          payload: { from: prev.data.status, to: item.status } as any,
        });
      }
      if ((item.rating ?? null) !== (prev.data.rating ?? null) && item.rating != null) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "rated",
          ...base,
          payload: { rating: item.rating } as any,
        });
      }
      if (Boolean(prev.data.favorite) !== Boolean(item.favorite) && item.favorite) {
        await supabase.from("activity_feed").insert({
          user_id: uid,
          kind: "favorited",
          ...base,
          payload: {} as any,
        });
      }
    }
  } catch {
    /* ignore */
  }
  // Notify global listeners (header stats, dashboard counters, etc.)
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ct:items-changed"));
}

export async function deleteItem(id: string) {
  const uid = await requireUserId();
  const { error } = await supabase.from("media_items").delete().eq("user_id", uid).eq("id", id);
  if (error) throw error;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ct:items-changed"));
}

export async function exists(id: string): Promise<boolean> {
  const uid = await requireUserId();
  const { count, error } = await supabase
    .from("media_items")
    .select("id", { count: "exact", head: true })
    .eq("user_id", uid)
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}

export function makeId(category: Category, tmdbId?: number, title?: string) {
  if (tmdbId) return `${category}:${tmdbId}`;
  return `${category}:custom:${(title ?? "untitled").toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
}

export async function exportAll(): Promise<string> {
  const all = await listItems();
  return JSON.stringify({ app: "CineTrack Pro", exportedAt: Date.now(), items: all }, null, 2);
}

export async function importAll(json: string): Promise<number> {
  const uid = await requireUserId();
  const parsed = JSON.parse(json);
  const items: MediaItem[] = Array.isArray(parsed) ? parsed : parsed.items;
  if (!Array.isArray(items)) throw new Error("Invalid backup file");
  return bulkUpsert(items, uid);
}

export async function bulkUpsert(items: MediaItem[], userIdOverride?: string): Promise<number> {
  if (!items.length) return 0;
  const uid = userIdOverride ?? (await requireUserId());
  const rows = items.map((it) => itemToRow(it, uid));
  // Chunk to keep payload small
  const CHUNK = 200;
  for (let i = 0; i < rows.length; i += CHUNK) {
    const { error } = await supabase.from("media_items").upsert(rows.slice(i, i + CHUNK));
    if (error) throw error;
  }
  return items.length;
}

/** Subscribe to realtime updates for the current user. */
export function subscribeToItems(userId: string, onChange: () => void) {
  const channel = supabase
    .channel(`media_items:${userId}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "media_items", filter: `user_id=eq.${userId}` },
      () => onChange(),
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}
