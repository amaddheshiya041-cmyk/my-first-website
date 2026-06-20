import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, Eye, EyeOff, Check, Loader2, Lock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ChangePasswordModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Input fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Visibility toggles
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Shake states
  const [shakeCurrent, setShakeCurrent] = useState(false);
  const [shakeNew, setShakeNew] = useState(false);
  const [shakeConfirm, setShakeConfirm] = useState(false);

  // Reset form helper
  function resetForm() {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    setShakeCurrent(false);
    setShakeNew(false);
    setShakeConfirm(false);
    setErrorMsg("");
    setSuccess(false);
  }

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        resetForm();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Password strength logic
  function getPasswordStrength(pwd: string) {
    let score = 0;
    if (!pwd)
      return { score, label: "None", color: "bg-transparent", textClass: "text-muted-foreground" };

    if (pwd.length >= 8) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    let label = "Weak";
    let color = "bg-red-500";
    let textClass = "text-red-400";

    if (score <= 2) {
      label = "Weak";
      color = "bg-red-500";
      textClass = "text-red-400";
    } else if (score <= 4) {
      label = "Medium";
      color = "bg-amber-500";
      textClass = "text-amber-400";
    } else {
      label = "Strong";
      color = "bg-emerald-500";
      textClass = "text-emerald-400";
    }
    return { score, label, color, textClass };
  }

  const { score, label, color, textClass } = getPasswordStrength(newPassword);

  const shakeVariants = {
    shake: {
      x: [-6, 6, -6, 6, -3, 3, 0],
      transition: { duration: 0.35, ease: "easeInOut" },
    },
    idle: { x: 0 },
  };

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (busy || success) return;

    setErrorMsg("");

    // Local Validation
    if (!currentPassword) {
      setShakeCurrent(true);
      setErrorMsg("Please enter your current password.");
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setShakeNew(true);
      setErrorMsg("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword === currentPassword) {
      setShakeNew(true);
      setErrorMsg("New password cannot be the same as your current password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setShakeConfirm(true);
      setErrorMsg("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      if (!user?.email) {
        throw new Error("User email not found. Please log in again.");
      }

      // 1. Verify current password by signing in
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (signInError) {
        setShakeCurrent(true);
        throw new Error("Incorrect current password.");
      }

      // 2. Update to new password
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setShakeNew(true);
        throw new Error(updateError.message);
      }

      // Success
      setSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        type="button"
        className="cursor-pointer border-border/60 hover:bg-white/[0.05]"
      >
        <Lock className="h-4 w-4 mr-2" /> Change password
      </Button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!busy) {
                  setIsOpen(false);
                  resetForm();
                }
              }}
            />

            {/* Modal Card */}
            <motion.div
              layout
              className="glass rounded-3xl p-6 border border-border/50 max-w-md w-full relative z-10 overflow-hidden shadow-2xl"
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
            >
              {/* Close Button */}
              {!success && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    resetForm();
                  }}
                  className="absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1.5 hover:bg-white/5 transition-colors"
                  disabled={busy}
                >
                  <X size={18} />
                </button>
              )}

              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.div
                    key="form-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <DialogHeader className="mb-5">
                      <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <KeyRound className="h-5 w-5 text-primary" />
                        Change Password
                      </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleUpdate} className="space-y-4">
                      {/* Current Password */}
                      <motion.div
                        animate={shakeCurrent ? "shake" : "idle"}
                        variants={shakeVariants}
                        onAnimationComplete={() => setShakeCurrent(false)}
                        className="space-y-1.5"
                      >
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <div className="relative">
                          <Input
                            id="currentPassword"
                            type={showCurrent ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className={cn(
                              "pr-10 border-border/60 focus-visible:ring-primary",
                              shakeCurrent && "border-rose-500/80 focus-visible:ring-rose-500",
                            )}
                            placeholder="••••••••"
                            disabled={busy}
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrent(!showCurrent)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                            disabled={busy}
                          >
                            {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </motion.div>

                      {/* New Password */}
                      <motion.div
                        animate={shakeNew ? "shake" : "idle"}
                        variants={shakeVariants}
                        onAnimationComplete={() => setShakeNew(false)}
                        className="space-y-1.5"
                      >
                        <Label htmlFor="newPassword">New Password</Label>
                        <div className="relative">
                          <Input
                            id="newPassword"
                            type={showNew ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className={cn(
                              "pr-10 border-border/60 focus-visible:ring-primary",
                              shakeNew && "border-rose-500/80 focus-visible:ring-rose-500",
                            )}
                            placeholder="••••••••"
                            disabled={busy}
                          />
                          <button
                            type="button"
                            onClick={() => setShowNew(!showNew)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                            disabled={busy}
                          >
                            {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>

                        {/* Real-time strength progress bar */}
                        {newPassword && (
                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between text-[11px]">
                              <span className="text-muted-foreground">Strength:</span>
                              <span className={cn("font-medium transition-colors", textClass)}>
                                {label}
                              </span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                className={cn("h-full rounded-full", color)}
                                initial={{ width: "0%" }}
                                animate={{ width: `${(score / 5) * 100}%` }}
                                transition={{ type: "spring", damping: 15, stiffness: 120 }}
                              />
                            </div>
                          </div>
                        )}
                      </motion.div>

                      {/* Confirm Password */}
                      <motion.div
                        animate={shakeConfirm ? "shake" : "idle"}
                        variants={shakeVariants}
                        onAnimationComplete={() => setShakeConfirm(false)}
                        className="space-y-1.5"
                      >
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <div className="relative">
                          <Input
                            id="confirmPassword"
                            type={showConfirm ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className={cn(
                              "pr-10 border-border/60 focus-visible:ring-primary",
                              shakeConfirm && "border-rose-500/80 focus-visible:ring-rose-500",
                            )}
                            placeholder="••••••••"
                            disabled={busy}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                            disabled={busy}
                          >
                            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </motion.div>

                      {/* Error message */}
                      {errorMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-rose-400 font-medium bg-rose-500/10 border border-rose-500/20 rounded-xl p-2.5 mt-2"
                        >
                          {errorMsg}
                        </motion.div>
                      )}

                      {/* Update button */}
                      <Button type="submit" disabled={busy} className="w-full mt-4 cursor-pointer">
                        {busy ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Updating...
                          </>
                        ) : (
                          "Update Password"
                        )}
                      </Button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 220 }}
                    className="flex flex-col items-center justify-center py-6 text-center space-y-4"
                  >
                    <div className="rounded-full bg-emerald-500/10 p-4 ring-2 ring-emerald-500/20">
                      <svg
                        className="h-12 w-12 text-emerald-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <motion.path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-bold text-white">Password Updated</h3>
                      <p className="text-sm text-muted-foreground">
                        Your account password has been changed successfully.
                      </p>
                    </div>
                    <Button
                      onClick={() => {
                        setIsOpen(false);
                        // Delay resetting form state so exit transitions play clean
                        setTimeout(() => {
                          resetForm();
                        }, 250);
                      }}
                      className="w-full mt-2 cursor-pointer"
                    >
                      Done
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
