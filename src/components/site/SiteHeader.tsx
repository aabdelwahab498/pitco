import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpLeft } from "lucide-react";
import { company, navLinks } from "@/content/company";
import { Logo } from "./primitives";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const darkHero = pathname === "/" || pathname === "/about" || /^\/(services|projects)\/[^/]+/.test(pathname);
  const solid = scrolled && !open;
  const light = darkHero && !scrolled && !open;
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", solid ? "bg-background/90 backdrop-blur-md" : "bg-transparent")}>
        <div className={cn("container-site flex items-center justify-between gap-6 transition-all duration-500", solid ? "h-16" : "h-24")}>
          <Link to="/" className="flex items-center gap-4" aria-label="بيتكو — الصفحة الرئيسية">
            <Logo className={cn("transition-all duration-500", solid ? "size-11" : "size-14")} />
            <span className={cn("label-en hidden sm:block", light || open ? "text-on-image/70" : "text-muted-foreground")}>PITCO — EST. 1997</span>
          </Link>
          <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={cn(
                      "relative py-2 text-[15px] transition-opacity hover:opacity-100",
                      light ? "text-on-image" : "text-charcoal",
                      isActive(l.to) ? "opacity-100" : "opacity-60",
                    )}
                    aria-current={isActive(l.to) ? "page" : undefined}
                  >
                    {l.label}
                    {isActive(l.to) && <span className="absolute -bottom-0.5 right-0 h-px w-full bg-current" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-5">
            <Link to="/request-quote" className={cn("hidden items-center gap-2 border-b pb-1 text-[15px] font-semibold sm:inline-flex", light ? "border-on-image/50 text-on-image" : "border-charcoal/40 text-charcoal")}>
              اطلب عرض سعر <ArrowUpLeft className="size-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn("label-en flex items-center gap-3 py-2 lg:hidden", light || open ? "text-on-image" : "text-charcoal")}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? "CLOSE" : "MENU"}
              <span className="flex w-6 flex-col gap-1.5" aria-hidden>
                <span className={cn("h-px w-full bg-current transition-transform", open && "translate-y-[3.5px] rotate-45")} />
                <span className={cn("h-px w-full bg-current transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
              </span>
              <span className="sr-only">{open ? "إغلاق القائمة" : "فتح القائمة"}</span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav id="mobile-nav" aria-label="قائمة الجوال" className="animate-pagein fixed inset-0 z-40 flex flex-col bg-charcoal pt-28 text-on-image lg:hidden">
          <ul className="container-site flex-1">
            {navLinks.map((l, i) => (
              <li key={l.to} className="border-b border-on-image/10">
                <Link to={l.to} className={cn("flex items-baseline gap-5 py-5 text-4xl font-bold", isActive(l.to) ? "text-on-image" : "text-on-image/55")}>
                  <span className="label-en text-on-image/40">0{i + 1}</span>{l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-site flex items-center justify-between pb-24 text-sm text-on-image/70">
            <a href={company.phoneHref} className="latin">{company.phone}</a>
            <Link to="/request-quote" className="border-b border-on-image/40 pb-1 font-semibold text-on-image">اطلب عرض سعر</Link>
          </div>
        </nav>
      )}
    </>
  );
}
