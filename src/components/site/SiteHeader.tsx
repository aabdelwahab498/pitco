import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { company, navLinks } from "@/content/company";
import { Logo, btn } from "./primitives";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const darkHero = pathname === "/" || pathname === "/about" || /^\/(services|projects)\/[^/]+/.test(pathname);
  const solid = scrolled || open || !darkHero;
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", solid ? "border-b bg-background/95 backdrop-blur-md" : "bg-transparent")}>
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3" aria-label="بيتكو — الصفحة الرئيسية">
          <Logo className="size-14 shadow-sm" />
        </Link>
        <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={cn(
                    "relative px-3.5 py-2 text-[15px] font-medium transition-colors",
                    solid ? "text-charcoal hover:text-forest" : "text-on-image/90 hover:text-on-image",
                    isActive(l.to) && (solid ? "text-forest" : "text-on-image"),
                  )}
                  aria-current={isActive(l.to) ? "page" : undefined}
                >
                  {l.label}
                  {isActive(l.to) && <span className={cn("absolute inset-x-3.5 -bottom-0.5 h-px", solid ? "bg-forest" : "bg-on-image")} />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={company.phoneHref} className={cn("hidden items-center gap-2 px-3 text-sm font-medium xl:flex", solid ? "text-forest" : "text-on-image")}>
            <Phone className="size-4" aria-hidden />
            <span className="latin">{company.phone}</span>
          </a>
          <Link to="/request-quote" className={cn(solid ? btn.primary : btn.light, "hidden px-5 py-2.5 sm:inline-flex")}>
            اطلب عرض سعر
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn("rounded-sm p-2 lg:hidden", solid ? "text-forest" : "text-on-image")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="قائمة الجوال" className="border-t bg-background lg:hidden">
          <ul className="container-site py-4">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={cn("block border-b py-4 text-lg", isActive(l.to) ? "font-semibold text-forest" : "text-charcoal")}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <Link to="/request-quote" className={cn(btn.primary, "w-full")}>اطلب عرض سعر</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
