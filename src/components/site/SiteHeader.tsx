import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useContent } from "@/content";
import { useT, stripLocale } from "@/i18n";
import { LLink, type AppPath } from "@/i18n/LLink";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./primitives";
import { cn } from "@/lib/utils";

/** Quiet paper header: logo, small centred nav, one quote link. No transparency tricks. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = useRouterState({ select: (s) => stripLocale(s.location.pathname) });
  const t = useT();
  const { company, navLinks } = useContent();

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 bg-background/92 backdrop-blur-sm transition-transform duration-500", hidden && !open && "-translate-y-full")}>
        <div className="container-site flex h-20 items-center justify-between gap-6">
          <LLink to="/" className="flex items-center gap-3" aria-label={t.common.homeAria}>
            <span data-header-logo className="block size-12 transition-opacity duration-200"><Logo className="size-12" /></span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm text-charcoal">{t.common.brand}</span>
              <span className="label-en block text-[9px] text-muted-foreground">PITCO · 1997</span>
            </span>
          </LLink>
          <nav aria-label={t.common.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <LLink
                    to={l.to as AppPath}
                    aria-current={isActive(l.to) ? "page" : undefined}
                    className={cn("relative text-[13px] transition-colors", isActive(l.to) ? "text-charcoal" : "text-muted-foreground hover:text-charcoal")}
                  >
                    {isActive(l.to) && <span className="absolute top-1/2 -start-3 size-1 -translate-y-1/2 rounded-full bg-leaf" />}
                    {l.label}
                  </LLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4 sm:gap-6">
            <LanguageSwitch className="hidden lg:flex" />
            <ThemeToggle />
            <LLink to="/request-quote" className="hidden text-[13px] text-charcoal underline decoration-charcoal/30 underline-offset-8 hover:decoration-charcoal sm:inline">
              {t.common.requestQuote}
            </LLink>
            <button type="button" onClick={() => setOpen((v) => !v)} className="flex items-center gap-3 py-2 text-[13px] text-charcoal lg:hidden" aria-expanded={open} aria-controls="mobile-nav">
              {open ? t.common.close : t.common.menu}
              <span className="flex w-5 flex-col gap-1.5" aria-hidden>
                <span className={cn("h-px w-full bg-current transition-transform", open && "translate-y-[3.5px] rotate-45")} />
                <span className={cn("h-px w-full bg-current transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav id="mobile-nav" aria-label={t.common.mobileNav} className="animate-pagein fixed inset-0 z-40 flex flex-col bg-background pt-24 lg:hidden">
          <ul className="container-site flex-1">
            {navLinks.map((l, i) => (
              <li key={l.to} className="animate-fadeup border-b border-charcoal/10" style={{ animationDelay: `${i * 60}ms` }}>
                <LLink to={l.to as AppPath} className={cn("flex items-baseline justify-between py-5 text-3xl font-light", isActive(l.to) ? "text-charcoal" : "text-charcoal/50")}>
                  {l.label}<span className="label-en text-muted-foreground">0{i + 1}</span>
                </LLink>
              </li>
            ))}
          </ul>
          <div className="container-site flex items-center justify-between pb-24 text-sm">
            <a href={company.phoneHref} className="latin text-muted-foreground">{company.phone}</a>
            <LanguageSwitch />
            <LLink to="/request-quote" className="text-charcoal underline underline-offset-8">{t.common.requestQuote}</LLink>
          </div>
        </nav>
      )}
    </>
  );
}
