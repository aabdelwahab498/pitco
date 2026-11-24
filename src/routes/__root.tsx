import {SiteContentContext} from "@/content/cms-context";
import {publishedContentOptions} from "@/lib/published-content";
import {Toaster} from "@/components/ui/sonner";
import {SiteTracking} from "@/components/site/SiteTracking";
import { themeBootScript } from "@/components/site/ThemeToggle";
import { QueryClient, QueryClientProvider, useSuspenseQuery } from "@tanstack/react-query";
import {
  Outlet,
  useRouterState,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppCTA } from "@/components/site/WhatsAppCTA";
import { AssistantChat } from "@/components/site/AssistantChat";
import { btn } from "@/components/site/primitives";
import { LLink } from "@/i18n/LLink";
import { dirOf, LOCALE_KEY, localeFromPath, useT } from "@/i18n";
import { useNavigate } from "@tanstack/react-router";
import { LogoIntro, introBootScript } from "@/components/site/LogoIntro";

function NotFoundComponent() {
  const t = useT();
  return (
    <section className="flex min-h-[80vh] items-center bg-sage pt-24">
      <div className="container-site">
        <p className="latin text-8xl font-bold text-forest/20 md:text-[10rem]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-forest md:text-5xl">{t.common.notFound.title}</h1>
        <p className="mt-4 max-w-lg text-lg text-muted-foreground">{t.common.notFound.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LLink to="/" className={btn.primary}>{t.common.notFound.home}</LLink>
          <LLink to="/projects" className={btn.outline}>{t.common.notFound.projects}</LLink>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const t = useT();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">{t.common.error.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.common.error.text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className={btn.primary}>{t.common.error.retry}</button>
          <LLink to="/" className={btn.outline}>{t.common.error.home}</LLink>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PITCO" },
      { name: "author", content: "PITCO" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Alexandria:wght@200;300;400;500;600&family=Jost:wght@300;400;500&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const locale = useRouterState({ select: (s) => localeFromPath(s.location.pathname) });
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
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
  const {data:cms}=useSuspenseQuery(publishedContentOptions,queryClient);
  const t = useT();
  useRememberedLocale();
  useAdminShortcut();
  const isAdmin = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });
  if (isAdmin) return <QueryClientProvider client={queryClient}><SiteContentContext.Provider value={cms}><Outlet /><Toaster /></SiteContentContext.Provider></QueryClientProvider>;
  return (
    <QueryClientProvider client={queryClient}>
      <SiteContentContext.Provider value={cms}>
      <SiteTracking/>
      <Toaster/>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:bg-forest focus:p-3 focus:text-primary-foreground">{t.common.skipToContent}</a>
      <LogoIntro />
      <SiteHeader />
      <main id="main" className="animate-pagein pb-16 lg:pb-0">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppCTA />
      <AssistantChat />
      </SiteContentContext.Provider>
    </QueryClientProvider>
  );
}

/** Hidden admin entry: Ctrl+Shift+A (⌘+Shift+A on Mac) opens /admin. */
function useAdminShortcut() {
  const navigate = useNavigate();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") { e.preventDefault(); void navigate({ to: "/admin" }); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);
}

/** First load of a session: send a returning English visitor from an Arabic URL to the English equivalent. */
function useRememberedLocale() {
  const loc = useRouterState({ select: (s) => s.location });
  useEffect(() => {
    try {
      if (sessionStorage.getItem("pitco-locale-checked")) return;
      sessionStorage.setItem("pitco-locale-checked", "1");
      const current = localeFromPath(loc.pathname);
      if (current === "ar") {
        // Arabic is the default for every page; no automatic redirect to English.
      } else localStorage.setItem(LOCALE_KEY, current);
    } catch { /* storage unavailable */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
