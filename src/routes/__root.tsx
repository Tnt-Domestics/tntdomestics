import { lazy, Suspense, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  type ErrorComponentProps,
  useRouter,
} from "@tanstack/react-router";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { captureAttribution } from "@/lib/booking";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import CookieConsent, { CookieSettingsLink } from "@/components/CookieConsent";
import consentDefaults from "@/lib/consent-defaults.js?raw";
import appCss from "../styles.css?url";

const SITE_TITLE = "TNT Domestics | Residential, Commercial & Government Cleaning";
const Chatbot = lazy(() => import("@/components/Chatbot"));
const SITE_DESCRIPTION =
  "TNT Domestics delivers professional cleaning solutions for government facilities, commercial environments, and luxury residences across Texas, California, and Hawaii. MBE/WBE/HUB Certified.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: matches.every(match => match.routeId === "__root__") ? "Page Not Found | TNT Domestics" : SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "TNT Domestics" },
      ...(matches.every(match => match.routeId === "__root__") ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:type", content: "website" },
      { property: "og:title", content: matches.every(match => match.routeId === "__root__") ? "Page Not Found | TNT Domestics" : SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@TNTDomestics" },
      { name: "twitter:title", content: matches.every(match => match.routeId === "__root__") ? "Page Not Found | TNT Domestics" : SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      // Consent defaults must stay first, and tags load with defer so they run after them.
      { children: consentDefaults },
      { children: "gtag('js', new Date());" },
      { src: "https://www.googletagmanager.com/gtm.js?id=GTM-PJNS78KT", defer: true },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
  const [session, setSession] = useState<Session | null>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { captureAttribution(); }, []);
  useEffect(() => {
    setHydrated(true);
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED" || event === "TOKEN_REFRESHED") setSession(nextSession);
      if (event === "SIGNED_OUT") queryClient.clear();
    });
    return () => subscription.unsubscribe();
  }, [queryClient]);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div data-site-content>
          <Outlet />
        </div>
        <CookieConsent />
        {hydrated && <Suspense fallback={null}><Chatbot session={session} /></Suspense>}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <>
    <main data-site-content className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="max-w-md text-center">
        <h1 className="mb-3 text-3xl font-bold">This page didn't load</h1>
        <p className="mb-6 text-muted-foreground">Something went wrong on our end. Please try again.</p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="rounded-md border border-border px-5 py-2.5 font-medium hover:bg-muted"
          >
            Go home
          </Link>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          <CookieSettingsLink className="underline underline-offset-2" />
        </p>
      </div>
    </main>
    <CookieConsent />
    </>
  );
}
