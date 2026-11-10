import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { company, stats } from "@/content/company";
import { services } from "@/content/services";
import { clientGroups } from "@/content/clients";
import { categoryLabel, getProject, projects, type Project } from "@/content/projects";
import { images } from "@/content/images";
import { ArrowLink, CtaBand, IllustrativeBadge, Label, Reveal } from "@/components/site/primitives";
import { DesignShowcase } from "@/components/site/DesignShowcase";
import { ProjectCard } from "@/components/site/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$lang}/")({
  head: () => ({
    meta: [
      { title: "بيتكو PITCO — نُشيّد المساحات ونصنع الأثر منذ 1997" },
      { name: "description", content: "بيتكو شركة هندسية مصرية منذ 1997 متخصصة في المقاولات والتشطيبات واللاندسكيب وشبكات الري وحمامات السباحة والملاعب." },
      { property: "og:title", content: "بيتكو PITCO — نُشيّد المساحات. ونصنع الأثر." },
      { property: "og:description", content: "أكثر من 150 مشروعًا منذ 1997 في المقاولات والتشطيبات واللاندسكيب والري." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const pick = (slugs: string[]) => slugs.map((s) => getProject(s)).filter((p): p is Project => Boolean(p));
const pad = (n: number) => String(n).padStart(2, "0");
const SLIDE_MS = 6500;

function Home() {
  const slides = pick(["reef-oasis", "golf-sinai", "cairo-stadium", "ezz-steel", "coastal-road-garden"]);
  return (
    <>
      <Exhibition slides={slides} />
      <Statement />
      <Selected />
      <Expertise />
      <DesignShowcase />
      <ClientsLine />
      <CtaBand />
    </>
  );
}

/** Framed slideshow: each project wipes in horizontally over the last; no doors. */
function Exhibition({ slides }: { slides: Project[] }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => {
    setI((cur) => {
      const nx = (n + slides.length) % slides.length;
      if (nx !== cur) setPrev(cur);
      return nx;
    });
  }, [slides.length]);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, go]);
  const cur = slides[i]!;

  return (
    <section className="pt-20" aria-roledescription="carousel" aria-label="مختارات من أعمال بيتكو">
      <div className="px-3 md:px-5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="relative h-[calc(100svh-9rem)] min-h-[440px] overflow-hidden bg-muted">
          {prev !== null && (
            <img key={"p" + prev} src={images[slides[prev]!.image]} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
          )}
          <Link key={cur.slug} to="/projects/$slug" params={{ slug: cur.slug }} className="animate-wipe absolute inset-0 block" aria-label={`عرض مشروع ${cur.name}`}>
            <img src={images[cur.image]} alt={`صورة توضيحية لمشروع ${cur.name}`} width={1920} height={1080} className="animate-settle size-full object-cover" />
          </Link>
          <IllustrativeBadge className="top-4 bottom-auto left-4" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--overlay)_55%,transparent),transparent)]" />
          <div key={"c" + cur.slug} className="animate-fadeup pointer-events-none absolute right-5 bottom-6 left-5 flex items-end justify-between gap-6 text-on-image md:right-8 md:bottom-8 md:left-8">
            <div>
              <p className="label-en text-on-image/70">{pad(i + 1)} / {pad(slides.length)}</p>
              <p className="mt-2 text-2xl font-light md:text-4xl">{cur.name}</p>
              <p className="mt-1 text-sm text-on-image/75">{categoryLabel(cur.category)}{cur.location ? ` · ${cur.location}` : ""}</p>
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2 md:gap-3">
          {slides.map((s, j) => (
            <button key={s.slug} type="button" onClick={() => go(j)} className="group text-right" aria-label={`الانتقال إلى ${s.name}`} aria-current={j === i}>
              <span className="relative block h-px w-full overflow-hidden bg-charcoal/15">
                {j === i && <span key={i + String(paused)} className="animate-progress absolute inset-0 bg-charcoal" style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />}
                {j < i && <span className="absolute inset-0 bg-charcoal/50" />}
              </span>
              <span className={cn("mt-2 hidden truncate text-xs transition-colors md:block", j === i ? "text-charcoal" : "text-muted-foreground group-hover:text-charcoal")}>{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="container-site grid gap-10 py-28 md:grid-cols-12 md:py-44">
      <div className="md:col-span-3"><Label n="01">PITCO · Est. 1997</Label></div>
      <div className="md:col-span-9">
        <Reveal>
          <h1 className="text-[clamp(2.1rem,5vw,4.6rem)] leading-[1.3] font-extralight text-charcoal">
            نُشيّد المساحات. <span className="text-leaf">ونصنع الأثر.</span>
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-10 max-w-2xl text-lg leading-9 text-charcoal/75">
            منذ عام <span className="latin">{company.founded}</span>، تعمل بيتكو حيث تلتقي الهندسة بالأرض: مقاولات وتشطيبات، لاندسكيب وشبكات ري، حمامات سباحة، وملاعب ومنشآت زراعية ورياضية.
          </p>
        </Reveal>
        <dl className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-r border-charcoal/10 pr-5">
              <dt className="text-xs text-muted-foreground">{s.label}</dt>
              <dd className="latin mt-3 text-4xl font-light text-charcoal">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-base">
          <Link to="/about"><ArrowLink>عن بيتكو</ArrowLink></Link>
          <Link to="/projects"><ArrowLink>استكشف أعمالنا</ArrowLink></Link>
        </div>
      </div>
    </section>
  );
}

/** Horizontal exhibition corridor — native scroll-snap, arrow buttons for mouse users. */
function Selected() {
  const ref = useRef<HTMLDivElement>(null);
  const list = projects.slice(0, 10);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.6, behavior: "smooth" });
  return (
    <section className="border-t border-charcoal/10 py-24 md:py-32">
      <div className="container-site flex items-end justify-between gap-6">
        <div>
          <Label n="02">Selected works</Label>
          <h2 className="display-md mt-5 text-charcoal">مختارات من الأعمال</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => scroll(1)} className="border border-charcoal/20 p-3 hover:border-charcoal" aria-label="السابق"><ChevronRight className="size-4" /></button>
          <button type="button" onClick={() => scroll(-1)} className="border border-charcoal/20 p-3 hover:border-charcoal" aria-label="التالي"><ChevronLeft className="size-4" /></button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 md:gap-10 md:px-10">
        {list.map((p, j) => (
          <ProjectCard key={p.slug} project={p} n={j + 1} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw]" aspect={j % 2 ? "aspect-[4/5]" : "aspect-[4/5] md:aspect-[5/6]"} />
        ))}
        <Link to="/projects" className="flex w-[60vw] shrink-0 snap-start items-center justify-center border border-charcoal/10 sm:w-[30vw] lg:w-[20vw]">
          <ArrowLink className="text-lg">جميع المشروعات <span className="latin">({projects.length})</span></ArrowLink>
        </Link>
      </div>
    </section>
  );
}

function Expertise() {
  const [h, setH] = useState(0);
  const cur = services[h]!;
  return (
    <section className="bg-sage/60 py-24 md:py-36">
      <div className="container-site grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3"><Label n="03">Expertise</Label></div>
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
            <img src={images[cur.image]} alt={`صورة توضيحية — ${cur.title}`} className="animate-settle size-full object-cover" />
            <IllustrativeBadge />
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientsLine() {
  const names = clientGroups.flatMap((g) => g.items.map((c) => c.name)).slice(0, 14);
  return (
    <section className="container-site grid gap-10 py-24 md:grid-cols-12 md:py-32">
      <div className="md:col-span-3"><Label n="04">Clients</Label></div>
      <div className="md:col-span-9">
        <p className="text-xl leading-[2.2] font-light text-charcoal/80 md:text-2xl md:leading-[2.2]">
          {names.map((n, j) => <span key={n}>{n}{j < names.length - 1 && <span className="mx-3 text-leaf">/</span>}</span>)}
        </p>
        <Link to="/clients" className="mt-10 inline-block"><ArrowLink>جميع العملاء</ArrowLink></Link>
      </div>
    </section>
  );
}
