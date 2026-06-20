import { useEffect, useRef, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { AuthPage } from "@/components/auth-page";
import { bulkUpsert, subscribeToItems } from "@/lib/db";
import { hasImportedFlag, readLocalItems, setImportedFlag } from "@/lib/local-db";

function Inner({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const importedRef = useRef<string | null>(null);
  const [authSuccessUsername, setAuthSuccessUsername] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const checkAuthSuccess = () => {
      const stored = sessionStorage.getItem("ct_show_success_animation");
      if (stored) {
        setAuthSuccessUsername(stored);
        timer = setTimeout(() => {
          sessionStorage.removeItem("ct_show_success_animation");
          setAuthSuccessUsername(null);
        }, 1500);
      }
    };

    checkAuthSuccess();
    window.addEventListener("ct:auth-success", checkAuthSuccess);
    return () => {
      window.removeEventListener("ct:auth-success", checkAuthSuccess);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // One-time import of legacy IndexedDB items into the cloud per user.
  useEffect(() => {
    if (!user) return;
    if (importedRef.current === user.id) return;
    if (hasImportedFlag(user.id)) {
      importedRef.current = user.id;
      return;
    }
    importedRef.current = user.id;
    (async () => {
      try {
        const local = await readLocalItems();
        if (local.length > 0) {
          const n = await bulkUpsert(local, user.id);
          toast.success(`Imported ${n} item${n === 1 ? "" : "s"} from this device.`);
        }
        setImportedFlag(user.id);
      } catch (e) {
        console.error("Local import failed", e);
      }
    })();
  }, [user]);

  // Realtime: invalidate caches when any item changes for this user.
  useEffect(() => {
    if (!user) return;
    const unsub = subscribeToItems(user.id, () => {
      queryClient.invalidateQueries();
      window.dispatchEvent(new CustomEvent("ct:items-changed"));
    });
    return unsub;
  }, [user, queryClient]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-aurora">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || authSuccessUsername) {
    return (
      <AuthPage
        forceShowSuccess={!!authSuccessUsername}
        successUsername={authSuccessUsername || ""}
      />
    );
  }
  return <>{children}</>;
}

export function AppGate({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <Inner>{children}</Inner>
    </AuthProvider>
  );
}
