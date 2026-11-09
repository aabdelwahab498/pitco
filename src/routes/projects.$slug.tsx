import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, FileClock } from "lucide-react";
import { categoryLabel, formatArea, getProject, relatedProjects } from "@/content/projects";
import { images } from "@/content/images";
import { Breadcrumbs, CtaBand, IllustrativeBadge, Reveal, SectionHeading, WhatsAppLink, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectGrid } from "@/components/site/projects";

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
  const facts = [
    { k: "التصنيف", v: categoryLabel(p.category) },
    p.location && { k: "الموقع", v: p.location },
    p.areaM2 && { k: "المساحة (وفق بيانات الشركة)", v: <span className="latin">{formatArea(p.areaM2)}</span> },
  ].filter(Boolean) as { k: string; v: React.ReactNode }[];

  return (
    <>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden text-on-image">
        <img src={images[p.image]} alt={`صورة توضيحية لمشروع ${p.name}`} width={1280} height={960} className="absolute inset-0 size-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <IllustrativeBadge className="bottom-4 left-4" />
        <div className="container-site relative pt-36 pb-16">
          <Breadcrumbs light items={[{ label: "سابقة أعمالنا", to: "/projects" }, { label: p.name }]} />
          <span className="eyebrow mt-6 text-sage">{categoryLabel(p.category)}</span>
          <h1 className="mt-4 max-w-4xl animate-rise text-4xl font-bold md:text-6xl md:leading-[1.2]">{p.name}</h1>
        </div>
      </section>

      <section className="border-b">
        <div className="container-site grid sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.k} className="border-b py-8 sm:border-b-0 sm:border-l sm:pr-6 sm:first:pr-0 sm:last:border-l-0">
              <p className="text-sm text-muted-foreground">{f.k}</p>
              <p className="mt-2 text-xl font-semibold text-forest">{f.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <SectionHeading eyebrow="عن المشروع" title="بيانات المشروع" />
            <p className="mt-6 text-lg leading-9 text-muted-foreground">
              يرد مشروع «{p.name}» ضمن سابقة أعمال بيتكو في فئة {categoryLabel(p.category)}
              {p.location ? `، ويقع في ${p.location}` : ""}.
              {p.areaM2 ? ` المساحة المدرجة في قائمة مشروعات الشركة هي ${formatArea(p.areaM2)}، وهي بحاجة إلى تأكيد نطاق أعمال بيتكو الدقيق.` : ""}
            </p>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={100}>
            <div className="rounded-sm border border-dashed bg-sage/50 p-7">
              <FileClock className="size-6 text-leaf" aria-hidden />
              <h3 className="mt-4 font-bold text-forest">نطاق الأعمال</h3>
              <p className="mt-2 leading-7 text-muted-foreground">سيتم إضافة تفاصيل نطاق الأعمال المؤكدة لهذا المشروع قريبًا.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-forest">معرض الصور</h2>
            <p className="text-sm text-muted-foreground">جميع الصور توضيحية</p>
          </div>
          <ImageGallery items={p.gallery} title={p.name} />
        </div>
      </section>

      <section className="bg-sage py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-forest md:text-3xl">تخطط لمشروع مشابه؟</h2>
            <p className="mt-2 text-muted-foreground">احجز استشارة مع فريق بيتكو لمناقشة متطلبات مشروعك.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/request-quote" className={btn.primary}>اطلب استشارة لمشروع مشابه <ArrowLeft className="size-4" aria-hidden /></Link>
            <WhatsAppLink className={btn.outline} />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading eyebrow="استكشف المزيد" title="مشروعات ذات صلة" />
          <div className="mt-12"><ProjectGrid projects={relatedProjects(p)} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
