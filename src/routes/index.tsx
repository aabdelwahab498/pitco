import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { stats } from "@/content/company";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { clientGroups } from "@/content/clients";
import { images } from "@/content/images";
import { CtaBand, IllustrativeBadge, Reveal, SectionHeading, btn } from "@/components/site/primitives";
import { ProjectCard } from "@/components/site/projects";
import { ClientLogoGrid } from "@/components/site/ClientLogoGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "بيتكو PITCO — خبرة هندسية منذ 1997 في المقاولات واللاندسكيب" },
      { name: "description", content: "بيتكو شركة هندسية مصرية منذ 1997 متخصصة في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والملاعب." },
      { property: "og:title", content: "بيتكو PITCO — خبرة هندسية تُترجم إلى مشروعات" },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 في المقاولات والتشطيبات واللاندسكيب والري." },
    ],
  }),
  component: Home,
});

const why = [
  { t: "خبرة ممتدة منذ 1997", d: "ما يقرب من ثلاثة عقود من العمل في السوق المصري عبر مشروعات متنوعة الحجم والطبيعة." },
  { t: "تنوع مجالات التنفيذ", d: "من القرى السياحية والاستادات إلى المصانع والفيلات الخاصة والحدائق العامة." },
  { t: "حلول متكاملة للمشروعات", d: "المقاولات والتشطيبات واللاندسكيب والري وحمامات السباحة تحت إدارة واحدة." },
  { t: "الاهتمام بتفاصيل التنفيذ", d: "متابعة دقيقة لكل مرحلة، لأن جودة المشروع تُقاس بتفاصيله." },
];

