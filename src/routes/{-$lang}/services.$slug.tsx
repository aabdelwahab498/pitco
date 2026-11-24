import {images as staticImages} from "@/content/images";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getContent, useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { ArrowLeft } from "lucide-react";
import {useImages} from "@/content/cms-context";
import {publishedContentOptions} from "@/lib/published-content";
import { CtaBand, PageHero, Reveal, SectionHeading, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/services/$slug")({
  loader: async ({ params,context }) => {
    const cms=await context.queryClient.ensureQueryData(publishedContentOptions);
    if (!getContent("ar",cms).getService(params.slug)) throw notFound();
    return { slug: params.slug,cms };
  },
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData?.cms);
    const s = getContent(toLocale(params.lang),loaderData?.cms).getService(params.slug);
    return seo({ lang: params.lang, path: `/services/${params.slug}`, title: s ? t.services.serviceTitle(s.title) : t.services.notFoundTitle, description: s?.short ?? t.services.fallbackDescription, image:s ? loaderData?.cms.media?.[s.image] ?? staticImages[s.image] ?? s.image : "" });
  },
  component: ServicePage,
});

function ServicePage() {
  const images=useImages();
  const t = useT();
  const { slug } = Route.useLoaderData();
  const { getService, projects } = useContent();
  const s = getService(slug);
  if(!s)throw notFound();
  const related = projects.filter((p) => s.relatedCategories.includes(p.category)).slice(0, 3);
  return (
    <>
      <PageHero image={images[s.image] ?? ""} eyebrow={t.services.label} title={s.title} intro={s.short} crumbs={[{ label: t.services.label, to: "/services" }, { label: s.title }]} />
      <section className="py-24 md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <SectionHeading eyebrow={t.services.overview} title={t.services.offering} />
            <p className="mt-6 text-lg leading-9 text-muted-foreground">{s.intro}</p>
            <Link to="/request-quote" search={{ service: s.slug }} className={`${btn.primary} mt-9`}>{t.services.requestServiceQuote} <ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden /></Link>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={100}>
            <h3 className="text-sm font-semibold text-leaf">{t.services.scope}</h3>
            <ul className="mt-4 divide-y border-y">
              {s.capabilities.map((c, i) => (
                <li key={c} className="flex items-center gap-5 py-5 text-lg text-charcoal"><span className="latin text-sm text-muted-foreground">0{i + 1}</span>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="bg-sage py-24">
        <div className="container-site">
          <ImageGallery items={s.gallery} title={s.title} />
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading eyebrow={t.services.relatedProjects} title={t.services.portfolio} />
          <div className="mt-12"><ProjectRow projects={related} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
