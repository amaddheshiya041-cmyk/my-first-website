import { c as createServerRpc } from "./createServerRpc-xzDKevlW.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
const ByUsernameSchema = objectType({
  username: stringType().min(1).max(64)
});
const getPublicProfile_createServerFn_handler = createServerRpc({
  id: "395a9f93db0c489a47cbc4380554985d3c9f1ae09512ee49a8420b2524e5b1d8",
  name: "getPublicProfile",
  filename: "src/lib/media.functions.ts"
}, (opts) => getPublicProfile.__executeServer(opts));
const getPublicProfile = createServerFn({
  method: "POST"
}).inputValidator((d) => ByUsernameSchema.parse(d)).handler(getPublicProfile_createServerFn_handler, async ({
  data
}) => {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data: prof,
    error: pErr
  } = await supabaseAdmin.from("profiles").select("id,username,display_name,avatar_url,bio,top_favorites").ilike("username", data.username).maybeSingle();
  if (pErr) throw pErr;
  if (!prof) return null;
  const [{
    data: items
  }, {
    count: followers
  }, {
    count: following
  }] = await Promise.all([supabaseAdmin.from("media_items").select("id,tmdb_id,category,title,year,poster,industry,genres,tmdb_rating,status,favorite").eq("user_id", prof.id).order("added_at", {
    ascending: false
  }), supabaseAdmin.from("follows").select("follower_id", {
    count: "exact",
    head: true
  }).eq("following_id", prof.id), supabaseAdmin.from("follows").select("following_id", {
    count: "exact",
    head: true
  }).eq("follower_id", prof.id)]);
  const rows = items ?? [];
  const mapped = rows.map((r) => ({
    id: r.id,
    tmdbId: r.tmdb_id ?? void 0,
    category: r.category,
    title: r.title,
    year: r.year ?? void 0,
    poster: r.poster ?? void 0,
    industry: r.industry ?? void 0,
    genres: Array.isArray(r.genres) ? r.genres : [],
    tmdbRating: r.tmdb_rating ?? void 0,
    status: r.status,
    favorite: Boolean(r.favorite)
  }));
  const watchedBy = (cat) => mapped.filter((m) => m.category === cat && m.status === "watched").length;
  return {
    id: prof.id,
    username: prof.username ?? "",
    display_name: prof.display_name,
    avatar_url: prof.avatar_url,
    bio: prof.bio,
    top_favorites: prof.top_favorites ?? [],
    counts: {
      movies: mapped.filter((m) => m.category === "movie").length,
      series: mapped.filter((m) => m.category === "series").length,
      anime: mapped.filter((m) => m.category === "anime").length,
      movies_watched: watchedBy("movie"),
      series_completed: watchedBy("series"),
      anime_watched: watchedBy("anime")
    },
    followers: followers ?? 0,
    following: following ?? 0,
    items: mapped
  };
});
export {
  getPublicProfile_createServerFn_handler
};
