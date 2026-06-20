import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export interface AdminUser {
  id: string;
  username: string;
  displayName?: string;
  email?: string;
  createdAt: string;
  lastSignInAt?: string;
}

/** Check if a given userId / email qualifies as Super Admin */
async function isSuperAdmin(
  userId: string,
  email: string | undefined,
  supabase: { from: (table: string) => any },
): Promise<boolean> {
  const { data: profile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", userId)
    .maybeSingle();

  return (
    userId === "abhimaddheshiya45" ||
    profile?.username?.toLowerCase() === "abhimaddheshiya45" ||
    email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local"
  );
}

export const adminGetUsers = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ users: AdminUser[]; totalCount: number }> => {
    // Server-side security check
    if (!(await isSuperAdmin(context.userId, context.claims.email, context.supabase))) {
      throw new Error("Access Denied: You do not have Super Admin privileges");
    }

    // Use the admin client (service role) so RLS doesn't interfere with auth.users join
    const { data: profiles, error: pError } = await supabaseAdmin
      .from("profiles")
      .select("id, username, display_name, created_at")
      .order("created_at", { ascending: false });

    if (pError) throw pError;

    // Fetch auth user emails via the admin client's auth.admin API
    let emailMap: Record<string, { email?: string; last_sign_in_at?: string }> = {};
    try {
      const { data: authUsers } = await supabaseAdmin.auth.admin.listUsers({
        perPage: 1000,
        page: 1,
      });
      for (const u of authUsers?.users ?? []) {
        emailMap[u.id] = { email: u.email, last_sign_in_at: u.last_sign_in_at };
      }
    } catch (e) {
      console.error("[admin] Could not fetch auth users list:", e);
    }

    const users: AdminUser[] = (profiles ?? []).map((p) => ({
      id: p.id,
      username: p.username || "—",
      displayName: p.display_name || "—",
      email: emailMap[p.id]?.email || "—",
      createdAt: p.created_at,
      lastSignInAt: emailMap[p.id]?.last_sign_in_at || "—",
    }));

    return { users, totalCount: users.length };
  });

export const adminDeleteUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ userId: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    // Server-side security check
    if (!(await isSuperAdmin(context.userId, context.claims.email, context.supabase))) {
      throw new Error("Access Denied: You do not have Super Admin privileges");
    }

    // Prevent admin from deleting themselves
    if (data.userId === context.userId) {
      throw new Error("Cannot delete yourself");
    }

    // Use service-role admin client to delete from auth.users — this cascades to profiles/media_items
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  });
