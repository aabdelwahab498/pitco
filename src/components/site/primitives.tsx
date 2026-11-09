import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";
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
      className={cn("aspect-square rounded-sm bg-sage object-contain", className)}
    />
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string | undefined; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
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
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function IllustrativeBadge({ className }: { className?: string }) {
  return (
    <span className={cn("pointer-events-none absolute bottom-3 left-3 rounded-sm bg-overlay/70 px-2 py-1 text-[11px] text-on-image backdrop-blur-sm", className)}>
      صورة توضيحية
    </span>
  );
}

export function SectionHeading({ eyebrow, title, intro, className, light }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <span className={cn("eyebrow", light && "text-sage")}>{eyebrow}</span>}
      <h2 className={cn("mt-4 text-3xl font-bold md:text-[2.6rem] md:leading-[1.25]", light ? "text-deep-foreground" : "text-forest")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-lg leading-8", light ? "text-deep-foreground/80" : "text-muted-foreground")}>{intro}</p>}
    </div>
  );
}

const btnBase = "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 focus-visible:outline-2";
export const btn = {
  primary: cn(btnBase, "bg-forest text-primary-foreground hover:bg-deep"),
  light: cn(btnBase, "bg-on-image text-forest hover:bg-sage"),
  outline: cn(btnBase, "border border-forest/30 text-forest hover:border-forest hover:bg-sage"),
  ghostLight: cn(btnBase, "border border-on-image/40 text-on-image hover:bg-on-image/10"),
};

export function WhatsAppLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle className="size-4" aria-hidden />
      {children ?? "تواصل عبر واتساب"}
    </a>
  );
}

export function PageHero({ eyebrow, title, intro, image, crumbs }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image?: string; crumbs?: { label: string; to?: string }[] }) {
  return (
    <section className={cn("relative overflow-hidden", image ? "min-h-[62vh] pt-40 pb-16 text-on-image" : "bg-sage pt-40 pb-20")}>
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" width={1920} height={1080} />
          <div className="hero-overlay absolute inset-0" />
          <IllustrativeBadge className="top-24 bottom-auto left-4" />
        </>
      )}
      <div className="container-site relative">
        {crumbs && <Breadcrumbs items={crumbs} light={!!image} />}
        <span className={cn("eyebrow mt-6", image && "text-sage")}>{eyebrow}</span>
        <h1 className={cn("mt-5 max-w-4xl animate-rise text-4xl font-bold md:text-6xl md:leading-[1.2]", !image && "text-forest")}>{title}</h1>
        {intro && <p className={cn("mt-6 max-w-2xl text-lg leading-8", image ? "text-on-image/85" : "text-muted-foreground")}>{intro}</p>}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items, light }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="مسار التنقل" className={cn("text-sm", light ? "text-on-image/75" : "text-muted-foreground")}>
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

export function CtaBand({ title = "مشروعك القادم يستحق خبرة تليق به", text = "شاركنا تفاصيل مشروعك، ودع فريق بيتكو يساعدك في تحديد الحلول المناسبة." }: { title?: string; text?: string }) {
  return (
    <section className="bg-deep text-deep-foreground">
      <div className="container-site grid gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
        <Reveal>
          <span className="eyebrow text-sage">ابدأ مشروعك</span>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl md:leading-[1.25]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-deep-foreground/75">{text}</p>
        </Reveal>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link to="/request-quote" className={btn.light}>
            اطلب عرض سعر <ArrowLeft className="size-4" aria-hidden />
          </Link>
          <WhatsAppLink className={btn.ghostLight} />
        </div>
      </div>
    </section>
  );
}
