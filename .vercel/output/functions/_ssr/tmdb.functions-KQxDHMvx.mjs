import { c as createServerRpc } from "./createServerRpc-xzDKevlW.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBoQAbU0.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, e as enumType, s as stringType, n as numberType } from "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";
function key() {
  const k = process.env.TMDB_API_KEY;
  if (!k) throw new Error("TMDB_API_KEY not configured");
  return k;
}
async function tmdb(path, params = {}) {
  const k = key();
  const isV4Token = k.startsWith("eyJ");
  const url = new URL(TMDB_BASE + path);
  for (const [pk, pv] of Object.entries(params)) url.searchParams.set(pk, pv);
  const headers = {
    accept: "application/json"
  };
  if (isV4Token) {
    headers.Authorization = `Bearer ${k}`;
  } else {
    url.searchParams.set("api_key", k);
  }
  const res = await fetch(url.toString(), {
    headers
  });
  if (!res.ok) throw new Error(`TMDB ${res.status}: ${await res.text()}`);
  return res.json();
}
const SearchSchema = objectType({
  query: stringType().min(1),
  category: enumType(["movie", "series", "anime"])
});
const tmdbSearch_createServerFn_handler = createServerRpc({
  id: "150821d197b2deee750f9646627679b905f17ff4cf64ceede9f69300f9192fbd",
  name: "tmdbSearch",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbSearch.__executeServer(opts));
const tmdbSearch = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => SearchSchema.parse(d)).handler(tmdbSearch_createServerFn_handler, async ({
  data
}) => {
  const isMovie = data.category === "movie";
  const path = isMovie ? "/search/movie" : "/search/tv";
  const res = await tmdb(path, {
    query: data.query,
    include_adult: "false"
  });
  const rawResults = res.results ?? [];
  const queryClean = data.query.trim().toLowerCase();
  const getTitle = (r) => r.title ?? r.name ?? "";
  const getOriginalTitle = (r) => r.original_title ?? r.original_name ?? "";
  const isExactMatch = (r) => {
    const title = getTitle(r).trim().toLowerCase();
    const originalTitle = getOriginalTitle(r).trim().toLowerCase();
    return title === queryClean || originalTitle === queryClean;
  };
  const filtered = rawResults.filter((r) => {
    if (isExactMatch(r)) return true;
    const isObscure = (r.popularity ?? 0) < 1.5 && (r.vote_count ?? 0) === 0;
    return !isObscure;
  });
  const activeResults = filtered.length > 0 ? filtered : rawResults;
  activeResults.sort((a, b) => {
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
      year: date ? Number(date.slice(0, 4)) : void 0,
      poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : void 0,
      overview: r.overview,
      tmdbRating: r.vote_average,
      industry
    };
  });
});
const DetailsSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
const tmdbDetails_createServerFn_handler = createServerRpc({
  id: "e7f6be8ce4e657093a87094b1e4243fe92934d16d8756e9c626280449f550d8e",
  name: "tmdbDetails",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbDetails.__executeServer(opts));
const tmdbDetails = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => DetailsSchema.parse(d)).handler(tmdbDetails_createServerFn_handler, async ({
  data
}) => {
  const isMovie = data.category === "movie";
  const path = isMovie ? `/movie/${data.tmdbId}` : `/tv/${data.tmdbId}`;
  const [r, providers] = await Promise.all([tmdb(path), tmdb(`${path}/watch/providers`).catch(() => ({
    results: {}
  }))]);
  const date = isMovie ? r.release_date : r.first_air_date;
  const inProviders = providers?.results?.IN || providers?.results?.US || Object.values(providers?.results ?? {})[0];
  const flatrate = inProviders?.flatrate?.[0];
  const platform = flatrate ? flatrate.provider_name : isMovie ? "In Theatres" : void 0;
  const platformLogo = flatrate?.logo_path ? `${IMG_BASE}/w154${flatrate.logo_path}` : void 0;
  return {
    tmdbId: r.id,
    title: r.title ?? r.name,
    year: date ? Number(date.slice(0, 4)) : void 0,
    poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : void 0,
    genres: (r.genres ?? []).map((g) => g.name),
    tmdbRating: r.vote_average,
    runtimeMinutes: isMovie ? r.runtime : r.episode_run_time?.[0],
    seasons: r.number_of_seasons,
    episodes: r.number_of_episodes,
    overview: r.overview,
    languages: (r.spoken_languages ?? []).map((l) => l.english_name || l.name),
    platform,
    platformLogo
  };
});
const FullSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
const tmdbFullDetails_createServerFn_handler = createServerRpc({
  id: "0b8e4c2a5627e9f36df33a1db956ff731bfd28bcb7e2af9fc57f9e6885137a1e",
  name: "tmdbFullDetails",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbFullDetails.__executeServer(opts));
const tmdbFullDetails = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => FullSchema.parse(d)).handler(tmdbFullDetails_createServerFn_handler, async ({
  data
}) => {
  const isMovie = data.category === "movie";
  const base = isMovie ? `/movie/${data.tmdbId}` : `/tv/${data.tmdbId}`;
  const [r, credits, videos, providers, images] = await Promise.all([tmdb(base), tmdb(`${base}/credits`).catch(() => ({
    cast: [],
    crew: []
  })), tmdb(`${base}/videos`).catch(() => ({
    results: []
  })), tmdb(`${base}/watch/providers`).catch(() => ({
    results: {}
  })), tmdb(`${base}/images`).catch(() => ({
    backdrops: []
  }))]);
  const date = isMovie ? r.release_date : r.first_air_date;
  let director;
  if (isMovie) {
    director = (credits.crew ?? []).find((c) => c.job === "Director")?.name;
  } else {
    director = (r.created_by ?? []).map((c) => c.name).join(", ") || void 0;
  }
  const cast = (credits.cast ?? []).slice(0, 5).map((c) => ({
    id: c.id,
    name: c.name,
    character: c.character,
    profile: c.profile_path ? `${IMG_BASE}/w185${c.profile_path}` : void 0
  }));
  const vids = videos.results ?? [];
  const yt = vids.filter((v) => v.site === "YouTube");
  const isHindi = (v) => v?.iso_639_1 === "hi" || /hindi|हिंदी|हिन्दी/i.test(v?.name ?? "");
  const hindi = yt.filter(isHindi);
  const pick = hindi.find((v) => v.type === "Trailer" && v.official) || hindi.find((v) => v.type === "Trailer") || hindi.find((v) => v.type === "Teaser") || hindi[0] || yt.find((v) => v.type === "Trailer" && v.official) || yt.find((v) => v.type === "Trailer") || yt.find((v) => v.type === "Teaser") || yt[0];
  const inProviders = providers?.results?.IN || providers?.results?.US || Object.values(providers?.results ?? {})[0];
  const flatrate = inProviders?.flatrate?.[0];
  const platform = flatrate ? flatrate.provider_name : isMovie ? "In Theatres" : void 0;
  const platformLogo = flatrate?.logo_path ? `${IMG_BASE}/w154${flatrate.logo_path}` : void 0;
  const screenshots = (images?.backdrops ?? []).slice(0, 10).map((img) => `${IMG_BASE}/w780${img.file_path}`);
  return {
    tmdbId: r.id,
    title: r.title ?? r.name,
    year: date ? Number(date.slice(0, 4)) : void 0,
    poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : void 0,
    backdrop: r.backdrop_path ? `${IMG_BASE}/w780${r.backdrop_path}` : void 0,
    genres: (r.genres ?? []).map((g) => g.name),
    tmdbRating: r.vote_average,
    runtimeMinutes: isMovie ? r.runtime : r.episode_run_time?.[0],
    seasons: r.number_of_seasons,
    episodes: r.number_of_episodes,
    overview: r.overview,
    director,
    cast,
    trailerKey: pick?.key,
    languages: (r.spoken_languages ?? []).map((l) => l.english_name || l.name),
    platform,
    platformLogo,
    screenshots
  };
});
const RecsSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
const tmdbRecommendations_createServerFn_handler = createServerRpc({
  id: "6bb619e77b7ce776ee9ba80bbd86f0452c72cbb951cee544c727a8d7e7a755f0",
  name: "tmdbRecommendations",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbRecommendations.__executeServer(opts));
const tmdbRecommendations = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => RecsSchema.parse(d)).handler(tmdbRecommendations_createServerFn_handler, async ({
  data
}) => {
  const isMovie = data.category === "movie";
  const path = isMovie ? `/movie/${data.tmdbId}/recommendations` : `/tv/${data.tmdbId}/recommendations`;
  const r = await tmdb(path);
  return (r.results ?? []).slice(0, 10).map((x) => ({
    tmdbId: x.id,
    title: x.title ?? x.name,
    year: (x.release_date ?? x.first_air_date)?.slice(0, 4) ? Number((x.release_date ?? x.first_air_date).slice(0, 4)) : void 0,
    poster: x.poster_path ? `${IMG_BASE}/w500${x.poster_path}` : void 0,
    overview: x.overview,
    tmdbRating: x.vote_average
  }));
});
const TrendingSchema = objectType({
  kind: enumType(["movie", "series", "anime"])
});
function mapTrending(results, kind, limit = 20) {
  const items = limit ? (results ?? []).slice(0, limit) : results ?? [];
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
      year: date ? Number(date.slice(0, 4)) : void 0,
      poster: r.poster_path ? `${IMG_BASE}/w500${r.poster_path}` : void 0,
      overview: r.overview,
      tmdbRating: r.vote_average,
      industry,
      releaseDate: date || void 0
    };
  });
}
const tmdbTrending_createServerFn_handler = createServerRpc({
  id: "ea5510cc23d26cf3f3a43d655ed2879bf42c36f90fea5fe1549796740bb1a3b1",
  name: "tmdbTrending",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbTrending.__executeServer(opts));
const tmdbTrending = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => TrendingSchema.parse(d)).handler(tmdbTrending_createServerFn_handler, async ({
  data
}) => {
  if (data.kind === "movie") {
    const r2 = await tmdb("/trending/movie/week");
    return mapTrending(r2.results, "movie");
  }
  if (data.kind === "series") {
    const r2 = await tmdb("/trending/tv/week");
    return mapTrending(r2.results, "series");
  }
  const r = await tmdb("/discover/tv", {
    with_genres: "16",
    with_origin_country: "JP",
    sort_by: "popularity.desc",
    "air_date.gte": new Date(Date.now() - 180 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10),
    include_adult: "false"
  });
  return mapTrending(r.results, "anime");
});
const UpcomingSchema = objectType({
  kind: enumType(["movie", "series"])
});
const tmdbUpcomingIndia_createServerFn_handler = createServerRpc({
  id: "b26547995e7cbdb52640fe7d13efbc18cf60160a1cf00f7991e0b8ac6ea0eb25",
  name: "tmdbUpcomingIndia",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbUpcomingIndia.__executeServer(opts));
const tmdbUpcomingIndia = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => UpcomingSchema.parse(d)).handler(tmdbUpcomingIndia_createServerFn_handler, async ({
  data
}) => {
  const now = /* @__PURE__ */ new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const startOfMonth = `${year}-${month}-01`;
  const lastDay = new Date(year, now.getMonth() + 1, 0).getDate();
  `${year}-${month}-${String(lastDay).padStart(2, "0")}`;
  const future = new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  const isMovie = data.kind === "movie";
  const path = isMovie ? "/discover/movie" : "/discover/tv";
  const params = isMovie ? {
    with_origin_country: "IN",
    "primary_release_date.gte": startOfMonth,
    "primary_release_date.lte": future,
    sort_by: "primary_release_date.asc",
    include_adult: "false"
  } : {
    with_origin_country: "IN",
    "first_air_date.gte": startOfMonth,
    "first_air_date.lte": future,
    sort_by: "first_air_date.asc",
    include_adult: "false"
  };
  const pages = ["1", "2", "3", "4", "5"];
  const responses = await Promise.all(pages.map((page) => tmdb(path, {
    ...params,
    page
  }).catch(() => ({
    results: []
  }))));
  const allResults = responses.flatMap((res) => res.results ?? []);
  const mapped = mapTrending(allResults, isMovie ? "movie" : "series", 200).filter((m) => m.releaseDate && m.releaseDate >= startOfMonth).sort((a, b) => (a.releaseDate || "").localeCompare(b.releaseDate || ""));
  return mapped;
});
const UpcomingCustomSchema = objectType({
  category: enumType(["kdrama", "hollywood"])
});
const tmdbUpcomingCustom_createServerFn_handler = createServerRpc({
  id: "70f5763b21823145e711b53769a0e9cbae80d7d346dbef75fbcb66b3d5504493",
  name: "tmdbUpcomingCustom",
  filename: "src/lib/tmdb.functions.ts"
}, (opts) => tmdbUpcomingCustom.__executeServer(opts));
const tmdbUpcomingCustom = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => UpcomingCustomSchema.parse(d)).handler(tmdbUpcomingCustom_createServerFn_handler, async ({
  data
}) => {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const future = new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  const pages = ["1", "2"];
  if (data.category === "kdrama") {
    const path = "/discover/tv";
    const params = {
      with_origin_country: "KR",
      with_original_language: "ko",
      "first_air_date.gte": today,
      "first_air_date.lte": future,
      sort_by: "first_air_date.asc",
      include_adult: "false"
    };
    const responses = await Promise.all(pages.map((page) => tmdb(path, {
      ...params,
      page
    }).catch(() => ({
      results: []
    }))));
    const allResults = responses.flatMap((res) => res.results ?? []);
    return mapTrending(allResults, "series", 100).filter((m) => m.releaseDate && m.releaseDate >= today).map((item) => ({
      ...item,
      industry: "K-Drama"
    }));
  } else {
    const path = "/discover/movie";
    const params = {
      with_origin_country: "US",
      "primary_release_date.gte": today,
      "primary_release_date.lte": future,
      sort_by: "popularity.desc",
      include_adult: "false"
    };
    const responses = await Promise.all(pages.map((page) => tmdb(path, {
      ...params,
      page
    }).catch(() => ({
      results: []
    }))));
    const allResults = responses.flatMap((res) => res.results ?? []);
    return mapTrending(allResults, "movie", 100).filter((m) => m.releaseDate && m.releaseDate >= today).map((item) => ({
      ...item,
      industry: "Hollywood"
    }));
  }
});
export {
  tmdbDetails_createServerFn_handler,
  tmdbFullDetails_createServerFn_handler,
  tmdbRecommendations_createServerFn_handler,
  tmdbSearch_createServerFn_handler,
  tmdbTrending_createServerFn_handler,
  tmdbUpcomingCustom_createServerFn_handler,
  tmdbUpcomingIndia_createServerFn_handler
};
