import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./page-transition-B1bmA6zc.mjs";
import { u as useAuth, L as Label, I as Input, B as Button } from "./router-BNrGAtEU.mjs";
import { g as getProfile, u as updateProfile } from "./social-Bpqlyo1E.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import "../_libs/idb.mjs";
import { g as Settings, f as User, p as Lock, q as Trash2, m as ChevronRight, X, i as LoaderCircle } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-C4x1U8zH.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function SettingsPage() {
  const {
    user
  } = useAuth();
  const [isUsernameOpen, setIsUsernameOpen] = reactExports.useState(false);
  const [newUsername, setNewUsername] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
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
  async function handleSaveUsername(e) {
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
      await updateProfile({
        username: trimmed
      });
      toast.success("Username updated successfully!");
      setIsUsernameOpen(false);
    } catch (err) {
      toast.error(err.message || "Failed to update username");
    } finally {
      setBusy(false);
    }
  }
  const options = [{
    label: "Edit profile",
    icon: User,
    description: "Update your personal details, avatar, and bio",
    to: "/profile",
    color: "text-sky-400 bg-sky-500/10"
  }, {
    label: "Change Username",
    icon: Lock,
    description: "Manage your username and security credentials",
    color: "text-amber-400 bg-amber-500/10"
  }, {
    label: "Delete Account",
    icon: Trash2,
    description: "Permanently delete your CineTrack account and data",
    color: "text-rose-400 bg-rose-500/10 hover:bg-rose-500/20"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-aurora min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl font-bold tracking-tight flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-7 w-7 text-primary" }),
          "Settings"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your profile, security, and account preferences." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-3xl p-2 border border-border/50 divide-y divide-border/30 overflow-hidden", children: options.map((opt) => {
        const Icon = opt.icon;
        const isChangeUsername = opt.label === "Change Username";
        const handleClick = isChangeUsername ? handleUsernameClick : void 0;
        const content = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: handleClick, className: "flex items-center gap-4 p-4 w-full text-left transition hover:bg-white/[0.02] cursor-pointer group rounded-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-2.5 rounded-xl ${opt.color} shrink-0 transition group-hover:scale-105`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold leading-tight group-hover:text-white transition-colors", children: opt.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: opt.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-white group-hover:translate-x-0.5 transition" })
        ] });
        if (opt.to && !isChangeUsername) {
          return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: opt.to, className: "block", children: content }, opt.label);
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "block", children: content }, opt.label);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isUsernameOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-0 bg-black/75 backdrop-blur-md", initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, onClick: () => {
        if (!busy) {
          setIsUsernameOpen(false);
        }
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, className: "glass rounded-3xl p-6 border border-border/50 max-w-md w-full relative z-10 overflow-hidden shadow-2xl bg-[#0b0b10] text-white", initial: {
        opacity: 0,
        y: 80,
        scale: 0.95
      }, animate: {
        opacity: 1,
        y: 0,
        scale: 1
      }, exit: {
        opacity: 0,
        y: 40,
        scale: 0.95
      }, transition: {
        type: "spring",
        damping: 26,
        stiffness: 320
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setIsUsernameOpen(false), className: "absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1.5 hover:bg-white/5 transition-colors", disabled: busy, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5 text-primary" }),
          "Change Username"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSaveUsername, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newUsername", children: "Enter new username" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "newUsername", type: "text", value: newUsername, onChange: (e) => setNewUsername(e.target.value), className: "border-border/60 focus-visible:ring-primary bg-black/40 text-white", placeholder: "new_username", disabled: busy })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: busy, className: "w-full mt-4 cursor-pointer bg-primary text-primary-foreground", children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }),
            "Saving changes..."
          ] }) : "Save Changes" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  SettingsPage as component
};
