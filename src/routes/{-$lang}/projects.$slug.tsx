import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categoryLabel, formatArea, getProject, projects, relatedProjects } from "@/content/projects";
import { images } from "@/content/images";
import { ArrowLink, Breadcrumbs, CtaBand, IllustrativeBadge, Label, WhatsAppLink, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — سابقة أعمال بيتكو` : "المشروع غير موجود — بيتكو";
    const desc = p ? `${p.name} ضمن مشروعات بيتكو في ${categoryLabel(p.category)}${p.location ? ` — ${p.location}` : ""}.` : "سابقة أعمال بيتكو";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length]!;
  const prev = projects[(index - 1 + projects.length) % projects.length]!;
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const specs = [
    { ar: "التصنيف", v: categoryLabel(p.category) },
    p.location && { ar: "الموقع", v: p.location },
    p.areaM2 && { ar: "المساحة (وفق بيانات الشركة)", v: formatArea(p.areaM2) },
    { ar: "رقم المشروع", v: <span className="latin">{num(index)} / {projects.length}</span> },
  ].filter(Boolean) as { ar: string; v: React.ReactNode }[];

  return (
    <>
      <section className="container-site pt-28 md:pt-36">
        <Breadcrumbs items={[{ label: "سابقة أعمالنا", to: "/projects" }, { label: p.name }]} />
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
                  <dd className="text-left text-charcoal">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm leading-7 text-muted-foreground">
              تفاصيل نطاق الأعمال لهذا المشروع ستُضاف بعد اعتمادها من الشركة. الصور المعروضة توضيحية.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4">
              <Link to="/request-quote" className={btn.primary}>اطلب عرض سعر لمشروع مشابه</Link>
              <WhatsAppLink className="inline-flex items-center gap-2 text-sm text-charcoal/75 hover:text-charcoal" />
            </div>
          </div>
        </aside>
        <div className="md:col-span-8">
          <div className="animate-wipe relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[4/3]">
            <img src={images[p.image]} alt={`صورة توضيحية لمشروع ${p.name}`} width={1600} height={1200} className="animate-settle size-full object-cover" />
            <IllustrativeBadge />
          </div>
          <div className="mt-8">
            <ImageGallery items={p.gallery} title={p.name} />
          </div>
        </div>
      </div>

      <nav aria-label="التنقل بين المشروعات" className="container-site mt-28 grid grid-cols-2 border-y border-charcoal/10">
        <Link to="/projects/$slug" params={{ slug: prev.slug }} className="group border-l border-charcoal/10 py-10 pl-6">
          <p className="text-xs text-muted-foreground">المشروع السابق</p>
          <p className="mt-3 text-lg font-light text-charcoal/70 transition-colors group-hover:text-charcoal md:text-2xl">{prev.name}</p>
        </Link>
        <Link to="/projects/$slug" params={{ slug: next.slug }} className="group flex items-center justify-end gap-6 py-10 pr-6 text-left">
          <div>
            <p className="text-xs text-muted-foreground">المشروع التالي</p>
            <p className="mt-3 text-lg font-light text-charcoal/70 transition-colors group-hover:text-charcoal md:text-2xl"><ArrowLink>{next.name}</ArrowLink></p>
          </div>
          <img src={images[next.image]} alt="" aria-hidden className="hidden h-20 w-28 object-cover grayscale transition group-hover:grayscale-0 md:block" />
        </Link>
      </nav>

      <section className="container-site py-24 md:py-32">
        <Label n="—">Related</Label>
        <h2 className="mt-5 mb-12 text-2xl font-light text-charcoal">مشروعات ذات صلة</h2>
        <ProjectRow projects={relatedProjects(p)} />
      </section>
      <CtaBand />
    </>
  );
}
