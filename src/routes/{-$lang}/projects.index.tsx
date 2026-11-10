import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { categories, filterProjects, projects } from "@/content/projects";
import { CtaBand, Label, btn } from "@/components/site/primitives";
import { ProjectGrid, ProjectIndex } from "@/components/site/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$lang}/projects/")({
  head: () => ({
    meta: [
      { title: "سابقة أعمالنا — مشروعات بيتكو PITCO" },
      { name: "description", content: "تصفح مشروعات بيتكو في القرى السياحية والملاعب والمصانع والحدائق والمنشآت الحكومية والفيلات." },
      { property: "og:title", content: "أعمال تتحدث عن نفسها — بيتكو PITCO" },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 بحسب بيانات الشركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"gallery" | "index">("gallery");
  const list = useMemo(() => filterProjects(projects, cat, q), [cat, q]);

  return (
    <>
      <section className="container-site pt-32 md:pt-40">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Label n="—">Works / {projects.length}</Label>
          </div>
          <div className="md:col-span-9">
            <h1 className="overflow-hidden pb-[0.12em] text-[clamp(2.5rem,6vw,6rem)] leading-[1.2] font-extralight text-charcoal"><span className="animate-lineup block">أعمال تتحدث عن نفسها.</span></h1>
            <p className="mt-6 max-w-xl leading-8 text-muted-foreground">
              مختارات من سابقة أعمال بيتكو كما وردت في بيانات الشركة. الصور المعروضة توضيحية لحين توفير صور المشروعات الفعلية.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-16 pb-28 md:pb-40">
        <div className="sticky top-0 z-30 bg-background/95 backdrop-blur">
          <div className="container-site border-b border-charcoal/10 py-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div role="tablist" aria-label="تصنيف المشروعات" className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:gap-y-2 lg:px-0">
                {categories.map((c) => {
                  const count = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
                  return (
                    <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}
                      className={cn("shrink-0 py-1 text-[13px] whitespace-nowrap transition-colors", cat === c.id ? "text-charcoal" : "text-muted-foreground hover:text-charcoal")}>
                      {cat === c.id && <span className="ml-2 inline-block size-1 rounded-full bg-leaf align-middle" />}
                      {c.label}<sup className="latin mr-1 text-[9px]">{count}</sup>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-6">
                <label className="relative block flex-1 lg:w-56">
                  <span className="sr-only">ابحث عن مشروع</span>
                  <Search className="absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم المشروع أو الموقع" className="w-full border-b border-charcoal/20 bg-transparent py-1.5 pr-6 text-sm outline-none focus:border-charcoal" />
                </label>
                <div className="flex gap-4 text-[13px]" role="group" aria-label="طريقة العرض">
                  {(["gallery", "index"] as const).map((v) => (
                    <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={view === v ? "text-charcoal underline underline-offset-8" : "text-muted-foreground hover:text-charcoal"}>
                      {v === "gallery" ? "معرض" : "فهرس"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container-site">
          <p className="mt-8 mb-14 text-xs text-muted-foreground" aria-live="polite">
            <span className="latin text-charcoal">{String(list.length).padStart(2, "0")}</span> مشروع معروض
          </p>
          {list.length ? (
            view === "gallery" ? <ProjectGrid key={cat + q} projects={list} numbered /> : <ProjectIndex key={cat + q} projects={list} />
          ) : (
            <div className="border-y border-charcoal/10 py-24 text-center">
              <p className="text-xl font-light text-charcoal">لا توجد مشروعات مطابقة لبحثك.</p>
              <button onClick={() => { setCat("all"); setQ(""); }} className={`${btn.outline} mt-8`}>عرض جميع المشروعات</button>
            </div>
          )}
        </div>
      </section>
      <CtaBand title="هل لديك مشروع مشابه؟" />
    </>
  );
}
