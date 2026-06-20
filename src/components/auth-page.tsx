import { useState, type FormEvent } from "react";
import { Loader2, Sparkles, ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const EMAIL_DOMAIN = "cinetrack.local";
const USERNAME_RE = /^[a-zA-Z0-9_.-]{3,24}$/;
const SECURITY_QUESTIONS = [
  "What was your first favorite movie?",
  "Name of your childhood pet?",
  "Mother's maiden name?",
  "Favorite movie character of all time?",
  "City you were born in?",
];

function usernameToEmail(username: string) {
  return `${username.trim().toLowerCase()}@${EMAIL_DOMAIN}`;
}

type Mode = "signin" | "signup" | "forgot";

interface AuthPageProps {
  forceShowSuccess?: boolean;
  successUsername?: string;
}

export function AuthPage({ forceShowSuccess = false, successUsername = "" }: AuthPageProps) {
  const [mode, setMode] = useState<Mode>("signin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [secQ, setSecQ] = useState(SECURITY_QUESTIONS[0]);
  const [secA, setSecA] = useState("");
  // Forgot password fields
  const [fpAnswer, setFpAnswer] = useState("");
  const [fpNewPassword, setFpNewPassword] = useState("");
  const [fpFetchedQ, setFpFetchedQ] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const uname = username.trim().toLowerCase();
    if (!USERNAME_RE.test(uname)) {
      toast.error("Username must be 3–24 chars: letters, numbers, . _ -");
      return;
    }
    setBusy(true);
    try {
      const email = usernameToEmail(uname);
      if (mode === "signup") {
        if (!secA.trim()) throw new Error("Please answer the security question.");
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              username: uname,
              display_name: displayName.trim() || uname,
              security_question: secQ,
              security_answer: secA,
            },
          },
        });
        if (error) {
          if (/already/i.test(error.message)) throw new Error("That username is already taken.");
          throw error;
        }
        toast.success("Account created! You're signed in.");

        // Trigger success redirect flow
        sessionStorage.setItem("ct_show_success_animation", displayName.trim() || uname);
        window.dispatchEvent(new CustomEvent("ct:auth-success"));
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (/invalid login/i.test(error.message))
            throw new Error("Invalid username or password.");
          throw error;
        }
        toast.success("Welcome back!");

        // Trigger success redirect flow
        // Try to fetch custom display name if set in user metadata or fallback to username
        const nameToUse = username; // default to login name
        sessionStorage.setItem("ct_show_success_animation", nameToUse);
        window.dispatchEvent(new CustomEvent("ct:auth-success"));
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  async function lookupSecQ() {
    const uname = username.trim().toLowerCase();
    if (!USERNAME_RE.test(uname)) {
      toast.error("Enter your username first.");
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("get_security_question", {
        _username: uname,
      });
      if (error) throw error;
      if (!data) {
        throw new Error("No security question on file for that user.");
      }
      setFpFetchedQ(data as string);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lookup failed");
    } finally {
      setBusy(false);
    }
  }

  async function resetPwd(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("reset_password_with_security_answer", {
        _username: username.trim().toLowerCase(),
        _answer: fpAnswer,
        _new_password: fpNewPassword,
      });
      if (error) throw error;
      if (!data) throw new Error("Incorrect answer.");
      toast.success("Password reset. Sign in with your new password.");
      setMode("signin");
      setPassword("");
      setFpAnswer("");
      setFpNewPassword("");
      setFpFetchedQ(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Reset failed");
    } finally {
      setBusy(false);
    }
  }

  // Entrance animations for form items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 14,
      },
    },
  };

  return (
    <div className="min-h-screen w-full bg-[#03000a] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Cinematic background gradient & floating lights */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[150px] pointer-events-none animate-pulse duration-[10s]" />
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none animate-pulse duration-[12s]" />

      {/* Subtle tech grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Glassmorphic Form Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          backdropFilter: "blur(15px)",
          background: "rgba(255, 255, 255, 0.05)",
        }}
        className="w-full max-w-md rounded-3xl p-8 border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden"
      >
        {/* Subtle inner reflection ring */}
        <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />

        <motion.div variants={itemVariants} className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 select-none">
            <Sparkles className="h-3 w-3 text-violet-400" /> CineTrack Pro
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-display">
            {mode === "signup"
              ? "Create your account"
              : mode === "forgot"
                ? "Reset password"
                : "Welcome back"}
          </h1>
          <p className="text-sm text-white/60">
            {mode === "forgot"
              ? "Answer your security question to set a new password."
              : "Sync your library across every device."}
          </p>
        </motion.div>

        {mode === "forgot" ? (
          <form onSubmit={resetPwd} className="space-y-4">
            <motion.button
              variants={itemVariants}
              type="button"
              onClick={() => {
                setMode("signin");
                setFpFetchedQ(null);
              }}
              className="text-xs text-white/60 inline-flex items-center gap-1 hover:text-white transition duration-200 cursor-pointer"
            >
              <ArrowLeft className="h-3 w-3" /> Back to sign in
            </motion.button>
            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="fp-username" className="text-white/80">
                Username
              </Label>
              <Input
                id="fp-username"
                required
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setFpFetchedQ(null);
                }}
                placeholder="yourname"
                autoCapitalize="off"
                spellCheck={false}
                className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
              />
            </motion.div>
            {!fpFetchedQ ? (
              <motion.div variants={itemVariants}>
                <Button
                  type="button"
                  className="w-full bg-white/10 hover:bg-white/15 text-white border-none cursor-pointer"
                  onClick={lookupSecQ}
                  disabled={busy}
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />} Find security question
                </Button>
              </motion.div>
            ) : (
              <>
                <motion.div
                  variants={itemVariants}
                  className="rounded-lg border border-white/15 bg-white/5 p-3 text-sm"
                >
                  <div className="text-xs text-white/40 mb-1">Security question</div>
                  <div className="font-medium text-white/90">{fpFetchedQ}</div>
                </motion.div>
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label htmlFor="fp-answer" className="text-white/80">
                    Your answer
                  </Label>
                  <Input
                    id="fp-answer"
                    required
                    value={fpAnswer}
                    onChange={(e) => setFpAnswer(e.target.value)}
                    placeholder="case doesn't matter"
                    className="bg-white/5 border-white/10 text-white placeholder-white/30"
                  />
                </motion.div>
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label htmlFor="fp-newpass" className="text-white/80">
                    New password
                  </Label>
                  <Input
                    id="fp-newpass"
                    type="password"
                    required
                    minLength={6}
                    value={fpNewPassword}
                    onChange={(e) => setFpNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="bg-white/5 border-white/10 text-white placeholder-white/30"
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
                    disabled={busy}
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />} Reset password
                  </Button>
                </motion.div>
              </>
            )}
          </form>
        ) : (
          <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)}>
            <motion.div variants={itemVariants}>
              <TabsList className="grid grid-cols-2 w-full mb-6 bg-white/5 border border-white/10 text-white/60 p-1 rounded-xl">
                <TabsTrigger
                  value="signin"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg cursor-pointer transition duration-300"
                >
                  Sign in
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg cursor-pointer transition duration-300"
                >
                  Sign up
                </TabsTrigger>
              </TabsList>
            </motion.div>

            <form onSubmit={submit} className="space-y-4">
              <TabsContent value="signup" className="space-y-4 mt-0">
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label htmlFor="name" className="text-white/80">
                    Display name (optional)
                  </Label>
                  <Input
                    id="name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className="bg-white/5 border-white/10 text-white placeholder-white/30"
                  />
                </motion.div>
              </TabsContent>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="username" className="text-white/80">
                  Username
                </Label>
                <Input
                  id="username"
                  name="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="yourname"
                  autoComplete="username"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
                />
              </motion.div>
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="password" className="text-white/80">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  className="bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-violet-500/50 focus:ring-violet-500/30 transition duration-300"
                />
              </motion.div>

              <TabsContent value="signup" className="space-y-4 mt-0">
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label className="text-white/80">Security question</Label>
                  <Select value={secQ} onValueChange={setSecQ}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white cursor-pointer">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0b0817] border-white/15 text-white">
                      {SECURITY_QUESTIONS.map((q) => (
                        <SelectItem key={q} value={q} className="focus:bg-white/15 cursor-pointer">
                          {q}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label htmlFor="secA" className="text-white/80">
                    Your answer (used for password reset)
                  </Label>
                  <Input
                    id="secA"
                    required={mode === "signup"}
                    value={secA}
                    onChange={(e) => setSecA(e.target.value)}
                    placeholder="case doesn't matter"
                    className="bg-white/5 border-white/10 text-white placeholder-white/30"
                  />
                </motion.div>
              </TabsContent>

              <motion.div variants={itemVariants} className="pt-2">
                <Button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white cursor-pointer transition duration-300 border-none h-10 shadow-lg shadow-violet-900/30"
                  disabled={busy}
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                  {mode === "signup" ? "Create account" : "Sign in"}
                </Button>
              </motion.div>

              {mode === "signin" && (
                <motion.button
                  variants={itemVariants}
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="block mx-auto text-xs text-white/50 hover:text-white transition duration-200 cursor-pointer"
                >
                  Forgot password?
                </motion.button>
              )}
            </form>
          </Tabs>
        )}

        <motion.p variants={itemVariants} className="text-xs text-white/40 text-center mt-6">
          Your library syncs in real-time to every device you sign in on.
        </motion.p>
      </motion.div>

      {/* Spring Animation Success Modal */}
      <AnimatePresence>
        {forceShowSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.6, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                backdropFilter: "blur(20px)",
                background: "rgba(255, 255, 255, 0.08)",
              }}
              className="max-w-xs w-full p-8 rounded-3xl border border-white/20 text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden"
            >
              {/* Top ambient colored lighting bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-violet-400 to-transparent" />

              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-violet-500/20 border border-violet-500/35 flex items-center justify-center text-3xl select-none animate-bounce">
                  😄
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white tracking-wide leading-tight">
                    Welcome back, {successUsername}! 😄
                  </h2>
                  <p className="text-xs text-white/50">Redirecting to your dashboard...</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
