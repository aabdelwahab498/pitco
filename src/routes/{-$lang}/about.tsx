import {publishedContentOptions} from "@/lib/published-content";
import { CountUp } from "@/components/site/CountUp";
import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { ArrowLeft } from "lucide-react";
import {images as staticImages} from "@/content/images";
import {useImages} from "@/content/cms-context";
import { CtaBand, PageHero, Reveal, SectionHeading } from "@/components/site/primitives";
import { ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/about")({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    return seo({ lang: params.lang, path: "/about", title: t.about.metaTitle, description: t.about.metaDescription, image:loaderData?.media?.["landscape"] ?? staticImages["landscape"] ?? "" });
  },
  component: About,
});

function About() {
  const images=useImages();
  const t = useT();
  const { company, stats, services, projects } = useContent();
  return (
    <>
      <PageHero image={images["landscape"] ?? ""} eyebrow={t.about.label} title={t.about.heroTitle} intro={company.name} crumbs={[{ label: t.about.label }]} />

      <section className="py-24 md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <SectionHeading eyebrow={t.about.storyLabel} title={t.about.storyTitle} />
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-9 text-muted-foreground md:col-span-7" delay={100}>
            <p>{t.about.founding(company.name)}</p>
            <p>{t.about.portfolio}</p>
            <p>{t.about.audiences}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y bg-background">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-e py-12 ps-6 last:border-e-0">
              <p className="latin text-start text-5xl font-semibold text-forest"><CountUp value={s.value} /></p>
              <p className="mt-3 text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sage py-24 md:py-32">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{t.about.leadership}</span>
            <h2 className="mt-4 text-4xl font-bold text-forest">{company.chairman.name}</h2>
            <p className="mt-3 text-lg text-muted-foreground">{company.chairman.title}</p>
            <p className="mt-6 max-w-lg leading-8 text-muted-foreground">{t.about.leadershipText(company.chairman.name)}</p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="relative border-s-2 border-forest/20 ps-8">
              <li className="relative pb-10">
                <span className="absolute top-1.5 -start-[41px] size-4 rounded-full bg-forest" />
                <p className="latin text-3xl font-semibold text-forest">1997</p>
                <p className="mt-2 text-muted-foreground">{t.about.foundingMilestone}</p>
              </li>
              <li className="relative">
                <span className="absolute top-1.5 -start-[41px] size-4 rounded-full border-2 border-forest bg-sage" />
                <p className="text-3xl font-semibold text-forest">{t.about.today}</p>
                <p className="mt-2 text-muted-foreground">{t.about.todayMilestone}</p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading eyebrow={t.about.expertise} title={t.about.specialisms} />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {services.map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <img src={images[s.image]} alt={`${t.common.illustrative} — ${s.title}`} loading="lazy" width={1280} height={960} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 flex items-center justify-between text-lg font-bold text-charcoal group-hover:text-forest">{s.title}<ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden /></h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site">
          <SectionHeading eyebrow={t.about.workLabel} title={t.about.selectedProjects} />
          <div className="mt-12"><ProjectRow projects={projects.filter((p) => p.featured).slice(0, 3)} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
