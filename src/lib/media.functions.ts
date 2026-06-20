// Public, server-side reads for friend profiles. Uses admin client to read
// other users' media_items rows (RLS scopes the client to self-only).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ByUsernameSchema = z.object({
  username: z.string().min(1).max(64),
});

export interface PublicMediaItem {
  id: string;
  tmdbId?: number;
  category: "movie" | "series" | "anime";
  title: string;
  year?: number;
  poster?: string;
  industry?: string;
  genres: string[];
  tmdbRating?: number;
  status: "watched" | "watching" | "plan" | "dropped";
  favorite: boolean;
}

export interface PublicProfile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  top_favorites: Array<{
    tmdbId: number;
    title: string;
    poster?: string;
    category: string;
    year?: number;
  }>;
  counts: {
    movies: number;
    series: number;
    anime: number;
    movies_watched: number;
    series_completed: number;
    anime_watched: number;
  };
  followers: number;
  following: number;
  items: PublicMediaItem[];
}

export const getPublicProfile = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => ByUsernameSchema.parse(d))
  .handler(async ({ data }): Promise<PublicProfile | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: prof, error: pErr } = await supabaseAdmin
      .from("profiles")
      .select("id,username,display_name,avatar_url,bio,top_favorites")
      .ilike("username", data.username)
      .maybeSingle();
    if (pErr) throw pErr;
    if (!prof) return null;

    const [{ data: items }, { count: followers }, { count: following }] = await Promise.all([
      supabaseAdmin
        .from("media_items")
        .select("id,tmdb_id,category,title,year,poster,industry,genres,tmdb_rating,status,favorite")
        .eq("user_id", prof.id)
        .order("added_at", { ascending: false }),
      supabaseAdmin
        .from("follows")
        .select("follower_id", { count: "exact", head: true })
        .eq("following_id", prof.id),
      supabaseAdmin
        .from("follows")
        .select("following_id", { count: "exact", head: true })
        .eq("follower_id", prof.id),
    ]);

    const rows = (items ?? []) as any[];
    const mapped: PublicMediaItem[] = rows.map((r) => ({
      id: r.id,
      tmdbId: r.tmdb_id ?? undefined,
      category: r.category,
      title: r.title,
      year: r.year ?? undefined,
      poster: r.poster ?? undefined,
      industry: r.industry ?? undefined,
      genres: Array.isArray(r.genres) ? r.genres : [],
      tmdbRating: r.tmdb_rating ?? undefined,
      status: r.status,
      favorite: Boolean(r.favorite),
    }));

    const watchedBy = (cat: PublicMediaItem["category"]) =>
      mapped.filter((m) => m.category === cat && m.status === "watched").length;

    return {
      id: prof.id,
      username: prof.username ?? "",
      display_name: prof.display_name,
      avatar_url: prof.avatar_url,
      bio: prof.bio,
      top_favorites: (prof.top_favorites as any) ?? [],
      counts: {
        movies: mapped.filter((m) => m.category === "movie").length,
        series: mapped.filter((m) => m.category === "series").length,
        anime: mapped.filter((m) => m.category === "anime").length,
        movies_watched: watchedBy("movie"),
        series_completed: watchedBy("series"),
        anime_watched: watchedBy("anime"),
      },
      followers: followers ?? 0,
      following: following ?? 0,
      items: mapped,
    };
  });
