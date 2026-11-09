import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { categories, filterProjects, projects } from "@/content/projects";
import { Breadcrumbs, CtaBand, Label, btn } from "@/components/site/primitives";
import { ProjectGrid } from "@/components/site/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "سابقة أعمالنا — مشروعات بيتكو PITCO" },
      { name: "description", content: "تصفح مشروعات بيتكو في القرى السياحية والملاعب والمصانع والحدائق والمنشآت الحكومية والفيلات." },
      { property: "og:title", content: "أعمال تتحدث عن نفسها — بيتكو PITCO" },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 بحسب بيانات الشركة." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => filterProjects(projects, cat, q), [cat, q]);

  return (
    <>
      <section className="pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "سابقة أعمالنا" }]} />
          <div className="mt-10 flex items-center justify-between border-b border-charcoal/15 pb-5">
            <Label>SELECTED WORKS / PITCO</Label>
            <p className="label-en text-muted-foreground">{String(projects.length).padStart(2, "0")} PROJECTS</p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
            <h1 className="display overflow-hidden pb-[0.12em] text-charcoal md:col-span-9"><span className="animate-lineup block">أعمال تتحدث عن نفسها.</span></h1>
            <p className="leading-7 text-muted-foreground md:col-span-3">
              مختارات من سابقة أعمال بيتكو كما وردت في بيانات الشركة. الصور المعروضة توضيحية لحين توفير صور المشروعات الفعلية.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-40">
        <div className="sticky top-16 z-30 border-y border-charcoal/10 bg-background/95 backdrop-blur">
          <div className="container-site flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div role="tablist" aria-label="تصنيف المشروعات" className="-mx-5 flex gap-7 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:gap-x-7 lg:gap-y-2 lg:px-0">
              {categories.map((c) => {
                const count = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={cat === c.id}
                    onClick={() => setCat(c.id)}
                    className={cn("relative shrink-0 py-1.5 text-[15px] whitespace-nowrap transition-colors", cat === c.id ? "text-charcoal" : "text-muted-foreground hover:text-charcoal")}
                  >
                    {c.label}
                    <sup className="latin mr-1 text-[10px]">{count}</sup>
                    <span className={cn("absolute right-0 -bottom-0.5 h-px bg-charcoal transition-all duration-500", cat === c.id ? "w-full" : "w-0")} />
                  </button>
                );
              })}
            </div>
            <label className="relative block shrink-0 lg:w-64">
              <span className="sr-only">ابحث عن مشروع</span>
              <Search className="absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم المشروع أو الموقع" className="w-full border-b border-charcoal/25 bg-transparent py-2 pr-7 text-sm outline-none focus:border-charcoal" />
            </label>
          </div>
        </div>

        <div className="container-site">
          <p className="mt-10 mb-14 text-sm text-muted-foreground" aria-live="polite">
            <span className="latin text-2xl font-light text-charcoal">{String(list.length).padStart(2, "0")}</span> مشروع معروض
          </p>
          {list.length ? (
            <ProjectGrid key={cat + q} projects={list} numbered />
          ) : (
            <div className="border-y border-charcoal/15 py-24 text-center">
              <p className="text-2xl text-charcoal">لا توجد مشروعات مطابقة لبحثك.</p>
              <button onClick={() => { setCat("all"); setQ(""); }} className={`${btn.outline} mt-8`}>عرض جميع المشروعات</button>
            </div>
          )}
        </div>
      </section>
      <CtaBand title="هل لديك مشروع مشابه؟" />
    </>
  );
}
