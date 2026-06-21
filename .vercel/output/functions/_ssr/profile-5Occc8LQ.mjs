import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useServerFn } from "./createSsrRpc-Bvy5rdjI.mjs";
import { u as useAuth, L as Label, I as Input, B as Button, T as Tabs, a as TabsList, b as TabsTrigger, d as TabsContent, c as cn } from "./router-BNrGAtEU.mjs";
import { T as Textarea } from "./textarea-DyXMMHkA.mjs";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-Bklmns0P.mjs";
import { D as Dialog, a as DialogTrigger, b as DialogContent, c as DialogHeader$1, d as DialogTitle$1 } from "./dialog-DEXRgT00.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { g as getProfile, l as listFollowing, a as listFollowers, b as uploadAvatar, u as updateProfile, s as searchUsers, i as isFollowing, c as unfollow, f as follow } from "./social-Bpqlyo1E.mjs";
import { t as tmdbSearch } from "./tmdb.functions-Cd9pf_T7.mjs";
import { s as supabase } from "./client-C4x1U8zH.mjs";
import "../_libs/seroval.mjs";
import "../_libs/idb.mjs";
import { i as LoaderCircle, r as Upload, s as Search, p as Lock, X, K as KeyRound, E as EyeOff, t as Eye, u as Star, v as UserMinus, w as UserPlus } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./server-WIAnQ0Eq.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-tabs.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/zustand.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/radix-ui__react-avatar.mjs";
import "../_libs/@radix-ui/react-use-is-hydrated+[...].mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "./auth-middleware-BBoQAbU0.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/zod.mjs";
function ChangePasswordModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [currentPassword, setCurrentPassword] = reactExports.useState("");
  const [newPassword, setNewPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [showCurrent, setShowCurrent] = reactExports.useState(false);
  const [showNew, setShowNew] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [shakeCurrent, setShakeCurrent] = reactExports.useState(false);
  const [shakeNew, setShakeNew] = reactExports.useState(false);
  const [shakeConfirm, setShakeConfirm] = reactExports.useState(false);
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
  reactExports.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        resetForm();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);
  reactExports.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  function getPasswordStrength(pwd) {
    let score2 = 0;
    if (!pwd)
      return { score: score2, label: "None", color: "bg-transparent", textClass: "text-muted-foreground" };
    if (pwd.length >= 8) score2++;
    if (/[0-9]/.test(pwd)) score2++;
    if (/[a-z]/.test(pwd)) score2++;
    if (/[A-Z]/.test(pwd)) score2++;
    if (/[^A-Za-z0-9]/.test(pwd)) score2++;
    let label2 = "Weak";
    let color2 = "bg-red-500";
    let textClass2 = "text-red-400";
    if (score2 <= 2) {
      label2 = "Weak";
      color2 = "bg-red-500";
      textClass2 = "text-red-400";
    } else if (score2 <= 4) {
      label2 = "Medium";
      color2 = "bg-amber-500";
      textClass2 = "text-amber-400";
    } else {
      label2 = "Strong";
      color2 = "bg-emerald-500";
      textClass2 = "text-emerald-400";
    }
    return { score: score2, label: label2, color: color2, textClass: textClass2 };
  }
  const { score, label, color, textClass } = getPasswordStrength(newPassword);
  const shakeVariants = {
    shake: {
      x: [-6, 6, -6, 6, -3, 3, 0],
      transition: { duration: 0.35, ease: "easeInOut" }
    },
    idle: { x: 0 }
  };
  async function handleUpdate(e) {
    e.preventDefault();
    if (busy || success) return;
    setErrorMsg("");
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
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword
      });
      if (signInError) {
        setShakeCurrent(true);
        throw new Error("Incorrect current password.");
      }
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });
      if (updateError) {
        setShakeNew(true);
        throw new Error(updateError.message);
      }
      setSuccess(true);
    } catch (err) {
      setErrorMsg(err.message || "An error occurred.");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: () => setIsOpen(true),
        variant: "outline",
        type: "button",
        className: "cursor-pointer border-border/60 hover:bg-white/[0.05]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4 mr-2" }),
          " Change password"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute inset-0 bg-black/75 backdrop-blur-md",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          onClick: () => {
            if (!busy) {
              setIsOpen(false);
              resetForm();
            }
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          layout: true,
          className: "glass rounded-3xl p-6 border border-border/50 max-w-md w-full relative z-10 overflow-hidden shadow-2xl",
          initial: { opacity: 0, y: 80, scale: 0.95 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 40, scale: 0.95 },
          transition: { type: "spring", damping: 26, stiffness: 320 },
          children: [
            !success && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setIsOpen(false);
                  resetForm();
                },
                className: "absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1.5 hover:bg-white/5 transition-colors",
                disabled: busy,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: !success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                transition: { duration: 0.18 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-xl font-bold flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-5 w-5 text-primary" }),
                    "Change Password"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdate, className: "space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        animate: shakeCurrent ? "shake" : "idle",
                        variants: shakeVariants,
                        onAnimationComplete: () => setShakeCurrent(false),
                        className: "space-y-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "currentPassword", children: "Current Password" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "currentPassword",
                                type: showCurrent ? "text" : "password",
                                value: currentPassword,
                                onChange: (e) => setCurrentPassword(e.target.value),
                                className: cn(
                                  "pr-10 border-border/60 focus-visible:ring-primary",
                                  shakeCurrent && "border-rose-500/80 focus-visible:ring-rose-500"
                                ),
                                placeholder: "••••••••",
                                disabled: busy
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => setShowCurrent(!showCurrent),
                                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors",
                                disabled: busy,
                                children: showCurrent ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        animate: shakeNew ? "shake" : "idle",
                        variants: shakeVariants,
                        onAnimationComplete: () => setShakeNew(false),
                        className: "space-y-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newPassword", children: "New Password" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "newPassword",
                                type: showNew ? "text" : "password",
                                value: newPassword,
                                onChange: (e) => setNewPassword(e.target.value),
                                className: cn(
                                  "pr-10 border-border/60 focus-visible:ring-primary",
                                  shakeNew && "border-rose-500/80 focus-visible:ring-rose-500"
                                ),
                                placeholder: "••••••••",
                                disabled: busy
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => setShowNew(!showNew),
                                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors",
                                disabled: busy,
                                children: showNew ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                              }
                            )
                          ] }),
                          newPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pt-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[11px]", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Strength:" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("font-medium transition-colors", textClass), children: label })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-white/5 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              motion.div,
                              {
                                className: cn("h-full rounded-full", color),
                                initial: { width: "0%" },
                                animate: { width: `${score / 5 * 100}%` },
                                transition: { type: "spring", damping: 15, stiffness: 120 }
                              }
                            ) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        animate: shakeConfirm ? "shake" : "idle",
                        variants: shakeVariants,
                        onAnimationComplete: () => setShakeConfirm(false),
                        className: "space-y-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "confirmPassword", children: "Confirm Password" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "confirmPassword",
                                type: showConfirm ? "text" : "password",
                                value: confirmPassword,
                                onChange: (e) => setConfirmPassword(e.target.value),
                                className: cn(
                                  "pr-10 border-border/60 focus-visible:ring-primary",
                                  shakeConfirm && "border-rose-500/80 focus-visible:ring-rose-500"
                                ),
                                placeholder: "••••••••",
                                disabled: busy
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => setShowConfirm(!showConfirm),
                                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors",
                                disabled: busy,
                                children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        initial: { opacity: 0, y: -4 },
                        animate: { opacity: 1, y: 0 },
                        className: "text-xs text-rose-400 font-medium bg-rose-500/10 border border-rose-500/20 rounded-xl p-2.5 mt-2",
                        children: errorMsg
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: busy, className: "w-full mt-4 cursor-pointer", children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
                      "Updating..."
                    ] }) : "Update Password" })
                  ] })
                ]
              },
              "form-container"
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0 },
                transition: { type: "spring", damping: 20, stiffness: 220 },
                className: "flex flex-col items-center justify-center py-6 text-center space-y-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-emerald-500/10 p-4 ring-2 ring-emerald-500/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "svg",
                    {
                      className: "h-12 w-12 text-emerald-500",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      strokeWidth: 2.5,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.path,
                        {
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          initial: { pathLength: 0 },
                          animate: { pathLength: 1 },
                          transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
                          d: "M5 13l4 4L19 7"
                        }
                      )
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-white", children: "Password Updated" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your account password has been changed successfully." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: () => {
                        setIsOpen(false);
                        setTimeout(() => {
                          resetForm();
                        }, 250);
                      },
                      className: "w-full mt-2 cursor-pointer",
                      children: "Done"
                    }
                  )
                ]
              },
              "success-container"
            ) })
          ]
        }
      )
    ] }) })
  ] });
}
function ProfilePage() {
  const {
    user
  } = useAuth();
  const [profile, setProfile] = reactExports.useState(null);
  const [bio, setBio] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [favorites, setFavorites] = reactExports.useState([]);
  const [busy, setBusy] = reactExports.useState(false);
  const [uploadingAvatar, setUploadingAvatar] = reactExports.useState(false);
  const [following, setFollowingList] = reactExports.useState([]);
  const [followers, setFollowers] = reactExports.useState([]);
  const [searchQ, setSearchQ] = reactExports.useState("");
  const [searchResults, setSearchResults] = reactExports.useState([]);
  const [searching, setSearching] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!user) return;
    getProfile(user.id).then((p) => {
      setProfile(p);
      setBio(p?.bio ?? "");
      setDisplayName(p?.display_name ?? "");
      setFavorites(p?.top_favorites ?? []);
    });
    listFollowing(user.id).then(setFollowingList);
    listFollowers(user.id).then(setFollowers);
  }, [user]);
  async function save() {
    setBusy(true);
    try {
      await updateProfile({
        bio: bio.trim() || null,
        display_name: displayName.trim() || null,
        top_favorites: favorites
      });
      toast.success("Profile saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }
  async function onAvatar(file) {
    setUploadingAvatar(true);
    try {
      const url = await uploadAvatar(file);
      await updateProfile({
        avatar_url: url
      });
      setProfile((p) => p ? {
        ...p,
        avatar_url: url
      } : p);
      toast.success("Avatar updated");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingAvatar(false);
    }
  }
  async function doSearch() {
    setSearching(true);
    try {
      const res = await searchUsers(searchQ);
      setSearchResults(res.filter((p) => p.id !== user?.id));
    } finally {
      setSearching(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-3xl p-6 border border-border/50 flex items-start gap-5 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-24 w-24 ring-2 ring-primary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: profile?.avatar_url ?? void 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-2xl", children: (profile?.username ?? "U").slice(0, 2).toUpperCase() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "absolute -bottom-1 -right-1 rounded-full bg-primary text-primary-foreground p-1.5 cursor-pointer hover:scale-110 transition", children: [
          uploadingAvatar ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => {
            const f = e.target.files?.[0];
            if (f) onAvatar(f);
          } })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[240px] space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-2xl font-bold", children: [
            "@",
            profile?.username ?? "…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            followers.length,
            " followers · ",
            following.length,
            " following"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dn", children: "Display name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "dn", value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Your name" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bio", children: "Bio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "bio", value: bio, onChange: (e) => setBio(e.target.value), placeholder: "Tell people about your taste…", maxLength: 280 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: save, disabled: busy, children: [
            busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
            " Save profile"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChangePasswordModal, {})
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "favorites", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "favorites", children: "All-Time Top 4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "discover", children: "Find Friends" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "friends", children: "My Friends" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "favorites", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FavoritesEditor, { favorites, setFavorites, onSave: save, busy }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "discover", className: "mt-4 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: searchQ, onChange: (e) => setSearchQ(e.target.value), onKeyDown: (e) => e.key === "Enter" && doSearch(), placeholder: "Search username…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: doSearch, disabled: searching, children: searching ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
          searchResults.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserCard, { profile: p, onChanged: () => {
            if (user) {
              listFollowing(user.id).then(setFollowingList);
              listFollowers(user.id).then(setFollowers);
            }
          } }, p.id)),
          !searching && !searchResults.length && searchQ && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground col-span-full", children: [
            'No users matched "',
            searchQ,
            '".'
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "friends", className: "mt-4 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold mb-3", children: [
            "Following (",
            following.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
            following.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserCard, { profile: p, onChanged: () => user && listFollowing(user.id).then(setFollowingList) }, p.id)),
            !following.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "You're not following anyone yet." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold mb-3", children: [
            "Followers (",
            followers.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
            followers.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserCard, { profile: p, onChanged: () => user && listFollowing(user.id).then(setFollowingList) }, p.id)),
            !followers.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No followers yet." })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function UserCard({
  profile,
  onChanged
}) {
  const [follows, setFollows] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
    isFollowing(profile.id).then(setFollows);
  }, [profile.id]);
  async function toggle() {
    setBusy(true);
    try {
      if (follows) {
        await unfollow(profile.id);
        setFollows(false);
      } else {
        await follow(profile.id);
        setFollows(true);
      }
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-3 border border-border/50 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/u/$username", params: {
      username: profile.username ?? ""
    }, className: "flex items-center gap-3 flex-1 min-w-0 group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "group-hover:ring-2 group-hover:ring-primary/40 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: profile.avatar_url ?? void 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: (profile.username ?? "U").slice(0, 2).toUpperCase() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold truncate group-hover:underline", children: profile.display_name || profile.username }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
          "@",
          profile.username
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: follows ? "secondary" : "default", onClick: toggle, disabled: busy || follows === null, children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : follows ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "h-3.5 w-3.5 mr-1" }),
      "Unfollow"
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-3.5 w-3.5 mr-1" }),
      "Follow"
    ] }) })
  ] });
}
function FavoritesEditor({
  favorites,
  setFavorites,
  onSave,
  busy
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [0, 1, 2, 3].map((i) => {
      const f = favorites[i];
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: f ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative rounded-xl overflow-hidden glass border border-border/50 aspect-[2/3]", children: [
        f.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: f.poster, alt: f.title, className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-8 w-8 opacity-40" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-white truncate", children: f.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-white/70", children: f.year })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFavorites(favorites.filter((_, idx) => idx !== i)), className: "absolute top-1 right-1 rounded-full bg-black/60 p-1 hover:bg-rose-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 text-white" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PickFavorite, { onPick: (item) => setFavorites([...favorites, item].slice(0, 4)) }) }, i);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: onSave, disabled: busy, children: [
      busy && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
      "Save Top 4"
    ] })
  ] });
}
function PickFavorite({
  onPick
}) {
  const search = useServerFn(tmdbSearch);
  const [open, setOpen] = reactExports.useState(false);
  const [q, setQ] = reactExports.useState("");
  const [cat, setCat] = reactExports.useState("movie");
  const [results, setResults] = reactExports.useState([]);
  const [busy, setBusy] = reactExports.useState(false);
  async function go() {
    if (!q.trim()) return;
    setBusy(true);
    try {
      setResults(await search({
        data: {
          query: q,
          category: cat
        }
      }));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Search failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "aspect-[2/3] w-full rounded-xl border-2 border-dashed border-border/60 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/60 hover:text-primary transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-8 w-8 mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Add favorite" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader$1, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle$1, { children: "Pick from TMDB" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: cat, onChange: (e) => setCat(e.target.value), className: "rounded-md border border-border bg-background px-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "movie", children: "Movie" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "series", children: "Series" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "anime", children: "Anime" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: q, onChange: (e) => setQ(e.target.value), onKeyDown: (e) => e.key === "Enter" && go(), placeholder: "Title…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: go, disabled: busy, children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto", children: results.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        onPick({
          tmdbId: r.tmdbId,
          title: r.title,
          poster: r.poster,
          year: r.year,
          category: cat
        });
        setOpen(false);
      }, className: "text-left group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[2/3] rounded-lg overflow-hidden bg-muted", children: r.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: r.poster, alt: r.title, className: "h-full w-full object-cover group-hover:scale-105 transition" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-6 w-6" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs mt-1 truncate", children: r.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: r.year })
      ] }, r.tmdbId)) })
    ] })
  ] });
}
export {
  ProfilePage as component
};
