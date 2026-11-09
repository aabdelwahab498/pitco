import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, MessageCircle } from "lucide-react";
import logoAsset from "@/assets/pitco-logo.png.asset.json";
import { company } from "@/content/company";
import { cn } from "@/lib/utils";

/** Swap `src` for an official transparent SVG later. Keep on light surfaces. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="شعار بيتكو PITCO"
      width={500}
      height={500}
      className={cn("aspect-square bg-sage object-contain", className)}
    />
  );
}

export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string | undefined; delay?: number; as?: "div" | "li" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e?.isIntersecting) {
          el.dataset["visible"] = "true";
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function IllustrativeBadge({ className }: { className?: string }) {
  return (
    <span className={cn("pointer-events-none absolute bottom-3 left-3 z-10 bg-charcoal/60 px-2 py-1 text-[11px] text-on-image backdrop-blur-sm", className)}>
      صورة توضيحية
    </span>
  );
}

/** Tiny editorial label like "01 / SELECTED WORKS". */
export function Label({ n, children, className, light }: { n?: string | undefined; children: ReactNode; className?: string; light?: boolean | undefined }) {
  return (
    <p className={cn("label-en flex items-center gap-3", light ? "text-on-image/60" : "text-leaf", className)}>
      {n && <span>{n}</span>}
      {n && <span className="h-px w-8 bg-current opacity-60" />}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({ eyebrow, label, n, title, intro, className, light }: { eyebrow?: string; label?: string; n?: string; title: ReactNode; intro?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {label ? <Label n={n} light={light}>{label}</Label> : eyebrow && <p className={cn("text-sm font-medium", light ? "text-on-image/60" : "text-leaf")}>{eyebrow}</p>}
      <h2 className={cn("display-md mt-6", light ? "text-on-image" : "text-charcoal")}>{title}</h2>
      {intro && <p className={cn("mt-6 max-w-xl text-lg leading-8", light ? "text-on-image/70" : "text-muted-foreground")}>{intro}</p>}
    </div>
  );
}

const btnBase = "group inline-flex items-center justify-center gap-3 px-7 py-4 text-[15px] font-semibold transition-all duration-300";
export const btn = {
  primary: cn(btnBase, "bg-charcoal text-on-image hover:bg-forest"),
  light: cn(btnBase, "bg-on-image text-charcoal hover:bg-sage"),
  outline: cn(btnBase, "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-on-image"),
  ghostLight: cn(btnBase, "border border-on-image/35 text-on-image hover:bg-on-image hover:text-charcoal"),
};

/** Large underlined text link with arrow — the editorial CTA style. */
export function ArrowLink({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <span className={cn("group/al inline-flex items-center gap-3 border-b pb-2 font-semibold transition-colors", light ? "border-on-image/40 text-on-image hover:border-on-image" : "border-charcoal/30 text-charcoal hover:border-charcoal", className)}>
      {children}
      <ArrowUpLeft className="size-[0.9em] transition-transform duration-500 group-hover/al:-translate-x-1 group-hover/al:-translate-y-1" aria-hidden />
    </span>
  );
}

export function WhatsAppLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle className="size-4" aria-hidden />
      {children ?? "تواصل عبر واتساب"}
    </a>
  );
}

export function PageHero({ eyebrow, label, title, intro, image, crumbs, aside }: { eyebrow: string; label?: string; title: ReactNode; intro?: ReactNode; image?: string; crumbs?: { label: string; to?: string }[]; aside?: ReactNode }) {
  if (image) {
    return (
      <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-charcoal text-on-image">
        <img src={image} alt="" className="animate-heroimg absolute inset-0 size-full object-cover" width={1920} height={1080} />
        <div className="hero-overlay absolute inset-0" />
        <IllustrativeBadge className="top-24 bottom-auto left-5" />
        <div className="container-site relative pt-36 pb-14 md:pb-20">
          {crumbs && <Breadcrumbs items={crumbs} light />}
          <Label light className="mt-8">{label ?? eyebrow}</Label>
          <h1 className="display mt-6 max-w-6xl overflow-hidden pb-[0.12em]"><span className="animate-lineup block">{title}</span></h1>
          {intro && <p className="mt-8 max-w-xl text-lg leading-8 text-on-image/75">{intro}</p>}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      <div className="container-site">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="mt-10 flex items-center justify-between gap-6 border-b border-charcoal/15 pb-5">
          <Label>{label ?? eyebrow}</Label>
          <p className="text-sm text-muted-foreground">{eyebrow}</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <h1 className="display overflow-hidden text-charcoal md:col-span-9"><span className="animate-lineup block">{title}</span></h1>
          <div className="md:col-span-3">
            {intro && <p className="text-base leading-7 text-muted-foreground">{intro}</p>}
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items, light }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="مسار التنقل" className={cn("text-sm", light ? "text-on-image/65" : "text-muted-foreground")}>
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link to="/" className="hover:underline">الرئيسية</Link></li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {c.to ? <a href={c.to} className="hover:underline">{c.label}</a> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CtaBand({ title = "لنصنع مشروعًا يستحق أن يُرى.", text = "شاركنا تفاصيل مشروعك، ودع فريق بيتكو يساعدك في تحديد الحلول المناسبة." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-on-image">
      <div className="container-site py-24 md:py-36">
        <div className="flex items-center justify-between border-b border-on-image/15 pb-5">
          <Label light n="—">START A PROJECT</Label>
          <p className="label-en text-on-image/50">PITCO / EST. 1997</p>
        </div>
        <Reveal>
          <h2 className="display mt-14 max-w-6xl">{title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <Link to="/request-quote" className="md:col-span-8">
            <ArrowLink light className="text-3xl md:text-6xl">ابدأ مشروعك معنا</ArrowLink>
          </Link>
          <div className="md:col-span-4">
            <p className="leading-7 text-on-image/60">{text}</p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm">
              <WhatsAppLink className="inline-flex items-center gap-2 text-on-image/80 hover:text-on-image" />
              <a href={company.phoneHref} className="latin text-on-image/80 hover:text-on-image">{company.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
