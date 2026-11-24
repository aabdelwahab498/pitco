import {publishedContentOptions} from "@/lib/published-content";
import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { ArrowLeft, MessageCircle } from "lucide-react";
import {useImages} from "@/content/cms-context";
import { btn, CtaBand, PageHero, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$lang}/services/")({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    return seo({ lang: params.lang, path: "/services", title: t.services.metaTitle, description: t.services.metaDescription });
  },
  component: Services,
});

function Services() {
  const images=useImages();
  const t = useT();
  const { services } = useContent();
  return (
    <>
      <PageHero
        eyebrow={t.services.label}
        title={t.services.heroTitle}
        intro={t.services.heroIntro}
        crumbs={[{ label: t.services.label }]}
        aside={
          <div className="mt-10 border-t border-charcoal/15 pt-8">
            <h2 className="max-w-2xl text-xl font-medium leading-relaxed text-charcoal md:text-2xl">{t.services.estimateTitle}</h2>
            <p className="mt-3 max-w-xl leading-8 text-muted-foreground">{t.services.estimateIntro}</p>
            <Link to="/request-quote" className={cn(btn.primary, "mt-6 max-w-full")}>
              <MessageCircle className="size-4 shrink-0" aria-hidden />
              {t.services.estimateCta}
            </Link>
          </div>
        }
      />
      <section className="py-24 md:py-32">
        <div className="container-site space-y-24 md:space-y-32">
          {services.map((s, i) => (
            <Reveal key={s.slug} className="grid items-center gap-10 md:grid-cols-12">
              <div className={cn("relative aspect-[4/3] overflow-hidden rounded-sm md:col-span-7", i % 2 && "md:order-2")}>
                <img src={images[s.image]} alt={`${t.common.illustrative} — ${s.title}`} loading="lazy" width={1280} height={960} className="size-full object-cover" />
              </div>
              <div className={cn("md:col-span-5", i % 2 ? "md:order-1" : "")}>
                <p className="latin text-sm text-leaf">0{i + 1}</p>
                <h2 className="mt-3 text-3xl font-bold text-forest md:text-4xl">{s.title}</h2>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">{s.intro}</p>
                <ul className="mt-6 space-y-2 border-t pt-6">
                  {s.capabilities.map((c) => <li key={c} className="flex items-center gap-3 text-charcoal"><span className="h-px w-4 bg-leaf" />{c}</li>)}
                </ul>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-8 inline-flex items-center gap-2 font-semibold text-forest hover:underline">{t.services.details} <ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title={t.services.estimateTitle} text={t.services.estimateIntro} />
    </>
  );
}
