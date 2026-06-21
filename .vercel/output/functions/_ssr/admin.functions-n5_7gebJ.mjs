import { c as createServerRpc } from "./createServerRpc-xzDKevlW.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBoQAbU0.mjs";
import { supabaseAdmin } from "./client.server-D5ro3rAQ.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
async function isSuperAdmin(userId, email, supabase) {
  const {
    data: profile
  } = await supabase.from("profiles").select("username").eq("id", userId).maybeSingle();
  return userId === "abhimaddheshiya45" || profile?.username?.toLowerCase() === "abhimaddheshiya45" || email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local";
}
const adminGetUsers_createServerFn_handler = createServerRpc({
  id: "8c3bbfeadd06899cc7d3b399318869c72adf36420fce6abf9b2b264a4a695a21",
  name: "adminGetUsers",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminGetUsers.__executeServer(opts));
const adminGetUsers = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(adminGetUsers_createServerFn_handler, async ({
  context
}) => {
  if (!await isSuperAdmin(context.userId, context.claims.email, context.supabase)) {
    throw new Error("Access Denied: You do not have Super Admin privileges");
  }
  const {
    data: profiles,
    error: pError
  } = await supabaseAdmin.from("profiles").select("id, username, display_name, created_at").order("created_at", {
    ascending: false
  });
  if (pError) throw pError;
  let emailMap = {};
  try {
    const {
      data: authUsers
    } = await supabaseAdmin.auth.admin.listUsers({
      perPage: 1e3,
      page: 1
    });
    for (const u of authUsers?.users ?? []) {
      emailMap[u.id] = {
        email: u.email,
        last_sign_in_at: u.last_sign_in_at
      };
    }
  } catch (e) {
    console.error("[admin] Could not fetch auth users list:", e);
  }
  const users = (profiles ?? []).map((p) => ({
    id: p.id,
    username: p.username || "—",
    displayName: p.display_name || "—",
    email: emailMap[p.id]?.email || "—",
    createdAt: p.created_at,
    lastSignInAt: emailMap[p.id]?.last_sign_in_at || "—"
  }));
  return {
    users,
    totalCount: users.length
  };
});
const adminDeleteUser_createServerFn_handler = createServerRpc({
  id: "75454526e81445e210b3752ed6012b474b177f745b67b452ea06088e76834860",
  name: "adminDeleteUser",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminDeleteUser.__executeServer(opts));
const adminDeleteUser = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => objectType({
  userId: stringType().uuid()
}).parse(d)).handler(adminDeleteUser_createServerFn_handler, async ({
  data,
  context
}) => {
  if (!await isSuperAdmin(context.userId, context.claims.email, context.supabase)) {
    throw new Error("Access Denied: You do not have Super Admin privileges");
  }
  if (data.userId === context.userId) {
    throw new Error("Cannot delete yourself");
  }
  const {
    error
  } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
  if (error) {
    throw new Error(error.message);
  }
  return {
    success: true
  };
});
export {
  adminDeleteUser_createServerFn_handler,
  adminGetUsers_createServerFn_handler
};
