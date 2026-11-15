import { CountUp } from "@/components/site/CountUp";
import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { images } from "@/content/images";
import { ArrowLink, CtaBand, IllustrativeBadge, Label, Reveal } from "@/components/site/primitives";
import { workPhotography, type WorkPhoto } from "@/content/photography";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const t = getT(toLocale(params.lang));
    return seo({ lang: params.lang, path: "/", title: t.home.metaTitle, description: t.home.metaDescription });
  },
  component: Home,
});

const pad = (n: number) => String(n).padStart(2, "0");


function Home() {
  return (
    <>
      <PhotographyHero />
      <Statement />
      <FinishingShowcase />
      <ExecutionShowcase />
      <Expertise />
      <Selected />
      <ClientsLine />
      <CtaBand />
    </>
  );
}

function WorkImage({ photo, className, hero = false }: { photo: WorkPhoto; className?: string; hero?: boolean }) {
  const { locale } = useContent();
  return <img src={photo.large} srcSet={photo.srcSet} sizes={hero ? "100vw" : "(min-width: 1024px) 60vw, 100vw"} width={photo.width} height={photo.height} alt={photo.alt[locale]} loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} className={cn("size-full object-cover", className)} />;
}

function PhotographyHero() {
  const t = useT();
  const { company } = useContent();
  return (
    <section className="pt-20">
      <div className="photo-home-hero relative isolate overflow-hidden bg-muted">
        <WorkImage photo={workPhotography.hero} hero className="animate-settle absolute inset-0 object-[50%_44%]" />
        <div className="photo-home-shade absolute inset-0" />
        <div className="container-site relative flex h-full flex-col justify-end pb-20 text-on-image md:pb-14">
          <p className="latin mb-4 w-fit self-start text-2xl font-light">{company.brand}</p>
          <p className="mb-5 text-xs text-on-image/80">{t.home.contractingLabel}</p>
          <h1 className="max-w-3xl text-3xl leading-[1.5] font-extralight sm:text-4xl lg:text-5xl">{t.home.headline} <span className="block">{t.home.headlineAccent}</span></h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <Link to="/request-quote"><ArrowLink light>{t.common.requestQuote}</ArrowLink></Link>
            <a href="#finishing"><ArrowLink light>{t.home.exploreFinishing}</ArrowLink></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoFigure({ photo, className, aspect }: { photo: WorkPhoto; className?: string; aspect: string }) {
  const { locale } = useContent();
  return <Reveal className={className}><figure>
    <div className={cn("hover-crop overflow-hidden bg-muted", aspect)}><WorkImage photo={photo} /></div>
    <figcaption className="mt-4 border-t border-border pt-3 text-xs leading-6 text-muted-foreground">{photo.caption[locale]}</figcaption>
  </figure></Reveal>;
}

function FinishingShowcase() {
  const t = useT();
  return <section id="finishing" className="container-site scroll-mt-24 pb-20 md:pb-32">
    <div className="mb-12 grid gap-6 md:grid-cols-12">
      <div className="md:col-span-3"><Label n="02">{t.home.finishingLabel}</Label></div>
      <h2 className="max-w-3xl text-3xl leading-[1.6] font-light md:col-span-9 md:text-4xl">{t.home.finishingTitle}</h2>
    </div>
    <div className="grid items-start gap-10 md:grid-cols-12 md:gap-x-12 md:gap-y-20">
      <PhotoFigure photo={workPhotography.staircase} aspect="aspect-[3/4]" className="md:col-span-7" />
      <PhotoFigure photo={workPhotography.entrance} aspect="aspect-[3/4]" className="md:col-span-5 md:mt-36" />
      <PhotoFigure photo={workPhotography.kitchen} aspect="aspect-[4/3]" className="md:col-span-8" />
      <PhotoFigure photo={workPhotography.stone} aspect="aspect-[3/4]" className="md:col-span-4 md:mt-20" />
    </div>
    <Link to="/services/$slug" params={{ slug: "contracting-finishing" }} className="mt-12 inline-flex text-sm"><ArrowLink>{t.home.contractingService}</ArrowLink></Link>
  </section>;
}

function ExecutionShowcase() {
  const t = useT();
  return <section className="border-y border-border py-20 md:py-28">
    <div className="container-site">
      <div className="mb-12 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-3"><Label n="03">{t.home.executionLabel}</Label></div>
        <div className="md:col-span-9"><h2 className="text-3xl font-light md:text-4xl">{t.home.executionTitle}</h2><p className="mt-5 max-w-xl text-sm leading-8 text-muted-foreground">{t.home.executionIntro}</p></div>
      </div>
      <div className="grid gap-10 md:grid-cols-12">
        <PhotoFigure photo={workPhotography.facade} aspect="aspect-[4/3]" className="md:col-span-7" />
        <PhotoFigure photo={workPhotography.structure} aspect="aspect-[4/3]" className="md:col-span-5 md:mt-24" />
      </div>
    </div>
  </section>;
}

function Statement() {
  const t = useT();
  const { stats } = useContent();
  return (
    <section className="container-site grid gap-10 py-20 md:grid-cols-12 md:py-28">
      <div className="md:col-span-3"><Label n="01">{t.home.about}</Label></div>
      <div className="md:col-span-9">
        <Reveal delay={120}>
          <p className="mt-10 max-w-2xl text-lg leading-9 text-charcoal/75">
            {t.home.supporting}
          </p>
        </Reveal>
        <dl className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-s border-charcoal/10 ps-5">
              <dt className="text-xs text-muted-foreground">{s.label}</dt>
              <dd className="latin mt-3 text-4xl font-light text-charcoal"><CountUp value={s.value} /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-base">
          <Link to="/about"><ArrowLink>{t.home.about}</ArrowLink></Link>
          <Link to="/projects"><ArrowLink>{t.home.exploreProjects}</ArrowLink></Link>
        </div>
      </div>
    </section>
  );
}

/** Horizontal exhibition corridor — native scroll-snap, arrow buttons for mouse users. */
function Selected() {
  const t = useT();
  const { projects } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const list = projects.slice(0, 10);
  const scroll = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const dir = document.documentElement.dir === "rtl" ? 1 : -1;
    el.scrollBy({ left: d * dir * el.clientWidth * 0.6, behavior: "smooth" });
  };
  return (
    <section className="border-t border-charcoal/10 py-24 md:py-32">
      <div className="container-site flex items-end justify-between gap-6">
        <div>
          <Label n="02">Selected works</Label>
          <h2 className="display-md mt-5 text-charcoal">{t.home.selectedWorks}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" type="button" onClick={() => scroll(1)} className="shrink-0" aria-label={t.home.previous}><ChevronRight className="size-4 ltr:-scale-x-100" /></Button>
          <Button variant="outline" size="icon" type="button" onClick={() => scroll(-1)} className="shrink-0" aria-label={t.home.next}><ChevronLeft className="size-4 ltr:-scale-x-100" /></Button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 md:gap-10 md:px-10">
        {list.map((p, j) => (
          <ProjectCard key={p.slug} project={p} n={j + 1} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw]" aspect={j % 2 ? "aspect-[4/5]" : "aspect-[4/5] md:aspect-[5/6]"} />
        ))}
        <Link to="/projects" className="flex w-[60vw] shrink-0 snap-start items-center justify-center border border-charcoal/10 sm:w-[30vw] lg:w-[20vw]">
          <ArrowLink className="text-lg">{t.home.allProjects} <span className="latin">({projects.length})</span></ArrowLink>
        </Link>
      </div>
    </section>
  );
}

