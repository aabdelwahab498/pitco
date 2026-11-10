import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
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
import { btn } from "@/components/site/primitives";
import { LogoIntro, introBootScript } from "@/components/site/LogoIntro";

function NotFoundComponent() {
  return (
    <section className="flex min-h-[80vh] items-center bg-sage pt-24">
      <div className="container-site">
        <p className="latin text-8xl font-bold text-forest/20 md:text-[10rem]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-forest md:text-5xl">الصفحة غير موجودة</h1>
        <p className="mt-4 max-w-lg text-lg text-muted-foreground">ربما تم نقل الصفحة أو أن الرابط غير صحيح. يمكنك العودة للرئيسية أو تصفح سابقة أعمالنا.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className={btn.primary}>العودة للرئيسية</Link>
          <Link to="/projects" className={btn.outline}>سابقة أعمالنا</Link>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">تعذّر تحميل الصفحة</h1>
        <p className="mt-2 text-sm text-muted-foreground">حدث خطأ غير متوقع. حاول مرة أخرى أو عد إلى الرئيسية.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className={btn.primary}>حاول مرة أخرى</button>
          <a href="/" className={btn.outline}>الرئيسية</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "بيتكو PITCO — مقاولات وتشطيبات ولاندسكيب منذ 1997" },
      { name: "description", content: "بيتكو — الشركة الهندسية للمقاولات والري والزراعات المتطورة منذ 1997." },
      { name: "author", content: "PITCO" },
      { property: "og:title", content: "بيتكو PITCO" },
      { property: "og:description", content: "مقاولات وتشطيبات ولاندسكيب وري وحمامات سباحة منذ 1997." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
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
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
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
  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-[60] focus:bg-forest focus:p-3 focus:text-primary-foreground">تخطَّ إلى المحتوى</a>
      <LogoIntro />
      <SiteHeader />
      <main id="main" className="animate-pagein pb-16 md:pb-0">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppCTA />
    </QueryClientProvider>
  );
}
