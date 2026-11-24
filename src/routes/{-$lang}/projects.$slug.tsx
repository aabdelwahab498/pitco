import {images as staticImages} from "@/content/images";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getContent, useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import {useImages} from "@/content/cms-context";
import {publishedContentOptions} from "@/lib/published-content";
import { ArrowLink, Breadcrumbs, CtaBand, Label, WhatsAppLink, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/projects/$slug")({
  loader: async ({ params,context }) => {
    const cms=await context.queryClient.ensureQueryData(publishedContentOptions);
    if (!getContent("ar",cms).getProject(params.slug)) throw notFound();
    return { slug: params.slug,cms };
  },
  head: ({ params,loaderData }) => {
    const locale = toLocale(params.lang);
    const t = getT(locale,loaderData?.cms);
    const c = getContent(locale,loaderData?.cms);
    const p = c.getProject(params.slug);
    return seo({
      lang: params.lang,
      path: `/projects/${params.slug}`,
      title: p ? t.projects.detailTitle(p.name) : t.projects.notFoundTitle,
      description: p ? t.projects.detailDescription(p.name, c.categoryLabel(p.category), p.location) : t.projects.metaDescription,
      type: "article",
      image:p ? loaderData?.cms.media?.[p.image] ?? staticImages[p.image] ?? p.image : "",
    });
  },
  component: ProjectPage,
});

function ProjectPage() {
  const images=useImages();
  const t = useT();
  const { slug } = Route.useLoaderData();
  const { getProject, projects, categoryLabel, formatArea, relatedProjects } = useContent();
  const p = getProject(slug);
  if(!p)throw notFound();
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length] ?? p;
  const prev = projects[(index - 1 + projects.length) % projects.length] ?? p;
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const specs = [
    { ar: t.projects.category, v: categoryLabel(p.category) },
    p.location && { ar: t.projects.location, v: p.location },
    p.areaM2 && { ar: t.projects.area, v: formatArea(p.areaM2) },
    { ar: t.projects.projectNumber, v: <span className="latin">{num(index)} / {projects.length}</span> },
  ].filter(Boolean) as { ar: string; v: React.ReactNode }[];

  return (
    <>
      <section className="container-site pt-28 md:pt-36">
        <Breadcrumbs items={[{ label: t.projects.portfolio, to: "/projects" }, { label: p.name }]} />
      </section>

      <div className="container-site mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
        <aside className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Label n={num(index)}>Project</Label>
            <h1 className="mt-5 overflow-hidden pb-[0.12em] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.3] font-extralight text-charcoal"><span className="animate-lineup block">{p.name}</span></h1>
            <dl className="mt-10 border-t border-charcoal/10">
              {specs.map((s) => (
                <div key={s.ar} className="flex justify-between gap-6 border-b border-charcoal/10 py-3.5 text-sm">
                  <dt className="text-muted-foreground">{s.ar}</dt>
                  <dd className="text-end text-charcoal">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm leading-7 text-muted-foreground">
              {t.projects.scopeNotice}
            </p>
            <div className="mt-10 flex flex-col items-start gap-4">
              <Link to="/request-quote" className={btn.primary}>{t.projects.requestSimilar}</Link>
              <WhatsAppLink className="inline-flex items-center gap-2 text-sm text-charcoal/75 hover:text-charcoal" />
            </div>
          </div>
        </aside>
        <div className="md:col-span-8">
          <div className="animate-wipe relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[4/3]">
            <img src={images[p.image]} alt={t.projects.projectImage(p.name)} width={1600} height={1200} className="animate-settle size-full object-cover" />
          </div>
          <div className="mt-8">
            <ImageGallery items={p.gallery} title={p.name} />
          </div>
        </div>
      </div>

      <nav aria-label={t.projects.projectNavigation} className="container-site mt-28 grid grid-cols-2 border-y border-charcoal/10">
        <Link to="/projects/$slug" params={{ slug: prev.slug }} className="group border-e border-charcoal/10 py-10 pe-6">
          <p className="text-xs text-muted-foreground">{t.projects.previousProject}</p>
          <p className="mt-3 text-lg font-light text-charcoal/70 transition-colors group-hover:text-charcoal md:text-2xl">{prev.name}</p>
        </Link>
        <Link to="/projects/$slug" params={{ slug: next.slug }} className="group flex items-center justify-end gap-6 py-10 ps-6 text-end">
          <div>
            <p className="text-xs text-muted-foreground">{t.projects.nextProject}</p>
            <p className="mt-3 text-lg font-light text-charcoal/70 transition-colors group-hover:text-charcoal md:text-2xl"><ArrowLink>{next.name}</ArrowLink></p>
          </div>
          <img src={images[next.image]} alt="" aria-hidden className="hidden h-20 w-28 object-cover grayscale transition group-hover:grayscale-0 md:block" />
        </Link>
      </nav>

      <section className="container-site py-24 md:py-32">
        <Label n="—">Related</Label>
        <h2 className="mt-5 mb-12 text-2xl font-light text-charcoal">{t.projects.relatedProjects}</h2>
        <ProjectRow projects={relatedProjects(p)} />
      </section>
      <CtaBand />
    </>
  );
}
