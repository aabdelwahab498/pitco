import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { company, stats } from "@/content/company";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { images } from "@/content/images";
import { CtaBand, IllustrativeBadge, PageHero, Reveal, SectionHeading } from "@/components/site/primitives";
import { ProjectRow } from "@/components/site/projects";

export const Route = createFileRoute("/{-$lang}/about")({
  head: () => ({
    meta: [
      { title: "من نحن — بيتكو PITCO منذ 1997" },
      { name: "description", content: "تعرّف على بيتكو، الشركة الهندسية للمقاولات والري والزراعات المتطورة، منذ تأسيسها عام 1997." },
      { property: "og:title", content: "من نحن — بيتكو PITCO" },
      { property: "og:description", content: "شركة هندسية مصرية منذ 1997 في المقاولات والتشطيبات واللاندسكيب والري." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero image={images.landscape} eyebrow="من نحن" title="منذ عام 1997، نبني الثقة قبل أن نبني المشروعات" intro={company.nameAr} crumbs={[{ label: "من نحن" }]} />

      <section className="py-24 md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <SectionHeading eyebrow="قصتنا" title="شركة مصرية بخبرة تتجاوز ربع قرن" />
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-9 text-muted-foreground md:col-span-7" delay={100}>
            <p>تأسست بيتكو عام 1997 تحت اسم «{company.nameAr}»، لتعمل في مجالات المقاولات العامة والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والزراعات والملاعب الرياضية.</p>
            <p>تضم سابقة أعمال الشركة — بحسب بياناتها — أكثر من 150 مشروعًا، تمتد من القرى والمنتجعات السياحية والاستادات والأندية، إلى المصانع والمنشآت الحكومية والجامعات والفيلات الخاصة.</p>
            <p>نخدم المطورين العقاريين والفنادق والمنتجعات والجامعات والمنشآت الصناعية، كما نخدم أصحاب الفيلات والعقارات السكنية الباحثين عن تنفيذ متقن.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y bg-background">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l py-12 pr-6 last:border-l-0">
              <p className="latin text-right text-5xl font-semibold text-forest">{s.value}</p>
              <p className="mt-3 text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sage py-24 md:py-32">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <span className="eyebrow">القيادة</span>
            <h2 className="mt-4 text-4xl font-bold text-forest">{company.chairman.name}</h2>
            <p className="mt-3 text-lg text-muted-foreground">{company.chairman.title}</p>
            <p className="mt-6 max-w-lg leading-8 text-muted-foreground">يقود م. طارق شمس الشركة برؤية تقوم على التنفيذ المتقن والتكامل بين التخصصات الهندسية المختلفة.</p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="relative border-r-2 border-forest/20 pr-8">
              <li className="relative pb-10">
                <span className="absolute top-1.5 -right-[41px] size-4 rounded-full bg-forest" />
                <p className="latin text-3xl font-semibold text-forest">1997</p>
                <p className="mt-2 text-muted-foreground">تأسيس الشركة الهندسية للمقاولات والري والزراعات المتطورة (بيتكو).</p>
              </li>
              <li className="relative">
                <span className="absolute top-1.5 -right-[41px] size-4 rounded-full border-2 border-forest bg-sage" />
                <p className="text-3xl font-semibold text-forest">اليوم</p>
                <p className="mt-2 text-muted-foreground">أكثر من 150 مشروعًا بحسب بيانات الشركة، في أربعة تخصصات رئيسية.</p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading eyebrow="مجالات الخبرة" title="تخصصاتنا الرئيسية" />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {services.map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <img src={images[s.image]} alt={`صورة توضيحية — ${s.title}`} loading="lazy" width={1280} height={960} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <IllustrativeBadge />
                </div>
                <h3 className="mt-4 flex items-center justify-between text-lg font-bold text-charcoal group-hover:text-forest">{s.title}<ArrowLeft className="size-4" aria-hidden /></h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site">
          <SectionHeading eyebrow="من أعمالنا" title="مشروعات مختارة" />
          <div className="mt-12"><ProjectRow projects={projects.filter((p) => p.featured).slice(0, 3)} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
