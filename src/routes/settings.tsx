import { createFileRoute, Link } from "@tanstack/react-router";
import { User, Lock, Trash2, ChevronRight, Settings, X, Loader2 } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";
import { getProfile, updateProfile } from "@/lib/social";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings · CineTrack Pro" },
      { name: "description", content: "Manage your account, profile details and security settings." }
    ]
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  const [isUsernameOpen, setIsUsernameOpen] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user || !isUsernameOpen) return;
    getProfile(user.id).then((p) => {
      if (p?.username) {
        setNewUsername(p.username);
      }
    });
  }, [user, isUsernameOpen]);

  function handleUsernameClick() {
    setIsUsernameOpen(true);
  }

  async function handleSaveUsername(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      toast.error("You must be logged in to change your username");
      return;
    }
    const trimmed = newUsername.trim();
    if (!trimmed) {
      toast.error("Username cannot be empty");
      return;
    }
    if (trimmed.length < 3) {
      toast.error("Username must be at least 3 characters long");
      return;
    }
    setBusy(true);
    try {
      await updateProfile({ username: trimmed });
      toast.success("Username updated successfully!");
      setIsUsernameOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Failed to update username");
    } finally {
      setBusy(false);
    }
  }

  const options = [
    {
      label: "Edit profile",
      icon: User,
      description: "Update your personal details, avatar, and bio",
      to: "/profile",
      color: "text-sky-400 bg-sky-500/10",
    },
    {
      label: "Change Username",
      icon: Lock,
      description: "Manage your username and security credentials",
      color: "text-amber-400 bg-amber-500/10",
    },
    {
      label: "Delete Account",
      icon: Trash2,
      description: "Permanently delete your CineTrack account and data",
      color: "text-rose-400 bg-rose-500/10 hover:bg-rose-500/20",
    },
  ] as const;

  return (
    <PageTransition>
      <div className="bg-aurora min-h-screen">
        <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
          <header>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Settings className="h-7 w-7 text-primary" />
              Settings
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your profile, security, and account preferences.
            </p>
          </header>

          <div className="glass rounded-3xl p-2 border border-border/50 divide-y divide-border/30 overflow-hidden">
            {options.map((opt) => {
              const Icon = opt.icon;
              const isChangeUsername = opt.label === "Change Username";
              const handleClick = isChangeUsername ? handleUsernameClick : undefined;
              
              const content = (
                <div 
                  onClick={handleClick}
                  className="flex items-center gap-4 p-4 w-full text-left transition hover:bg-white/[0.02] cursor-pointer group rounded-2xl"
                >
                  <div className={`p-2.5 rounded-xl ${opt.color} shrink-0 transition group-hover:scale-105`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold leading-tight group-hover:text-white transition-colors">
                      {opt.label}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {opt.description}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-white group-hover:translate-x-0.5 transition" />
                </div>
              );

              if (opt.to && !isChangeUsername) {
                return (
                  <Link key={opt.label} to={opt.to} className="block">
                    {content}
                  </Link>
                );
              }

              return (
                <div key={opt.label} className="block">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isUsernameOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!busy) {
                  setIsUsernameOpen(false);
                }
              }}
            />

            {/* Modal Card */}
            <motion.div
              layout
              className="glass rounded-3xl p-6 border border-border/50 max-w-md w-full relative z-10 overflow-hidden shadow-2xl bg-[#0b0b10] text-white"
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsUsernameOpen(false)}
                className="absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1.5 hover:bg-white/5 transition-colors"
                disabled={busy}
              >
                <X size={18} />
              </button>

              <div className="mb-5">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Change Username
                </h2>
              </div>

              <form onSubmit={handleSaveUsername} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="newUsername">Enter new username</Label>
                  <Input
                    id="newUsername"
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="border-border/60 focus-visible:ring-primary bg-black/40 text-white"
                    placeholder="new_username"
                    disabled={busy}
                  />
                </div>

                <Button type="submit" disabled={busy} className="w-full mt-4 cursor-pointer bg-primary text-primary-foreground">
                  {busy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Saving changes...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
