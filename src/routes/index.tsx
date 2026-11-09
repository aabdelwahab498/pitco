import { createFileRoute, Link } from "@tanstack/react-router";
import { company, stats } from "@/content/company";
import { services } from "@/content/services";
import { categoryLabel, formatArea, getProject, projects } from "@/content/projects";
import { images } from "@/content/images";
import { ArrowLink, CtaBand, IllustrativeBadge, Label, Reveal } from "@/components/site/primitives";
import { DesignShowcase } from "@/components/site/DesignShowcase";
import { ProjectCard, ProjectFeature } from "@/components/site/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "بيتكو PITCO — نُشيّد المساحات ونصنع الأثر منذ 1997" },
      { name: "description", content: "بيتكو شركة هندسية مصرية منذ 1997 متخصصة في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والملاعب." },
      { property: "og:title", content: "بيتكو PITCO — نُشيّد المساحات. ونصنع الأثر." },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 في المقاولات والتشطيبات واللاندسكيب والري." },
    ],
  }),
  component: Home,
});

const pick = (slugs: string[]) => slugs.map((s) => getProject(s)!).filter(Boolean);

function Home() {
  const [p1, p2, p3, p4, p5] = pick(["reef-oasis", "golf-sinai", "cairo-stadium", "ezz-steel", "coastal-road-garden"]) as [
    (typeof projects)[number], (typeof projects)[number], (typeof projects)[number], (typeof projects)[number], (typeof projects)[number],
  ];
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal text-on-image">
        <img src={images.aerial} alt="صورة توضيحية لمخطط منتجع ساحلي بحدائق وحمامات سباحة" width={1920} height={1088} className="animate-heroimg absolute inset-0 size-full object-cover" fetchPriority="high" />
        <div className="hero-overlay absolute inset-0" />
        <IllustrativeBadge className="top-28 bottom-auto left-5" />

        <div className="container-site relative flex h-full flex-col justify-end pb-24 md:pb-14">
          <div className="hidden justify-between md:flex">
            <p className="label-en text-on-image/60">THE BUILT LANDSCAPE</p>
            <p className="label-en text-on-image/60">CONSTRUCTION · LANDSCAPE · IRRIGATION</p>
          </div>
          <h1 className="mt-6 font-bold tracking-[-0.03em]" style={{ fontSize: "clamp(2.9rem, 11.5vw, 11.5rem)", lineHeight: 1.1 }}>
            <span className="block overflow-hidden pb-[0.12em]"><span className="animate-lineup block">نُشيّد المساحات.</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span className="animate-lineup block text-on-image/55 [animation-delay:180ms]">ونصنع الأثر.</span></span>
          </h1>
          <div className="mt-10 grid gap-8 border-t border-on-image/20 pt-8 md:grid-cols-12 md:items-end">
            <p className="animate-rise max-w-md text-lg leading-8 text-on-image/80 [animation-delay:500ms] md:col-span-5">
              منذ عام 1997، تواصل بيتكو تنفيذ مشروعات متكاملة في المقاولات واللاندسكيب والري والتشطيبات.
            </p>
            <div className="animate-rise flex flex-wrap items-center gap-8 [animation-delay:650ms] md:col-span-5 md:col-start-8 md:justify-end">
              <Link to="/projects"><ArrowLink light className="text-xl">استكشف أعمالنا</ArrowLink></Link>
              <Link to="/contact" className="text-on-image/70 transition-colors hover:text-on-image">تواصل معنا</Link>
            </div>
          </div>
          <a href="#intro" className="label-en absolute top-1/2 left-5 hidden -translate-y-1/2 flex-col items-center gap-3 text-on-image/60 md:flex" aria-label="انتقل للأسفل">
            SCROLL
            <span className="relative h-12 w-px overflow-hidden bg-on-image/20"><span className="animate-scrollcue absolute inset-x-0 top-0 h-5 bg-on-image" /></span>
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section id="intro" className="relative overflow-hidden py-28 md:py-44">
        <div className="container-site">
          <Label n="01">ABOUT PITCO</Label>
          <div className="mt-14 grid gap-14 md:grid-cols-12">
            <Reveal className="md:col-span-9">
              <h2 className="display-md text-charcoal">
                نعمل حيث تلتقي الهندسة بالأرض؛ <span className="text-muted-foreground">من الأساسات الإنشائية إلى آخر مسطح أخضر.</span>
              </h2>
            </Reveal>
          </div>
          <div className="mt-20 grid gap-12 md:grid-cols-12 md:items-end">
            <Reveal className="relative md:col-span-5">
              <div className="img-reveal relative aspect-[4/5]">
                <img src={images.material} alt="صورة توضيحية لتفاصيل حجر ونجيل وشبكة ري" loading="lazy" width={1280} height={1600} className="size-full object-cover" />
                <IllustrativeBadge />
              </div>
            </Reveal>
            <Reveal className="md:col-span-6 md:col-start-7" delay={120}>
              <p className="latin text-right font-bold leading-none text-forest/90" style={{ fontSize: "clamp(6rem, 18vw, 16rem)" }}>1997</p>
              <p className="mt-8 max-w-md text-lg leading-9 text-muted-foreground">
                {company.nameAr}. شركة مصرية تعمل في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والزراعات والملاعب الرياضية، لعملاء من الأفراد والمطورين والمنشآت الكبرى.
              </p>
              <Link to="/about" className="mt-10 inline-block"><ArrowLink className="text-lg">تعرّف على بيتكو</ArrowLink></Link>
            </Reveal>
          </div>
        </div>
        <div className="container-site mt-28">
          <dl className="grid grid-cols-2 border-y border-charcoal/15 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="border-charcoal/15 py-10 md:border-l md:px-8 md:last:border-l-0 [&:nth-child(odd)]:border-l md:[&:nth-child(odd)]:border-l md:first:pr-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="latin text-right text-6xl font-light tracking-tight text-charcoal md:text-7xl">{s.value}</dd>
                <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section className="pb-28 md:pb-44">
        <div className="container-site">
          <div className="flex items-end justify-between gap-6 border-b border-charcoal/15 pb-6">
            <div>
              <Label n="02">SELECTED WORKS</Label>
              <h2 className="display-md mt-6 text-charcoal">مشروعات مختارة</h2>
            </div>
            <p className="latin hidden text-7xl font-light text-charcoal/15 md:block">{String(projects.length).padStart(2, "0")}</p>
          </div>
        </div>

        <div className="mt-16 md:container-site">
          <ProjectFeature project={p1} n={1} />
        </div>

        <div className="container-site mt-24 grid gap-12 md:mt-36 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-7">
            <Link to="/projects/$slug" params={{ slug: p2.slug }} className="group block">
              <div className="img-reveal hover-crop relative aspect-[4/5] md:aspect-[6/5]">
                <img src={images[p2.image]} alt={`صورة توضيحية لمشروع ${p2.name}`} loading="lazy" width={1280} height={960} className="size-full object-cover" />
                <IllustrativeBadge />
              </div>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={120}>
            <p className="label-en text-muted-foreground">02 / {categoryLabel(p2.category)}</p>
            <h3 className="mt-6 text-4xl font-bold text-charcoal md:text-5xl md:leading-[1.15]">{p2.name}</h3>
            <dl className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15 text-sm">
              {p2.location && <div className="flex justify-between py-4"><dt className="text-muted-foreground">الموقع</dt><dd>{p2.location}</dd></div>}
              {p2.areaM2 && <div className="flex justify-between py-4"><dt className="text-muted-foreground">المساحة المدرجة</dt><dd>{formatArea(p2.areaM2)}</dd></div>}
            </dl>
            <Link to="/projects/$slug" params={{ slug: p2.slug }} className="mt-10 inline-block"><ArrowLink>عرض المشروع</ArrowLink></Link>
          </Reveal>
        </div>

        <div className="container-site mt-24 grid gap-16 md:mt-36 md:grid-cols-12 md:gap-10">
          <ProjectCard project={p3} n={3} className="md:col-span-5" aspect="aspect-[3/4]" large />
          <ProjectCard project={p4} n={4} className="md:col-span-6 md:col-start-7 md:mt-48" aspect="aspect-[4/3]" large />
        </div>

        <div className="mt-24 md:container-site md:mt-36">
          <ProjectFeature project={p5} n={5} />
        </div>

        <div className="container-site mt-20 md:mt-28">
          <Link to="/projects" className="group flex items-center justify-between border-y border-charcoal/15 py-10 transition-colors hover:bg-charcoal hover:px-8 hover:text-on-image md:py-14">
            <span className="display-md">جميع المشروعات</span>
            <span className="label-en">VIEW ALL {projects.length} ↗</span>
          </Link>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="bg-sage py-28 md:py-44">
        <div className="container-site">
          <Label n="03">OUR EXPERTISE</Label>
          <h2 className="display-md mt-6 max-w-4xl text-charcoal">أربعة تخصصات. رؤية تنفيذ واحدة.</h2>
          <ul className="mt-20 border-t border-charcoal/20">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 60} className="border-b border-charcoal/20">
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group grid items-center gap-6 py-10 md:grid-cols-12 md:py-12">
                  <span className="latin text-5xl font-light text-charcoal/30 transition-colors group-hover:text-forest md:col-span-1 md:text-6xl">0{i + 1}</span>
                  <h3 className="text-3xl font-bold text-charcoal md:col-span-5 md:text-5xl">{s.title}</h3>
                  <p className="leading-7 text-muted-foreground md:col-span-3">{s.short}</p>
                  <div className="hover-crop relative hidden aspect-[4/3] overflow-hidden md:col-span-3 md:block">
                    <img src={images[s.image]} alt={`صورة توضيحية — ${s.title}`} loading="lazy" width={1280} height={960} className="size-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0" />
                    <IllustrativeBadge />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <DesignShowcase />

      {/* CREDIBILITY */}
      <section className="relative overflow-hidden bg-deep py-28 text-on-image md:py-44">
        <div className="container-site">
          <div className="flex items-center justify-between border-b border-on-image/15 pb-5">
            <Label light n="04">TRACK RECORD</Label>
            <p className="label-en text-on-image/50">SINCE 1997</p>
          </div>
          <div className="mt-16 grid gap-16 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <h2 className="display-md">من القرى السياحية في شرم الشيخ إلى استاد القاهرة ومطار القاهرة الدولي.</h2>
            </Reveal>
            <Reveal className="md:col-span-4 md:col-start-9" delay={120}>
              <p className="text-lg leading-9 text-on-image/70">
                تمتد سابقة أعمال بيتكو — بحسب بيانات الشركة — لأكثر من 150 مشروعًا في القرى والمنتجعات، والملاعب والأندية، والمصانع، والمنشآت الحكومية، والجامعات، والفيلات الخاصة.
              </p>
              <ul className="mt-10 space-y-3 border-t border-on-image/15 pt-8 text-on-image/85">
                {["خبرة ممتدة منذ 1997", "تنوع مجالات التنفيذ", "حلول متكاملة تحت إدارة واحدة", "الاهتمام بتفاصيل التنفيذ"].map((t, i) => (
                  <li key={t} className="flex gap-4"><span className="label-en pt-1.5 text-on-image/40">0{i + 1}</span>{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mt-24 flex flex-wrap gap-x-10 gap-y-4 border-t border-on-image/15 pt-10 text-2xl text-on-image/40 md:text-3xl">
            {["استاد القاهرة", "نادي الزمالك", "حديد العز", "مطار القاهرة الدولي", "جامعة الجلالة", "جولف سيناء"].map((n) => <span key={n}>{n}</span>)}
            <Link to="/clients" className="text-on-image hover:underline">والمزيد ↖</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
