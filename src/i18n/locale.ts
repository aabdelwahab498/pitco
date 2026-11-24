import { useRouterState } from "@tanstack/react-router";

export type Locale = "ar" | "en";
export const LOCALE_KEY = "pitco-locale";
/** Public origin used for canonical / hreflang URLs. */
export const SITE_URL = "https://pitco.lovable.app";

export const toLocale = (lang?: string): Locale => (lang === "en" ? "en" : "ar");
export const dirOf = (l: Locale) => (l === "en" ? "ltr" : "rtl");
export const localeFromPath = (p: string): Locale => (p === "/en" || p.startsWith("/en/") ? "en" : "ar");
/** "/en/projects" → "/projects"; "/en" → "/". */
export const stripLocale = (p: string) => (localeFromPath(p) === "en" ? p.slice(3) || "/" : p);
/** Prefix an unprefixed path for a locale. */
export const withLocale = (l: Locale, path: string) => (l === "en" ? (path === "/" ? "/en" : `/en${path}`) : path);
/** Router `lang` param value for a locale (Arabic has no prefix). */
export const langParam = (l: Locale) => (l === "en" ? "en" : undefined);

export function useLocale(): Locale {
  return useRouterState({ select: (s) => localeFromPath(s.location.pathname) });
}

/** Per-page SEO: title, description, OG, canonical and hreflang alternates. */
export function seo(opts: { lang?: string | undefined; path: string; title: string; description: string; type?: string; image?: string }) {
  const l = toLocale(opts.lang);
  const url = (loc: Locale) => SITE_URL + withLocale(loc, opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: opts.type ?? "website" },
      { property: "og:url", content: url(l) },
      { property: "og:locale", content: l === "en" ? "en_US" : "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(opts.image?.startsWith("https://") ? [{property:"og:image",content:opts.image},{name:"twitter:image",content:opts.image}] : []),
    ],
    links: [
      { rel: "canonical", href: url(l) },
      { rel: "alternate", hrefLang: "ar", href: url("ar") },
      { rel: "alternate", hrefLang: "en", href: url("en") },
      { rel: "alternate", hrefLang: "x-default", href: url("ar") },
    ],
  };
}
