import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthCtx {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe first to avoid missing events.
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setLoading(false);
      if (s && typeof window !== "undefined") {
        if (!localStorage.getItem("ct_session_started_at")) {
          localStorage.setItem("ct_session_started_at", Date.now().toString());
        }
      } else if (!s && typeof window !== "undefined") {
        localStorage.removeItem("ct_session_started_at");
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
      if (data.session && typeof window !== "undefined") {
        if (!localStorage.getItem("ct_session_started_at")) {
          localStorage.setItem("ct_session_started_at", Date.now().toString());
        }
      }
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  // Monitor session started time and log out automatically on 24-hour expiry
  useEffect(() => {
    if (!session || typeof window === "undefined") return;

    const checkExpiry = () => {
      const startStr = localStorage.getItem("ct_session_started_at");
      if (startStr) {
        const start = parseInt(startStr, 10);
        if (!isNaN(start)) {
          const elapsed = Date.now() - start;
          const limit = 24 * 60 * 60 * 1000; // 24 hours
          if (elapsed >= limit) {
            console.warn("Session expired (24h limit reached). Logging out.");
            supabase.auth.signOut().then(() => {
              localStorage.removeItem("ct_session_started_at");
              setSession(null);
            });
          }
        }
      }
    };

    checkExpiry();
    const interval = setInterval(checkExpiry, 15000); // Check every 15 seconds
    return () => clearInterval(interval);
  }, [session]);

  const value: AuthCtx = {
    session,
    user: session?.user ?? null,
    loading,
    signOut: async () => {
      await supabase.auth.signOut();
      if (typeof window !== "undefined") {
        localStorage.removeItem("ct_session_started_at");
      }
      setSession(null);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}
