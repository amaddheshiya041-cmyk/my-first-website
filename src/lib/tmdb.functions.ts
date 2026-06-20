import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

function key() {
  const k = process.env.TMDB_API_KEY;
  if (!k) throw new Error("TMDB_API_KEY not configured");
  return k;
}

async function tmdb<T = unknown>(path: string, params: Record<string, string> = {}): Promise<T> {
  const k = key();
  const isV4Token = k.startsWith("eyJ"); // v4 Read Access Token is a JWT
  const url = new URL(TMDB_BASE + path);
  for (const [pk, pv] of Object.entries(params)) url.searchParams.set(pk, pv);
  const headers: Record<string, string> = { accept: "application/json" };
  if (isV4Token) {
    headers.Authorization = `Bearer ${k}`;
  } else {
    url.searchParams.set("api_key", k);
  }
  const res = await fetch(url.toString(), { headers });
  if (!res.ok) throw new Error(`TMDB ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export interface TMDBSearchItem {
  tmdbId: number;
  title: string;
  year?: number;
  poster?: string;
  overview?: string;
  tmdbRating?: number;
  industry?: string;
  genres?: string[];
  releaseDate?: string;
  trailerKey?: string;
}

const SearchSchema = z.object({
  query: z.string().min(1),
  category: z.enum(["movie", "series", "anime"]),
});

export const tmdbSearch = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => SearchSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBSearchItem[]> => {
    const isMovie = data.category === "movie";
    const path = isMovie ? "/search/movie" : "/search/tv";
    const res = await tmdb<{ results: any[] }>(path, { query: data.query, include_adult: "false" });

    const rawResults = res.results ?? [];
    const queryClean = data.query.trim().toLowerCase();

    const getTitle = (r: any) => r.title ?? r.name ?? "";
    const getOriginalTitle = (r: any) => r.original_title ?? r.original_name ?? "";
    const isExactMatch = (r: any) => {
      const title = getTitle(r).trim().toLowerCase();
      const originalTitle = getOriginalTitle(r).trim().toLowerCase();
      return title === queryClean || originalTitle === queryClean;
    };

    // Filter out extremely low-popularity/obscure items (e.g. popularity < 1.5 and vote_count === 0)
    // but preserve exact matches even if they have low popularity.
    const filtered = rawResults.filter((r: any) => {
      if (isExactMatch(r)) return true;
      const isObscure = (r.popularity ?? 0) < 1.5 && (r.vote_count ?? 0) === 0;
      return !isObscure;
    });

    const activeResults = filtered.length > 0 ? filtered : rawResults;

    // Sort activeResults based on popularity, vote_count and exact match boost
    activeResults.sort((a: any, b: any) => {
      const aExact = isExactMatch(a);
      const bExact = isExactMatch(b);

      if (aExact !== bExact) {
        if (aExact) {
          const aIsPopular = (a.popularity ?? 0) >= 1.5 || (a.vote_count ?? 0) > 0;
          const bIsPopular = (b.popularity ?? 0) >= 1.5 || (b.vote_count ?? 0) > 0;
          if (aIsPopular || !bIsPopular) {
            return -1;
          }
        } else {
          const bIsPopular = (b.popularity ?? 0) >= 1.5 || (b.vote_count ?? 0) > 0;
          const aIsPopular = (a.popularity ?? 0) >= 1.5 || (a.vote_count ?? 0) > 0;
          if (bIsPopular || !aIsPopular) {
            return 1;
          }
        }
      }

      const aPop = a.popularity ?? 0;
      const bPop = b.popularity ?? 0;
      if (bPop !== aPop) {
        return bPop - aPop;
      }

      const aVotes = a.vote_count ?? 0;
      const bVotes = b.vote_count ?? 0;
      return bVotes - aVotes;
    });

    return activeResults.slice(0, 12).map((r) => {
      const date = isMovie ? r.release_date : r.first_air_date;
      const country = (r.origin_country?.[0] ?? r.original_language)?.toUpperCase();
      let industry = country ?? "—";
      if (data.category === "anime") industry = "Japan (Anime)";
      else if (country === "US" || country === "EN") industry = "Hollywood";
      else if (country === "JP" || country === "JA") industry = "Japan";
      else if (country === "KR" || country === "KO") industry = "Korea";
      else if (country === "IN" || country === "HI") industry = "India";
      return {
        tmdbId: r.id,
        title: r.title ?? r.name,
        year: date ? Number(date.slice(0, 4)) : undefined,
        poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : undefined,
        overview: r.overview,
        tmdbRating: r.vote_average,
        industry,
      };
    });
  });

const DetailsSchema = z.object({
  tmdbId: z.number(),
  category: z.enum(["movie", "series", "anime"]),
});

export const tmdbDetails = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => DetailsSchema.parse(d))
  .handler(async ({ data }) => {
    const isMovie = data.category === "movie";
    const path = isMovie ? `/movie/${data.tmdbId}` : `/tv/${data.tmdbId}`;
    const [r, providers] = await Promise.all([
      tmdb<any>(path),
      tmdb<any>(`${path}/watch/providers`).catch(() => ({ results: {} })),
    ]);
    const date = isMovie ? r.release_date : r.first_air_date;

    const inProviders =
      providers?.results?.IN ||
      providers?.results?.US ||
      (Object.values(providers?.results ?? {})[0] as any);
    const flatrate = inProviders?.flatrate?.[0];
    const platform = flatrate ? flatrate.provider_name : isMovie ? "In Theatres" : undefined;
    const platformLogo = flatrate?.logo_path ? `${IMG_BASE}/w154${flatrate.logo_path}` : undefined;

    return {
      tmdbId: r.id,
      title: r.title ?? r.name,
      year: date ? Number(date.slice(0, 4)) : undefined,
      poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : undefined,
      genres: (r.genres ?? []).map((g: any) => g.name),
      tmdbRating: r.vote_average,
      runtimeMinutes: isMovie ? r.runtime : r.episode_run_time?.[0],
      seasons: r.number_of_seasons,
      episodes: r.number_of_episodes,
      overview: r.overview,
      languages: (r.spoken_languages ?? []).map((l: any) => l.english_name || l.name),
      platform,
      platformLogo,
    };
  });

export interface TMDBCastMember {
  id: number;
  name: string;
  character?: string;
  profile?: string;
}
export interface TMDBFullDetails {
  tmdbId: number;
  title: string;
  year?: number;
  poster?: string;
  backdrop?: string;
  genres: string[];
  tmdbRating?: number;
  runtimeMinutes?: number;
  seasons?: number;
  episodes?: number;
  overview?: string;
  director?: string;
  cast: TMDBCastMember[];
  trailerKey?: string;
  languages?: string[];
  platform?: string;
  platformLogo?: string;
  screenshots?: string[];
}

const FullSchema = z.object({
  tmdbId: z.number(),
  category: z.enum(["movie", "series", "anime"]),
});

export const tmdbFullDetails = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => FullSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBFullDetails> => {
    const isMovie = data.category === "movie";
    const base = isMovie ? `/movie/${data.tmdbId}` : `/tv/${data.tmdbId}`;
    const [r, credits, videos, providers, images] = await Promise.all([
      tmdb<any>(base),
      tmdb<any>(`${base}/credits`).catch(() => ({ cast: [], crew: [] })),
      tmdb<any>(`${base}/videos`).catch(() => ({ results: [] })),
      tmdb<any>(`${base}/watch/providers`).catch(() => ({ results: {} })),
      tmdb<any>(`${base}/images`).catch(() => ({ backdrops: [] })),
    ]);
    const date = isMovie ? r.release_date : r.first_air_date;
    let director: string | undefined;
    if (isMovie) {
      director = (credits.crew ?? []).find((c: any) => c.job === "Director")?.name;
    } else {
      director = (r.created_by ?? []).map((c: any) => c.name).join(", ") || undefined;
    }
    const cast: TMDBCastMember[] = (credits.cast ?? []).slice(0, 5).map((c: any) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profile: c.profile_path ? `${IMG_BASE}/w185${c.profile_path}` : undefined,
    }));
    const vids: any[] = videos.results ?? [];
    const yt = vids.filter((v) => v.site === "YouTube");
    const isHindi = (v: any) => v?.iso_639_1 === "hi" || /hindi|हिंदी|हिन्दी/i.test(v?.name ?? "");
    const hindi = yt.filter(isHindi);
    const pick =
      hindi.find((v) => v.type === "Trailer" && v.official) ||
      hindi.find((v) => v.type === "Trailer") ||
      hindi.find((v) => v.type === "Teaser") ||
      hindi[0] ||
      yt.find((v) => v.type === "Trailer" && v.official) ||
      yt.find((v) => v.type === "Trailer") ||
      yt.find((v) => v.type === "Teaser") ||
      yt[0];
    const inProviders =
      providers?.results?.IN ||
      providers?.results?.US ||
      (Object.values(providers?.results ?? {})[0] as any);
    const flatrate = inProviders?.flatrate?.[0];
    const platform = flatrate ? flatrate.provider_name : isMovie ? "In Theatres" : undefined;
    const platformLogo = flatrate?.logo_path ? `${IMG_BASE}/w154${flatrate.logo_path}` : undefined;

    const screenshots = (images?.backdrops ?? [])
      .slice(0, 10)
      .map((img: any) => `${IMG_BASE}/w780${img.file_path}`);

    return {
      tmdbId: r.id,
      title: r.title ?? r.name,
      year: date ? Number(date.slice(0, 4)) : undefined,
      poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : undefined,
      backdrop: r.backdrop_path ? `${IMG_BASE}/w780${r.backdrop_path}` : undefined,
      genres: (r.genres ?? []).map((g: any) => g.name),
      tmdbRating: r.vote_average,
      runtimeMinutes: isMovie ? r.runtime : r.episode_run_time?.[0],
      seasons: r.number_of_seasons,
      episodes: r.number_of_episodes,
      overview: r.overview,
      director,
      cast,
      trailerKey: pick?.key,
      languages: (r.spoken_languages ?? []).map((l: any) => l.english_name || l.name),
      platform,
      platformLogo,
      screenshots,
    };
  });

const RecsSchema = z.object({
  tmdbId: z.number(),
  category: z.enum(["movie", "series", "anime"]),
});

export const tmdbRecommendations = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => RecsSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBSearchItem[]> => {
    const isMovie = data.category === "movie";
    const path = isMovie
      ? `/movie/${data.tmdbId}/recommendations`
      : `/tv/${data.tmdbId}/recommendations`;
    const r = await tmdb<{ results: any[] }>(path);
    return (r.results ?? []).slice(0, 10).map((x) => ({
      tmdbId: x.id,
      title: x.title ?? x.name,
      year: (x.release_date ?? x.first_air_date)?.slice(0, 4)
        ? Number((x.release_date ?? x.first_air_date).slice(0, 4))
        : undefined,
      poster: x.poster_path ? `${IMG_BASE}/w500${x.poster_path}` : undefined,
      overview: x.overview,
      tmdbRating: x.vote_average,
    }));
  });

const TrendingSchema = z.object({ kind: z.enum(["movie", "series", "anime"]) });

function mapTrending(
  results: any[],
  kind: "movie" | "series" | "anime",
  limit = 20,
): TMDBSearchItem[] {
  const items = limit ? (results ?? []).slice(0, limit) : (results ?? []);
  return items.map((r) => {
    const isMovie = kind === "movie";
    const date = isMovie ? r.release_date : r.first_air_date;
    const country = (r.origin_country?.[0] ?? r.original_language)?.toUpperCase();
    let industry = country ?? "—";
    if (kind === "anime") industry = "Japan (Anime)";
    else if (country === "US" || country === "EN") industry = "Hollywood";
    else if (country === "JP" || country === "JA") industry = "Japan";
    else if (country === "KR" || country === "KO") industry = "Korea";
    else if (country === "IN" || country === "HI") industry = "India";
    return {
      tmdbId: r.id,
      title: r.title ?? r.name,
      year: date ? Number(date.slice(0, 4)) : undefined,
      poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : undefined,
      overview: r.overview,
      tmdbRating: r.vote_average,
      industry,
      releaseDate: date || undefined,
    };
  });
}

export const tmdbTrending = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => TrendingSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBSearchItem[]> => {
    if (data.kind === "movie") {
      const r = await tmdb<{ results: any[] }>("/trending/movie/week");
      return mapTrending(r.results, "movie");
    }
    if (data.kind === "series") {
      const r = await tmdb<{ results: any[] }>("/trending/tv/week");
      return mapTrending(r.results, "series");
    }
    const r = await tmdb<{ results: any[] }>("/discover/tv", {
      with_genres: "16",
      with_origin_country: "JP",
      sort_by: "popularity.desc",
      "air_date.gte": new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      include_adult: "false",
    });
    return mapTrending(r.results, "anime");
  });

const UpcomingSchema = z.object({ kind: z.enum(["movie", "series"]) });

export const tmdbUpcomingIndia = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => UpcomingSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBSearchItem[]> => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const startOfMonth = `${year}-${month}-01`;
    const lastDay = new Date(year, now.getMonth() + 1, 0).getDate();
    const endOfMonth = `${year}-${month}-${String(lastDay).padStart(2, "0")}`;
    const future = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const isMovie = data.kind === "movie";
    // /discover with region=IN gives Indian-origin upcoming reliably
    const path = isMovie ? "/discover/movie" : "/discover/tv";
    const params: Record<string, string> = isMovie
      ? {
          with_origin_country: "IN",
          "primary_release_date.gte": startOfMonth,
          "primary_release_date.lte": future,
          sort_by: "primary_release_date.asc",
          include_adult: "false",
        }
      : {
          with_origin_country: "IN",
          "first_air_date.gte": startOfMonth,
          "first_air_date.lte": future,
          sort_by: "first_air_date.asc",
          include_adult: "false",
        };
    // Fetch pages 1, 2, 3, 4, and 5 in parallel to ensure we get all titles for the entire month and beyond
    const pages = ["1", "2", "3", "4", "5"];
    const responses = await Promise.all(
      pages.map((page) =>
        tmdb<{ results: any[] }>(path, { ...params, page }).catch(() => ({ results: [] })),
      ),
    );
    const allResults = responses.flatMap((res) => res.results ?? []);
    const mapped = mapTrending(allResults, isMovie ? "movie" : "series", 200)
      .filter((m) => m.releaseDate && m.releaseDate >= startOfMonth)
      .sort((a, b) => (a.releaseDate || "").localeCompare(b.releaseDate || ""));
    return mapped;
  });

const UpcomingCustomSchema = z.object({
  category: z.enum(["kdrama", "hollywood"]),
});

export const tmdbUpcomingCustom = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => UpcomingCustomSchema.parse(d))
  .handler(async ({ data }): Promise<TMDBSearchItem[]> => {
    const today = new Date().toISOString().slice(0, 10);
    const future = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const pages = ["1", "2"];

    if (data.category === "kdrama") {
      const path = "/discover/tv";
      const params = {
        with_origin_country: "KR",
        with_original_language: "ko",
        "first_air_date.gte": today,
        "first_air_date.lte": future,
        sort_by: "first_air_date.asc",
        include_adult: "false",
      };
      const responses = await Promise.all(
        pages.map((page) =>
          tmdb<{ results: any[] }>(path, { ...params, page }).catch(() => ({ results: [] })),
        ),
      );
      const allResults = responses.flatMap((res) => res.results ?? []);
      return mapTrending(allResults, "series", 100)
        .filter((m) => m.releaseDate && m.releaseDate >= today)
        .map((item) => ({ ...item, industry: "K-Drama" }));
    } else {
      const path = "/discover/movie";
      const params = {
        with_origin_country: "US",
        "primary_release_date.gte": today,
        "primary_release_date.lte": future,
        sort_by: "popularity.desc",
        include_adult: "false",
      };
      const responses = await Promise.all(
        pages.map((page) =>
          tmdb<{ results: any[] }>(path, { ...params, page }).catch(() => ({ results: [] })),
        ),
      );
      const allResults = responses.flatMap((res) => res.results ?? []);
      return mapTrending(allResults, "movie", 100)
        .filter((m) => m.releaseDate && m.releaseDate >= today)
        .map((item) => ({ ...item, industry: "Hollywood" }));
    }
  });
