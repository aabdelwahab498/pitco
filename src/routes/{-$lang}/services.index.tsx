import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { services } from "@/content/services";
import { images } from "@/content/images";
import { CtaBand, IllustrativeBadge, PageHero, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$lang}/services/")({
  head: () => ({
    meta: [
      { title: "خدماتنا — مقاولات، حمامات سباحة، لاندسكيب وري | بيتكو" },
      { name: "description", content: "خدمات بيتكو: المقاولات العامة والتشطيبات، حمامات السباحة، اللاندسكيب وشبكات الري، الزراعات والملاعب الرياضية." },
      { property: "og:title", content: "خدمات بيتكو PITCO" },
      { property: "og:description", content: "أربعة تخصصات هندسية متكاملة لمشروعات الأفراد والمؤسسات." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="خدماتنا" title="حلول متكاملة من الأساس حتى آخر لمسة خضراء" intro="أربعة تخصصات رئيسية نقدمها للمطورين والمنشآت وأصحاب الفيلات." crumbs={[{ label: "خدماتنا" }]} />
      <section className="py-24 md:py-32">
        <div className="container-site space-y-24 md:space-y-32">
          {services.map((s, i) => (
            <Reveal key={s.slug} className="grid items-center gap-10 md:grid-cols-12">
              <div className={cn("relative aspect-[4/3] overflow-hidden rounded-sm md:col-span-7", i % 2 && "md:order-2")}>
                <img src={images[s.image]} alt={`صورة توضيحية — ${s.title}`} loading="lazy" width={1280} height={960} className="size-full object-cover" />
                <IllustrativeBadge />
              </div>
              <div className={cn("md:col-span-5", i % 2 ? "md:order-1" : "")}>
                <p className="latin text-sm text-leaf">0{i + 1}</p>
                <h2 className="mt-3 text-3xl font-bold text-forest md:text-4xl">{s.title}</h2>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">{s.intro}</p>
                <ul className="mt-6 space-y-2 border-t pt-6">
                  {s.capabilities.map((c) => <li key={c} className="flex items-center gap-3 text-charcoal"><span className="h-px w-4 bg-leaf" />{c}</li>)}
                </ul>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-8 inline-flex items-center gap-2 font-semibold text-forest hover:underline">تفاصيل الخدمة <ArrowLeft className="size-4" aria-hidden /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
