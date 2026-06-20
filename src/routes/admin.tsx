import { createFileRoute, redirect } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Loader2, ShieldAlert, Trash2, Users, Clock, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PageTransition } from "@/components/page-transition";
import { supabase } from "@/integrations/supabase/client";
import { adminGetUsers, adminDeleteUser, type AdminUser } from "@/lib/admin.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Super Admin Panel · CineTrack Pro" },
      {
        name: "description",
        content: "Secure User Directory and Account Administration Dashboard.",
      },
    ],
  }),
  beforeLoad: async () => {
    // 1. Double check authentication and admin role status
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) {
      throw redirect({ to: "/" });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", user.id)
      .maybeSingle();

    const isSuper =
      user.id === "abhimaddheshiya45" ||
      profile?.username?.toLowerCase() === "abhimaddheshiya45" ||
      user.email?.toLowerCase() === "abhimaddheshiya45@cinetrack.local";

    if (!isSuper) {
      throw redirect({ to: "/" });
    }
  },
  component: AdminPage,
});

function AdminPage() {
  const getUsersFn = useServerFn(adminGetUsers);
  const deleteUserFn = useServerFn(adminDeleteUser);

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deletingUser, setDeletingUser] = useState<AdminUser | null>(null);
  const [busy, setBusy] = useState(false);

  const loadData = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await getUsersFn();
      setUsers(res.users);
      setTotalCount(res.totalCount);
    } catch (e: any) {
      toast.error(e.message || "Failed to load user directory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async () => {
    if (!deletingUser) return;
    setBusy(true);
    // Optimistic UI update — remove user from the list immediately
    const userId = deletingUser.id;
    const username = deletingUser.username;
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setTotalCount((c) => Math.max(0, c - 1));
    setDeletingUser(null);
    try {
      await deleteUserFn({ data: { userId } });
      toast.success(`User @${username} has been deleted successfully.`);
      // Silent background refresh to sync any server-side changes
      await loadData(true);
    } catch (e: any) {
      // Rollback on failure
      toast.error(e.message || "Deletion failed");
      await loadData(true);
    } finally {
      setBusy(false);
    }
  };

  const fmtDate = (dString?: string) => {
    if (!dString || dString === "—") return "—";
    try {
      return new Date(dString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dString;
    }
  };

  return (
    <PageTransition>
      <div className="bg-aurora min-h-screen">
        <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs text-violet-400 font-semibold mb-3 select-none">
                <ShieldAlert className="h-3 w-3 animate-pulse" /> Super Admin Control
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Admin <span className="text-gradient">Panel</span>
              </h1>
              <p className="text-sm md:text-base text-muted-foreground mt-1">
                Manage user accounts, monitor sign-ins, and oversee directory access.
              </p>
            </div>
          </header>

          {/* Stats section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="group relative glass rounded-3xl p-6 border border-border/50 overflow-hidden transition-all duration-300 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-transparent pointer-events-none" />
              <div className="relative flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-violet-500/25 border border-violet-500/40 flex items-center justify-center">
                  <Users className="h-6 w-6 text-violet-400" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Registered Users</div>
                  <div className="text-3xl font-extrabold text-white mt-1">
                    {loading ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    ) : (
                      totalCount
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* User Directory Table */}
          <section className="glass rounded-3xl border border-border/50 overflow-hidden shadow-elegant">
            <div className="px-6 py-5 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="h-5 w-5 text-violet-400" /> User Directory
              </h2>
              <span className="text-xs text-muted-foreground">
                Showing all registered profiles.
              </span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
                <span className="text-sm text-muted-foreground">Loading directory...</span>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground text-sm">
                No users found in database.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-white/[0.02]">
                    <TableRow>
                      <TableHead className="font-semibold text-white/70">User Profile</TableHead>
                      <TableHead className="font-semibold text-white/70">Unique ID</TableHead>
                      <TableHead className="font-semibold text-white/70">Email Address</TableHead>
                      <TableHead className="font-semibold text-white/70">Joined Date</TableHead>
                      <TableHead className="font-semibold text-white/70">Last Login</TableHead>
                      <TableHead className="font-semibold text-white/70 text-right pr-6">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => {
                      const isSelf = user.username === "abhimaddheshiya45";
                      return (
                        <TableRow key={user.id} className="hover:bg-white/[0.02] border-b border-border/20">
                          <TableCell className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-full bg-violet-600/10 border border-violet-500/25 flex items-center justify-center font-bold text-sm text-violet-300">
                                {user.username ? user.username[0].toUpperCase() : "U"}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-white">
                                  @{user.username}
                                  {isSelf && (
                                    <span className="ml-2 inline-flex items-center rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                                      You
                                    </span>
                                  )}
                                </span>
                                <span className="text-xs text-muted-foreground">{user.displayName}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">{user.id}</TableCell>
                          <TableCell className="text-sm">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-3.5 w-3.5 text-muted-foreground/60" />
                              <span className="text-white/80">{user.email}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {fmtDate(user.createdAt)}
                          </TableCell>
                          <TableCell className="text-sm">
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground/60" />
                              <span>{fmtDate(user.lastSignInAt)}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            {!isSelf && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setDeletingUser(user)}
                                className="text-red-400 hover:text-red-300 hover:bg-red-950/20 gap-1.5 transition"
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Delete
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={deletingUser !== null} onOpenChange={(open) => !open && setDeletingUser(null)}>
        <AlertDialogContent className="glass border-border/50 max-w-md bg-[#0b0817] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold flex items-center gap-2 text-red-400">
              <Trash2 className="h-5 w-5" /> Confirm Account Deletion
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-white/60 pt-2 leading-relaxed">
              Are you sure you want to delete <span className="font-bold text-white">@{deletingUser?.username}</span>? 
              <br /><br />
              This action is <span className="font-bold text-red-400">permanent</span>. It will completely delete their 
              account, media library tracker items, history, activity logs, follows, comments, and all associated personal data. 
              The user will immediately lose access.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <AlertDialogCancel className="bg-white/10 hover:bg-white/15 text-white border-none cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={busy}
              className="bg-red-600 hover:bg-red-700 text-white cursor-pointer"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" /> Deleting...
                </>
              ) : (
                "Delete User Account"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PageTransition>
  );
}
