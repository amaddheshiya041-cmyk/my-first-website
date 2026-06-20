import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppearanceProvider } from "@/lib/appearance";
import { AppHeader } from "@/components/app-header";
import { AppGate } from "@/components/app-gate";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-aurora px-4">
      <div className="max-w-md text-center glass p-10 rounded-3xl">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">This reel doesn't exist.</p>
        <a
          href="/"
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-aurora px-4">
      <div className="max-w-md text-center glass p-10 rounded-3xl">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#0a0a14" },
      { title: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        name: "description",
        content:
          "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats.",
      },
      { property: "og:title", content: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        property: "og:description",
        content:
          "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "CineTrack Pro — Movies, Series & Anime Tracker" },
      {
        name: "twitter:description",
        content:
          "Premium offline-first tracker for movies, web series, and anime. AI recommendations, friend taste-match, and gorgeous stats.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/933cd366-1e5c-421a-9007-214dbcf643cc/id-preview-ec1c4b91--1b329db8-fa50-4aaf-9d66-729f96dcd72e.lovable.app-1780505256381.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/933cd366-1e5c-421a-9007-214dbcf643cc/id-preview-ec1c4b91--1b329db8-fa50-4aaf-9d66-729f96dcd72e.lovable.app-1780505256381.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Orbitron:wght@500;700;900&family=JetBrains+Mono:wght@400;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="theme-dark dark font-sans">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AppearanceProvider>
        <AppGate>
          <AppHeader />
          <Outlet />
          <footer className="border-t border-border/40 mt-12 py-6 text-center text-xs text-muted-foreground">
            Designed &amp; Developed by{" "}
            <span className="text-foreground font-medium">Abhishek Maddheshiya</span>
          </footer>
        </AppGate>
        <Toaster position="bottom-center" />
      </AppearanceProvider>
    </QueryClientProvider>
  );
}
