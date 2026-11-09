import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categoryLabel, formatArea, getProject, projects, relatedProjects } from "@/content/projects";
import { images } from "@/content/images";
import { ArrowLink, Breadcrumbs, CtaBand, IllustrativeBadge, Label, Reveal, WhatsAppLink, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — سابقة أعمال بيتكو` : "المشروع غير موجود — بيتكو";
    const desc = p ? `${p.name} ضمن مشروعات بيتكو في ${categoryLabel(p.category)}${p.location ? ` — ${p.location}` : ""}.` : "سابقة أعمال بيتكو";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "article" }] };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length]!;
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const specs = [
    { k: "CATEGORY", ar: "التصنيف", v: categoryLabel(p.category) },
    p.location && { k: "LOCATION", ar: "الموقع", v: p.location },
    p.areaM2 && { k: "AREA", ar: "المساحة (وفق بيانات الشركة)", v: formatArea(p.areaM2) },
    { k: "INDEX", ar: "رقم المشروع", v: <span className="latin">{num(index)} / {projects.length}</span> },
  ].filter(Boolean) as { k: string; ar: string; v: React.ReactNode }[];

  return (
    <>
      <section className="relative flex h-[100svh] min-h-[620px] items-end overflow-hidden bg-charcoal text-on-image">
        <img src={images[p.image]} alt={`صورة توضيحية لمشروع ${p.name}`} width={1920} height={1080} className="animate-heroimg absolute inset-0 size-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <IllustrativeBadge className="top-28 bottom-auto left-5" />
        <div className="container-site relative pb-12 md:pb-16">
          <Breadcrumbs light items={[{ label: "سابقة أعمالنا", to: "/projects" }, { label: p.name }]} />
          <p className="label-en mt-10 text-on-image/60">PROJECT {num(index)} — {categoryLabel(p.category)}</p>
          <h1 className="display mt-6 max-w-6xl overflow-hidden pb-[0.12em]"><span className="animate-lineup block">{p.name}</span></h1>
        </div>
      </section>

      <section className="border-b border-charcoal/15">
        <dl className="container-site grid grid-cols-2 md:grid-cols-4">
          {specs.map((s) => (
            <div key={s.k} className="border-charcoal/15 py-8 md:border-l md:px-6 md:first:pr-0 md:last:border-l-0">
              <dt className="label-en text-muted-foreground">{s.k}</dt>
              <p className="mt-1 text-xs text-muted-foreground">{s.ar}</p>
              <dd className="mt-3 text-xl font-semibold text-charcoal">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <div className="md:col-span-3"><Label n="01">OVERVIEW</Label></div>
          <Reveal className="md:col-span-8 md:col-start-5">
            <p className="text-2xl leading-[1.8] text-charcoal md:text-3xl md:leading-[1.7]">
              يرد مشروع «{p.name}» ضمن سابقة أعمال بيتكو في فئة {categoryLabel(p.category)}
              {p.location ? `، ويقع في ${p.location}` : ""}.
              {p.areaM2 ? <span className="text-muted-foreground"> المساحة المدرجة في قائمة مشروعات الشركة هي {formatArea(p.areaM2)}، وهي بحاجة إلى تأكيد نطاق أعمال بيتكو الدقيق.</span> : null}
            </p>
            <div className="mt-14 border-t border-dashed border-charcoal/25 pt-8">
              <p className="label-en text-muted-foreground">SCOPE OF WORK</p>
              <p className="mt-3 text-muted-foreground">سيتم إضافة تفاصيل نطاق الأعمال المؤكدة لهذا المشروع قريبًا.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between border-b border-charcoal/15 pb-5">
            <Label n="02">GALLERY</Label>
            <p className="text-sm text-muted-foreground">جميع الصور توضيحية — اضغط للتكبير</p>
          </div>
          <ImageGallery items={p.gallery} title={p.name} />
        </div>
      </section>

      <section className="bg-sage py-20">
        <div className="container-site grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="display-md text-charcoal md:col-span-7">تخطط لمشروع مشابه؟</h2>
          <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
            <Link to="/request-quote" className={btn.primary}>اطلب استشارة لمشروع مشابه</Link>
            <WhatsAppLink className="inline-flex items-center gap-2 text-charcoal hover:underline" />
          </div>
        </div>
      </section>

      <Link to="/projects/$slug" params={{ slug: next.slug }} className="group relative block overflow-hidden bg-charcoal text-on-image">
        <img src={images[next.image]} alt="" loading="lazy" width={1920} height={1080} className="absolute inset-0 size-full object-cover opacity-35 transition-all duration-[1200ms] group-hover:scale-105 group-hover:opacity-55" />
        <div className="container-site relative py-24 md:py-36">
          <p className="label-en text-on-image/60">NEXT PROJECT — {num((index + 1) % projects.length)}</p>
          <p className="display mt-6">{next.name}</p>
          <div className="mt-10"><ArrowLink light className="text-xl">المشروع التالي</ArrowLink></div>
        </div>
      </Link>

      <section className="py-24 md:py-36">
        <div className="container-site">
          <div className="mb-14 border-b border-charcoal/15 pb-5"><Label n="03">RELATED WORKS</Label></div>
          <ProjectRow projects={relatedProjects(p)} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