function Expertise() {
  const t = useT();
  const { services } = useContent();
  const [h, setH] = useState(0);
  const cur = services[h];
  if (!cur) return null;
  return (
    <section className="bg-sage/60 py-24 md:py-36">
      <div className="container-site grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3"><Label n="04">{t.home.expertiseLabel}</Label></div>
        <div className="md:col-span-5">
          <ul>
            {services.map((s, j) => (
              <li key={s.slug} onMouseEnter={() => setH(j)} onFocus={() => setH(j)}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="flex items-baseline gap-5 border-b border-charcoal/10 py-7">
                  <span className="label-en text-muted-foreground">{pad(j + 1)}</span>
                  <span>
                    <span className={cn("block text-2xl font-light transition-colors md:text-3xl", h === j ? "text-charcoal" : "text-charcoal/45")}>{s.title}</span>
                    <span className={cn("mt-2 block max-w-md text-sm leading-7 text-muted-foreground transition-all duration-500", h === j ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0")}>{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden md:col-span-4 md:block">
          <div key={cur.slug} className="animate-wipe relative aspect-[3/4] overflow-hidden bg-muted">
            {cur.slug === "contracting-finishing" ? <WorkImage photo={workPhotography.staircase} className="animate-settle" /> : <><img src={images[cur.image]} alt={t.home.illustrativeImage(cur.title)} className="animate-settle size-full object-cover" /><IllustrativeBadge /></>}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientsLine() {
  const t = useT();
  const { clientGroups } = useContent();
  const names = clientGroups.flatMap((g) => g.items.map((c) => c.name)).slice(0, 14);
  return (
    <section className="container-site grid gap-10 py-24 md:grid-cols-12 md:py-32">
      <div className="md:col-span-3"><Label n="04">Clients</Label></div>
      <div className="md:col-span-9">
        <p className="text-xl leading-[2.2] font-light text-charcoal/80 md:text-2xl md:leading-[2.2]">
          {names.map((n, j) => <span key={n}>{n}{j < names.length - 1 && <span className="mx-3 text-leaf">/</span>}</span>)}
        </p>
        <Link to="/clients" className="mt-10 inline-block"><ArrowLink>{t.home.allClients}</ArrowLink></Link>
      </div>
    </section>
  );
}
