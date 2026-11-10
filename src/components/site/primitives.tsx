import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpLeft, MessageCircle } from "lucide-react";
import logoAsset from "@/assets/pitco-logo-transparent.png.asset.json";
import { useContent } from "@/content";
import { useT } from "@/i18n";
import { LLink, type AppPath } from "@/i18n/LLink";
import { cn } from "@/lib/utils";

/** Swap `src` for an official transparent SVG later. Keep on light surfaces. */
export function Logo({ className }: { className?: string }) {
  const t = useT();
  return (
    <img
      src={logoAsset.url}
      alt={t.common.logoAlt}
      width={500}
      height={500}
      className={cn("aspect-square object-contain mix-blend-multiply dark:mix-blend-normal dark:brightness-0 dark:invert", className)}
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
  const t = useT();
  return (
    <span className={cn("pointer-events-none absolute bottom-3 end-3 z-10 bg-background/85 px-2 py-0.5 text-[10px] tracking-wide text-charcoal/70", className)}>
      {t.common.illustrative}
    </span>
  );
}

/** Tiny index label, e.g. "01 — Works". */
export function Label({ n, children, className, light }: { n?: string | undefined; children: ReactNode; className?: string; light?: boolean | undefined }) {
  return (
    <p className={cn("label-en flex items-center gap-3", light ? "text-on-image/60" : "text-muted-foreground", className)}>
      {n && <span className="text-leaf">{n}</span>}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({ eyebrow, label, n, title, intro, className, light }: { eyebrow?: string; label?: string; n?: string; title: ReactNode; intro?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {label ? <Label n={n} light={light}>{label}</Label> : eyebrow && <p className={cn("text-sm", light ? "text-on-image/60" : "text-leaf")}>{eyebrow}</p>}
      <h2 className={cn("display-md mt-5", light ? "text-on-image" : "text-charcoal")}>{title}</h2>
      {intro && <p className={cn("mt-6 max-w-xl text-base leading-8", light ? "text-on-image/70" : "text-muted-foreground")}>{intro}</p>}
    </div>
  );
}

const btnBase = "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm transition-colors duration-300";
export const btn = {
  primary: cn(btnBase, "bg-forest text-primary-foreground hover:bg-deep hover:text-on-image"),
  light: cn(btnBase, "bg-on-image text-deep hover:bg-stone dark:hover:bg-on-image/85"),
  outline: cn(btnBase, "border border-charcoal/20 text-charcoal hover:border-charcoal"),
  ghostLight: cn(btnBase, "border border-on-image/35 text-on-image hover:bg-on-image hover:text-deep"),
};

export function ArrowLink({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <span className={cn("group/al inline-flex items-center gap-3 transition-colors", light ? "text-on-image" : "text-charcoal", className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-right-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover/al:bg-[length:100%_1px]">{children}</span>
      <ArrowUpLeft className="size-[0.8em] transition-transform duration-500 group-hover/al:-translate-x-1 group-hover/al:-translate-y-1 ltr:-scale-x-100 ltr:group-hover/al:translate-x-1" aria-hidden />
    </span>
  );
}

export function WhatsAppLink({ className, children }: { className?: string; children?: ReactNode }) {
  const t = useT();
  const { company } = useContent();
  return (
    <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle className="size-4" aria-hidden />
      {children ?? t.common.whatsappCta}
    </a>
  );
}

/** Quiet page opening: small index line, light oversized title, optional framed image that wipes in. */
export function PageHero({ eyebrow, label, title, intro, image, crumbs, aside }: { eyebrow: string; label?: string; title: ReactNode; intro?: ReactNode; image?: string; crumbs?: Crumb[]; aside?: ReactNode }) {
  return (
    <section className="pt-32 md:pt-40">
      <div className="container-site">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Label>{label ?? eyebrow}</Label>
            <p className="mt-2 text-sm text-muted-foreground">{eyebrow}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="display-md overflow-hidden pb-[0.12em] text-charcoal md:text-[clamp(2.5rem,5.4vw,5.25rem)]"><span className="animate-lineup block">{title}</span></h1>
            {intro && <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground">{intro}</p>}
            {aside}
          </div>
        </div>
      </div>
      {image && (
        <div className="container-site mt-16 md:mt-24">
          <div className="animate-wipe relative aspect-[16/9] overflow-hidden bg-muted md:aspect-[21/9]">
            <img src={image} alt="" className="animate-settle size-full object-cover" width={1920} height={1080} />
            <IllustrativeBadge />
          </div>
        </div>
      )}
    </section>
  );
}

export type Crumb = { label: string; to?: AppPath };

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const t = useT();
  return (
    <nav aria-label={t.common.breadcrumbs} className={cn("text-sm", light ? "text-on-image/65" : "text-muted-foreground")}>
      <ol className="flex flex-wrap items-center gap-2">
        <li><LLink to="/" className="hover:underline">{t.common.home}</LLink></li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {c.to ? <LLink to={c.to} className="hover:underline">{c.label}</LLink> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const t = useT();
  const { company } = useContent();
  return (
    <section className="border-t border-charcoal/10">
      <div className="container-site grid gap-12 py-24 md:grid-cols-12 md:py-36">
        <div className="md:col-span-3"><Label n="↗">{t.common.startProjectLabel}</Label></div>
        <div className="md:col-span-9">
          <Reveal><h2 className="display-md max-w-4xl text-charcoal">{title ?? t.common.ctaTitle}</h2></Reveal>
          <p className="mt-6 max-w-lg leading-8 text-muted-foreground">{text ?? t.common.ctaText}</p>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
            <LLink to="/request-quote" className={btn.primary}>{t.common.requestQuote} <ArrowUpLeft className="size-4 ltr:-scale-x-100" aria-hidden /></LLink>
            <WhatsAppLink className="inline-flex items-center gap-2 text-sm text-charcoal/80 hover:text-charcoal" />
            <a href={company.phoneHref} className="latin text-sm text-charcoal/80 hover:text-charcoal">{company.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
