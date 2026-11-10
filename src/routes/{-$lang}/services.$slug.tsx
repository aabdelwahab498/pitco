import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getService } from "@/content/services";
import { projects } from "@/content/projects";
import { images } from "@/content/images";
import { CtaBand, PageHero, Reveal, SectionHeading, btn } from "@/components/site/primitives";
import { ImageGallery, ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s ? `${s.title} — بيتكو PITCO` : "الخدمة غير موجودة — بيتكو";
    return {
      meta: [
        { title },
        { name: "description", content: s?.short ?? "خدمات بيتكو" },
        { property: "og:title", content: title },
        { property: "og:description", content: s?.short ?? "خدمات بيتكو" },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const related = projects.filter((p) => s.relatedCategories.includes(p.category)).slice(0, 3);
  return (
    <>
      <PageHero image={images[s.image]} eyebrow="خدماتنا" title={s.title} intro={s.short} crumbs={[{ label: "خدماتنا", to: "/services" }, { label: s.title }]} />
      <section className="py-24 md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <SectionHeading eyebrow="نظرة عامة" title="ماذا نقدم" />
            <p className="mt-6 text-lg leading-9 text-muted-foreground">{s.intro}</p>
            <Link to="/request-quote" search={{ service: s.slug }} className={`${btn.primary} mt-9`}>اطلب عرض سعر لهذه الخدمة <ArrowLeft className="size-4" aria-hidden /></Link>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={100}>
            <h3 className="text-sm font-semibold text-leaf">نطاق الأعمال</h3>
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
          <SectionHeading eyebrow="مشروعات ذات صلة" title="من سابقة أعمالنا" />
          <div className="mt-12"><ProjectRow projects={related} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