function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 5);
  const allClients = clientGroups.flatMap((g) => g.items).slice(0, 8);
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden text-on-image">
        <img src={images.hero} alt="صورة توضيحية لمنتجع سياحي بحدائق وحمام سباحة" width={1920} height={1088} className="absolute inset-0 size-full scale-105 object-cover" fetchPriority="high" />
        <div className="hero-overlay absolute inset-0" />
        <IllustrativeBadge className="top-24 bottom-auto left-6" />
        <div className="container-site relative pb-20 md:pb-28">
          <span className="eyebrow animate-rise text-sage">منذ 1997 — مقاولات · تشطيبات · لاندسكيب · ري</span>
          <h1 className="mt-6 max-w-4xl animate-rise text-4xl leading-[1.2] font-bold [animation-delay:120ms] sm:text-5xl md:text-7xl md:leading-[1.15]">
            خبرة هندسية تُترجم إلى مشروعات على أرض الواقع
          </h1>
          <p className="mt-7 max-w-2xl animate-rise text-lg leading-8 text-on-image/85 [animation-delay:240ms] md:text-xl md:leading-9">
            منذ عام 1997، تقدم بيتكو حلولًا متكاملة في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة، بخبرة تمتد من المشروعات الخاصة إلى المنشآت الكبرى.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:360ms]">
            <Link to="/projects" className={btn.light}>استكشف سابقة أعمالنا <ArrowLeft className="size-4" aria-hidden /></Link>
            <Link to="/request-quote" className={btn.ghostLight}>اطلب عرض سعر</Link>
          </div>
        </div>
        <a href="#numbers" aria-label="انتقل للأسفل" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-on-image/70 md:block">
          <ChevronDown className="size-6 animate-scrollcue" />
        </a>
      </section>

      {/* Numbers */}
      <section id="numbers" className="border-b bg-background">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="border-l py-10 pr-6 first:pr-0 md:py-14 [&:nth-child(2n)]:border-l-0 lg:[&:nth-child(2n)]:border-l lg:last:border-l-0">
              <p className="latin text-right text-5xl font-semibold text-forest md:text-6xl">{s.value}</p>
              <p className="mt-3 text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="py-24 md:py-32">
        <div className="container-site grid items-center gap-12 md:grid-cols-12">
          <Reveal className="relative md:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img src={images.contracting} alt="صورة توضيحية لأعمال تشطيبات واجهة فيلا" loading="lazy" width={1280} height={960} className="size-full object-cover" />
              <IllustrativeBadge />
            </div>
            <div className="absolute -bottom-8 -left-4 hidden bg-forest p-8 text-primary-foreground md:block">
              <p className="latin text-5xl font-semibold">1997</p>
              <p className="mt-1 text-sm text-primary-foreground/75">بداية الرحلة</p>
            </div>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={120}>
            <SectionHeading eyebrow="من نحن" title="منذ عام 1997، نبني الثقة قبل أن نبني المشروعات" />
            <p className="mt-6 text-lg leading-9 text-muted-foreground">
              بيتكو — الشركة الهندسية للمقاولات والري والزراعات المتطورة — شركة مصرية تعمل في المقاولات المتكاملة والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والزراعات والملاعب الرياضية، لعملاء من الأفراد والمطورين والمنشآت الكبرى.
            </p>
            <Link to="/about" className={`${btn.outline} mt-9`}>تعرّف على بيتكو <ArrowLeft className="size-4" aria-hidden /></Link>
          </Reveal>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-sage py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="مجالات خبرتنا" title="أربعة تخصصات، رؤية تنفيذ واحدة" />
            <Link to="/services" className="flex items-center gap-2 font-semibold text-forest hover:underline">جميع الخدمات <ArrowLeft className="size-4" aria-hidden /></Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-12">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 80} className={i === 0 || i === 3 ? "md:col-span-7" : "md:col-span-5"}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group relative block aspect-[4/3] overflow-hidden rounded-sm text-on-image md:aspect-auto md:h-[460px]">
                  <img src={images[s.image]} alt={`صورة توضيحية — ${s.title}`} loading="lazy" width={1280} height={960} className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="hero-overlay absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                    <p className="latin text-sm text-sage">0{i + 1}</p>
                    <h3 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-md leading-7 text-on-image/80">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">اكتشف الخدمة <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /></span>
                  </div>
                  <IllustrativeBadge className="top-3 bottom-auto" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="مشروعات مختارة" title="سابقة أعمال تتحدث عن نفسها" intro="مختارات من مشروعات بيتكو في السياحة والرياضة والصناعة والحدائق العامة." />
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12">
            {featured.map((p, i) => {
              const layout = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-4", "md:col-span-4 md:mt-16", "md:col-span-4"][i];
              const aspect = i === 0 ? "aspect-[4/3]" : i === 1 ? "aspect-[4/5]" : "aspect-square";
              return (
                <Reveal key={p.slug} className={layout} delay={(i % 3) * 80}>
                  <ProjectCard project={p} aspect={aspect} large={i < 2} />
                </Reveal>
              );
            })}
          </div>
          <div className="mt-16 flex justify-center">
            <Link to="/projects" className={btn.primary}>عرض جميع المشروعات <ArrowLeft className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-charcoal py-24 text-deep-foreground md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHeading light eyebrow="لماذا بيتكو؟" title="شريك تنفيذ يعرف قيمة التفاصيل" />
          </div>
          <div className="grid gap-px bg-on-image/10 sm:grid-cols-2 md:col-span-8">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 80} className="bg-charcoal p-8">
                <p className="latin text-sm text-sage">0{i + 1}</p>
                <h3 className="mt-4 text-xl font-bold">{w.t}</h3>
                <p className="mt-3 leading-7 text-deep-foreground/70">{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="جهات ومشروعات" title="أسماء ارتبطت بأعمالنا" intro="جهات ومنشآت وردت ضمن سابقة أعمال بيتكو." />
            <Link to="/clients" className="flex items-center gap-2 font-semibold text-forest hover:underline">عرض الكل <ArrowLeft className="size-4" aria-hidden /></Link>
          </div>
          <div className="mt-12"><ClientLogoGrid items={allClients} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
