import { useEffect, useState } from "react";
import { categoryScope } from "@/content/projects";
import { imageCaptions } from "@/content/image-captions";
import { projectClientLogos } from "@/content/clients";
import { LLink as Link } from "@/i18n/LLink";
import { useT } from "@/i18n";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useContent, type Project } from "@/content";
import type {ImageKey} from "@/content/images";
import {useImages} from "@/content/cms-context";
import { Reveal } from "./primitives";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** Exhibition plate: image wipes in, a single quiet caption line beneath. */
export function ProjectCard({ project, aspect = "aspect-[4/5]", n, className }: { project: Project; aspect?: string; large?: boolean; n?: number | undefined; className?: string | undefined }) {
  const images=useImages();
  const t = useT();
  const { categoryLabel } = useContent();
  return (
    <Reveal as="article" className={cn("group", className)}>
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="block">
        <div className={cn("mask-reveal relative overflow-hidden bg-muted", aspect)}>
          <img src={images[project.image]} alt={t.projects.projectImage(project.name)} loading="lazy" width={1280} height={1600} className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[15px] text-charcoal">{project.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{categoryLabel(project.category)}{project.location ? ` · ${project.location}` : ""}</p>
          </div>
          {n !== undefined && <span className="label-en shrink-0 text-muted-foreground">{pad(n)}</span>}
        </div>
      </Link>
    </Reveal>
  );
}

export function ProjectFeature({ project, n }: { project: Project; n?: number }) {
  return <ProjectCard project={project} n={n} aspect="aspect-[16/9]" />;
}

/** Calm exhibition grid: alternating wide plate + pair, generous air. */
export function ProjectGrid({ projects, numbered }: { projects: Project[]; numbered?: boolean }) {
  return (
    <div className="grid gap-x-8 gap-y-20 md:grid-cols-12 md:gap-y-28">
      {projects.map((p, i) => {
        const m = i % 3;
        const cls = m === 0 ? "md:col-span-8" : m === 1 ? "md:col-span-4 md:mt-40" : "md:col-span-6 md:col-start-4";
        const aspect = m === 0 ? "aspect-[4/3]" : m === 1 ? "aspect-[3/4]" : "aspect-[3/2]";
        return <ProjectCard key={p.slug} project={p} n={numbered ? i + 1 : undefined} className={cls} aspect={aspect} />;
      })}
    </div>
  );
}

