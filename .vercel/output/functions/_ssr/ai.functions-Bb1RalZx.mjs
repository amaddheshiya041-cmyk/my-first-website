import { c as createServerRpc } from "./createServerRpc-xzDKevlW.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBoQAbU0.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, a as arrayType, s as stringType, n as numberType } from "../_libs/zod.mjs";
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
const Input = objectType({
  watched: arrayType(objectType({
    title: stringType(),
    genres: arrayType(stringType()).optional(),
    rating: numberType().optional(),
    category: stringType()
  })).min(1).max(60)
});
const smartRecommend_createServerFn_handler = createServerRpc({
  id: "4a3882aa9bef193af1cfff1461f8f7dbd9f6bc567604b43644a7c061a9d25412",
  name: "smartRecommend",
  filename: "src/lib/ai.functions.ts"
}, (opts) => smartRecommend.__executeServer(opts));
const smartRecommend = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => Input.parse(d)).handler(smartRecommend_createServerFn_handler, async ({
  data
}) => {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("LOVABLE_API_KEY not configured");
  const list = data.watched.slice(0, 40).map((w) => `- ${w.title} [${w.category}] genres:${(w.genres ?? []).join("/") || "?"} rating:${w.rating ?? "?"}`).join("\n");
  const prompt = `Based on this user's watch history, suggest 8 titles they'll likely love. Mix movies, series, and anime where appropriate. Respond as a strict JSON array with objects {title, category: "movie"|"series"|"anime", reason} only — no commentary.

History:
${list}`;
  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": key,
      "X-Lovable-AIG-SDK": "manual"
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [{
        role: "system",
        content: "You are a cinephile recommendation engine. Always return strict JSON arrays only."
      }, {
        role: "user",
        content: prompt
      }]
    })
  });
  if (res.status === 429) throw new Error("Rate limit reached. Please try again shortly.");
  if (res.status === 402) throw new Error("AI credits exhausted. Add credits in your workspace.");
  if (!res.ok) throw new Error(`AI error ${res.status}: ${await res.text()}`);
  const json = await res.json();
  const text = json.choices?.[0]?.message?.content ?? "[]";
  const match = text.match(/\[[\s\S]*\]/);
  let parsed = [];
  try {
    parsed = JSON.parse(match ? match[0] : text);
  } catch {
    parsed = [];
  }
  return {
    recommendations: parsed
  };
});
export {
  smartRecommend_createServerFn_handler
};
