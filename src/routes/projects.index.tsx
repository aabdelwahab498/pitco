import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Search } from "lucide-react";
import { categories, categoryLabel, filterProjects, formatArea, projects } from "@/content/projects";
import { images } from "@/content/images";
import { CtaBand, IllustrativeBadge, PageHero, btn } from "@/components/site/primitives";
import { ProjectGrid } from "@/components/site/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "سابقة أعمالنا — مشروعات بيتكو PITCO" },
      { name: "description", content: "تصفح مشروعات بيتكو في القرى السياحية والملاعب والمصانع والحدائق والمنشآت الحكومية والفيلات." },
      { property: "og:title", content: "سابقة أعمال بيتكو PITCO" },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 بحسب بيانات الشركة." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => filterProjects(projects, cat, q), [cat, q]);
  const hero = projects.find((p) => p.slug === "golf-sinai")!;

  return (
    <>
      <PageHero eyebrow="سابقة أعمالنا" title="مشروعات على أرض الواقع، من المنتجعات إلى الاستادات" intro="مختارات من سابقة أعمال بيتكو كما وردت في بيانات الشركة. الصور المعروضة توضيحية لحين توفير صور المشروعات الفعلية." crumbs={[{ label: "سابقة أعمالنا" }]} />

      <section className="py-20">
        <div className="container-site">
          <Link to="/projects/$slug" params={{ slug: hero.slug }} className="group grid overflow-hidden rounded-sm bg-deep text-deep-foreground md:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden md:col-span-8 md:aspect-auto md:min-h-[480px]">
              <img src={images[hero.image]} alt={`صورة توضيحية لمشروع ${hero.name}`} width={1280} height={960} className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <IllustrativeBadge />
            </div>
            <div className="flex flex-col justify-between gap-8 p-8 md:col-span-4 md:p-10">
              <div>
                <span className="eyebrow text-sage">مشروع مميز</span>
                <h2 className="mt-5 text-3xl font-bold md:text-4xl">{hero.name}</h2>
                <p className="mt-3 text-deep-foreground/70">{categoryLabel(hero.category)}</p>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-t border-on-image/15 pt-6 text-sm">
                {hero.location && <div><dt className="text-deep-foreground/60">الموقع</dt><dd className="mt-1 text-lg">{hero.location}</dd></div>}
                {hero.areaM2 && <div><dt className="text-deep-foreground/60">المساحة المدرجة</dt><dd className="latin mt-1 text-right text-lg">{formatArea(hero.areaM2)}</dd></div>}
              </dl>
              <span className="inline-flex items-center gap-2 font-semibold">استكشف المشروع <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /></span>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site">
          <div className="sticky top-20 z-30 -mx-5 border-b bg-background/95 px-5 py-4 backdrop-blur md:mx-0 md:px-0">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div role="tablist" aria-label="تصنيف المشروعات" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={cat === c.id}
                    onClick={() => setCat(c.id)}
                    className={cn("shrink-0 rounded-sm border px-4 py-2 text-sm whitespace-nowrap transition-colors", cat === c.id ? "border-forest bg-forest text-primary-foreground" : "bg-card text-charcoal hover:border-forest/40")}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <label className="relative block lg:w-72">
                <span className="sr-only">ابحث عن مشروع</span>
                <Search className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم المشروع أو الموقع" className="w-full rounded-sm border bg-card py-2.5 pr-10 pl-3 text-sm outline-none focus:border-forest" />
              </label>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground" aria-live="polite"><span className="latin font-semibold text-forest">{list.length}</span> مشروع</p>
          <div className="mt-6">
            {list.length ? (
              <ProjectGrid projects={list} />
            ) : (
              <div className="rounded-sm border border-dashed py-20 text-center">
                <p className="text-lg text-charcoal">لا توجد مشروعات مطابقة لبحثك.</p>
                <button onClick={() => { setCat("all"); setQ(""); }} className={`${btn.outline} mt-6`}>عرض جميع المشروعات</button>
              </div>
            )}
          </div>
        </div>
      </section>
      <CtaBand title="هل لديك مشروع مشابه؟" />
    </>
  );
}