/** Index view: typographic list; hovering a row shows its plate beside the list. */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hover, setHover] = useState(0);
  const images=useImages();
  const t = useT();
  const { categoryLabel, formatArea } = useContent();
  const current = projects[hover] ?? projects[0];
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <ol className="md:col-span-7">
        {projects.map((p, i) => (
          <li key={p.slug} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-charcoal/10 py-5 transition-colors">
              <span className="label-en text-muted-foreground">{pad(i + 1)}</span>
              <span className={cn("text-lg transition-all duration-500 md:text-2xl", hover === i ? "text-charcoal md:-translate-x-2 md:ltr:translate-x-2" : "text-charcoal/55")}>{p.name}</span>
              <span className="hidden text-xs text-muted-foreground sm:block">{p.location ?? categoryLabel(p.category)}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="hidden md:col-span-5 md:block">
        {current && (
          <div className="sticky top-28">
            <div key={current.slug} className="animate-wipe relative aspect-[4/5] overflow-hidden bg-muted">
              <img src={images[current.image]} alt={t.projects.projectImage(current.name)} className="animate-settle size-full object-cover" />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{categoryLabel(current.category)}{current.areaM2 ? ` · ${formatArea(current.areaM2)}` : ""}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectRow({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-14 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
      {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
    </div>
  );
}

export function ImageGallery({ items, title }: { items: ImageKey[]; title: string }) {
  const [idx, setIdx] = useState<number | null>(null);
  const images=useImages();
  const t = useT();
  const n = items.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));
  const layout = (i: number) =>
    ["md:col-span-12 aspect-[16/10]", "md:col-span-6 aspect-[4/5]", "md:col-span-6 aspect-[4/5]", "md:col-span-8 md:col-start-3 aspect-[3/2]", "md:col-span-12 aspect-[16/9]"][i % 5];
  return (
    <>
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        {items.map((k, i) => (
          <Reveal key={i} className={cn("mask-reveal", layout(i))}>
            <button
              type="button"
              onClick={() => setIdx(i)}
              className="relative block size-full cursor-zoom-in bg-muted"
              aria-label={t.projects.enlargeImage(i + 1)}
            >
              <img src={images[k]} alt={t.projects.galleryImage(i + 1, title)} loading="lazy" width={1280} height={960} className="size-full object-cover" />
              <span className="label-en absolute top-3 start-3 bg-background/85 px-1.5 text-charcoal/70">{String(i + 1).padStart(2, "0")}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-6xl border-0 bg-charcoal p-0 [&>button]:hidden" onKeyDown={(e) => { const rtl = document.documentElement.dir === "rtl"; if (e.key === "ArrowLeft") go(rtl ? 1 : -1); if (e.key === "ArrowRight") go(rtl ? -1 : 1); }}>
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {idx !== null && (
            <div className="relative">
              <img src={images[items[idx] ?? items[0] ?? ""]} alt={t.projects.lightboxImage(title)} className="max-h-[85vh] w-full object-contain" />
              <button type="button" onClick={() => setIdx(null)} className="absolute top-3 end-3 bg-on-image p-2 text-charcoal" aria-label={t.projects.close}><X className="size-5" /></button>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute top-1/2 start-3 -translate-y-1/2 bg-on-image p-2 text-charcoal" aria-label={t.projects.previousImage}><ChevronRight className="size-5 ltr:-scale-x-100" /></button>
                  <button type="button" onClick={() => go(1)} className="absolute top-1/2 end-3 -translate-y-1/2 bg-on-image p-2 text-charcoal" aria-label={t.projects.nextImage}><ChevronLeft className="size-5 ltr:-scale-x-100" /></button>
                </>
              )}
              <p className="latin absolute bottom-3 start-3 text-sm text-on-image/80">{idx + 1} / {n}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Catalogue view: alternating image/detail spreads; each plate slides between its photos. */
export function ProjectCatalog({ projects }: { projects: Project[] }) {
  return <div className="space-y-24 md:space-y-36">{projects.map((p, i) => <CatalogSpread key={p.slug} project={p} n={i + 1} flip={i % 2 === 1} />)}</div>;
}

function CatalogSpread({ project, n, flip }: { project: Project; n: number; flip: boolean }) {
  const images=useImages();
  const t = useT();
  const { categoryLabel, formatArea, locale,clients } = useContent();
  const photos = Array.from(new Set([project.image, ...project.gallery]));
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIdx((v) => (v + 1) % photos.length), 4500 + (n % 3) * 700);
    return () => window.clearInterval(id);
  }, [photos.length, n]);
  const scope = project.description || categoryScope[project.category][locale];
  const originalClient = projectClientLogos[project.slug];
  const client = originalClient ? clients.find(c=>c.name===originalClient.name || c.latin===originalClient.latin) : undefined;
    return (
    <Reveal as="article" className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <div className={cn("md:col-span-7", flip && "md:order-2")}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <div className="flex h-full transition-transform duration-[1100ms] ease-[cubic-bezier(.7,0,.2,1)]" style={{ transform: `translateX(${(locale === "ar" ? 1 : -1) * idx * 100}%)` }}>
            {photos.map((k) => <img key={k} src={images[k]} alt={imageCaptions[k]?.[locale] ?? project.name} loading="lazy" className="size-full shrink-0 object-cover" />)}
          </div>
          {photos.length > 1 && (
            <>
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                {photos.map((k, i) => <button key={k} type="button" aria-label={`${i + 1}`} onClick={() => setIdx(i)} className={cn("h-1 rounded-full bg-background/80 transition-all", i === idx ? "w-6" : "w-2 opacity-60")} />)}
              </div>
              <button type="button" aria-label={t.projects.previousImage} onClick={() => setIdx((v) => (v - 1 + photos.length) % photos.length)} className="absolute top-1/2 start-3 -translate-y-1/2 bg-background/80 p-2 text-charcoal"><ChevronRight className="size-4 ltr:rotate-180" /></button>
              <button type="button" aria-label={t.projects.nextImage} onClick={() => setIdx((v) => (v + 1) % photos.length)} className="absolute top-1/2 end-3 -translate-y-1/2 bg-background/80 p-2 text-charcoal"><ChevronLeft className="size-4 ltr:rotate-180" /></button>
            </>
          )}
        </div>
        <p key={photos[idx]} aria-live="polite" className="animate-settle mt-3 text-sm leading-7 text-muted-foreground">{imageCaptions[photos[idx] ?? ""]?.[locale] ?? project.description ?? project.name}</p>
      </div>
      <div className={cn("md:col-span-5", flip && "md:order-1")}>
        <span className="label-en text-muted-foreground">{pad(n)} — {categoryLabel(project.category)}</span>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <h3 className="min-w-0 text-3xl font-extralight leading-snug text-charcoal md:text-4xl">{project.name}</h3>
          {client?.logoUrl && (
            <span className={cn("flex h-14 w-20 shrink-0 items-center justify-center rounded-sm p-1.5", client.logoTone === "dark" ? "bg-deep" : "bg-on-image")} title={client.name}>
              <img src={client.logoUrl} alt={client.name} loading="lazy" className="max-h-full max-w-full object-contain" />
            </span>
          )}
        </div>
        <p className="mt-5 leading-8 text-muted-foreground">{scope}</p>
        <dl className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10 text-sm">
          {project.location && <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">{t.projects.location}</dt><dd className="text-charcoal">{project.location}</dd></div>}
          {project.areaM2 ? ( <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">{t.projects.area}</dt><dd className="latin text-charcoal">{formatArea(project.areaM2)}</dd></div>) : null}
          <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">{t.projects.sectorLabel}</dt><dd className="text-charcoal">{categoryLabel(project.category)}</dd></div>
        </dl>
      </div>
    </Reveal>
  );
}
