import { useNavigate, useRouterState } from "@tanstack/react-router";
import { LOCALE_KEY, stripLocale, useLocale, withLocale, type Locale } from "@/i18n/locale";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

/** AR | EN — keeps the visitor on the equivalent page and remembers the choice. */
export function LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useT();
  const navigate = useNavigate();
  const loc = useRouterState({ select: (s) => s.location });
  const go = (l: Locale) => {
    try { localStorage.setItem(LOCALE_KEY, l); } catch { /* ignore */ }
    if (l === locale) return;
    void navigate({ href: withLocale(l, stripLocale(loc.pathname)) + (loc.searchStr ?? ""), resetScroll: false });
  };
  return (
    <div role="group" aria-label={t.common.language} className={cn("label-en flex items-center gap-2", className)}>
      {(["ar", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-charcoal/25">|</span>}
          <button
            type="button"
            onClick={() => go(l)}
            aria-pressed={l === locale}
            lang={l}
            className={cn("relative py-1 transition-colors duration-300", l === locale ? "text-charcoal" : "text-muted-foreground hover:text-charcoal")}
          >
            {l.toUpperCase()}
            <span className={cn("absolute inset-x-0 -bottom-0.5 h-px origin-center bg-charcoal transition-transform duration-500", l === locale ? "scale-x-100" : "scale-x-0")} />
          </button>
        </span>
      ))}
    </div>
  );
}
