import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { categoryLabel, formatArea, type Project } from "@/content/projects";
import { images, type ImageKey } from "@/content/images";
import { IllustrativeBadge, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

/** Editorial project tile: photograph first, thin metadata line beneath. */
export function ProjectCard({ project, aspect = "aspect-[4/3]", large, n, className }: { project: Project; aspect?: string; large?: boolean; n?: number | undefined; className?: string | undefined }) {
  return (
    <Reveal className={className}>
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="group block">
        <div className={cn("img-reveal hover-crop relative bg-muted", aspect)}>
          <img
            src={images[project.image]}
            alt={`صورة توضيحية لمشروع ${project.name}`}
            loading="lazy"
            width={1280}
            height={960}
            className="size-full object-cover"
          />
          <IllustrativeBadge />
          <span className="absolute top-4 left-4 flex size-12 items-center justify-center bg-on-image text-charcoal opacity-0 transition-all duration-500 group-hover:opacity-100">
            <ArrowUpLeft className="size-5" aria-hidden />
          </span>
        </div>
        <div className="mt-5 flex items-baseline gap-5">
          {n !== undefined && <span className="label-en shrink-0 text-muted-foreground">{String(n).padStart(2, "0")}</span>}
          <div className="min-w-0 flex-1">
            <h3 className={cn("font-bold text-charcoal transition-colors group-hover:text-forest", large ? "text-2xl md:text-4xl" : "text-xl md:text-2xl")}>{project.name}</h3>
            <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-muted-foreground">
              <span>{categoryLabel(project.category)}</span>
              {project.location && <><span aria-hidden>—</span><span>{project.location}</span></>}
              {project.areaM2 && <><span aria-hidden>—</span><span>{formatArea(project.areaM2)}</span></>}
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/** Cinematic full-bleed project, used on home and portfolio. */
export function ProjectFeature({ project, n }: { project: Project; n?: number }) {
  return (
    <Reveal>
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="group relative block overflow-hidden bg-charcoal text-on-image">
        <div className="img-reveal hover-crop relative aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9]">
          <img src={images[project.image]} alt={`صورة توضيحية لمشروع ${project.name}`} loading="lazy" width={1920} height={1080} className="size-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <IllustrativeBadge className="top-4 bottom-auto" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <div className="flex items-end justify-between gap-6">
            <div>
              {n !== undefined && <p className="label-en text-on-image/60">{String(n).padStart(2, "0")} / {categoryLabel(project.category)}</p>}
              <h3 className="display-md mt-4">{project.name}</h3>
              <p className="mt-3 text-on-image/70">{[project.location, project.areaM2 && formatArea(project.areaM2)].filter(Boolean).join(" — ")}</p>
            </div>
            <span className="hidden size-20 shrink-0 items-center justify-center border border-on-image/40 transition-all duration-500 group-hover:bg-on-image group-hover:text-charcoal md:flex">
              <ArrowUpLeft className="size-7" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/** Editorial rhythm: feature, pair (tall + short), trio — repeating. */
export function ProjectGrid({ projects, numbered }: { projects: Project[]; numbered?: boolean }) {
  const blocks: Project[][] = [];
  let i = 0;
  const pattern = [1, 2, 3, 2];
  let k = 0;
  while (i < projects.length) {
    const size = pattern[k % pattern.length]!;
    blocks.push(projects.slice(i, i + size));
    i += size;
    k++;
  }
  let counter = 0;
  return (
    <div className="space-y-20 md:space-y-32">
      {blocks.map((b, bi) => {
        const start = counter;
        counter += b.length;
        if (b.length === 1) return <ProjectFeature key={bi} project={b[0]!} {...(numbered ? { n: start + 1 } : {})} />;
        if (b.length === 2)
          return (
            <div key={bi} className="grid gap-16 md:grid-cols-12 md:gap-10">
              {b.map((p, j) => (
                <ProjectCard key={p.slug} project={p} n={numbered ? start + j + 1 : undefined} large={j === 0}
                  className={j === 0 ? "md:col-span-7" : "md:col-span-4 md:col-start-9 md:mt-40"}
                  aspect={j === 0 ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[3/4]"} />
              ))}
            </div>
          );
        return (
          <div key={bi} className="grid gap-16 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
            {b.map((p, j) => (
              <ProjectCard key={p.slug} project={p} n={numbered ? start + j + 1 : undefined} className={j === 1 ? "md:mt-24" : ""} aspect={j === 1 ? "aspect-[3/4]" : "aspect-[4/5]"} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Simple related-projects row. */
export function ProjectRow({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-14 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
      {projects.map((p, j) => <ProjectCard key={p.slug} project={p} className={j === 1 ? "md:mt-16" : ""} aspect="aspect-[4/5]" />)}
    </div>
  );
}

export function ImageGallery({ items, title }: { items: ImageKey[]; title: string }) {
  const [idx, setIdx] = useState<number | null>(null);
  const n = items.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));
  const layout = (i: number) =>
    ["md:col-span-12 aspect-[16/10] md:aspect-[21/9]", "md:col-span-7 aspect-[4/5]", "md:col-span-5 aspect-[4/5] md:mt-32", "md:col-span-5 aspect-[4/3]", "md:col-span-7 aspect-[4/3]"][i % 5];
  return (
    <>
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        {items.map((k, i) => (
          <Reveal key={i} className={layout(i)}>
            <button
              type="button"
              onClick={() => setIdx(i)}
              className="img-reveal hover-crop relative block size-full cursor-zoom-in bg-muted"
              aria-label={`عرض الصورة ${i + 1} بحجم أكبر`}
            >
              <img src={images[k]} alt={`صورة توضيحية ${i + 1} — ${title}`} loading="lazy" width={1280} height={960} className="size-full object-cover" />
              <IllustrativeBadge />
              <span className="label-en absolute top-3 right-3 text-on-image/80">{String(i + 1).padStart(2, "0")}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-6xl border-0 bg-charcoal p-0 [&>button]:hidden" onKeyDown={(e) => { if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); }}>
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {idx !== null && (
            <div className="relative">
              <img src={images[items[idx] ?? items[0]!]} alt={`صورة توضيحية — ${title}`} className="max-h-[85vh] w-full object-contain" />
              <IllustrativeBadge />
              <button type="button" onClick={() => setIdx(null)} className="absolute top-3 left-3 bg-on-image p-2 text-charcoal" aria-label="إغلاق"><X className="size-5" /></button>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute top-1/2 right-3 -translate-y-1/2 bg-on-image p-2 text-charcoal" aria-label="السابق"><ChevronRight className="size-5" /></button>
                  <button type="button" onClick={() => go(1)} className="absolute top-1/2 left-3 -translate-y-1/2 bg-on-image p-2 text-charcoal" aria-label="التالي"><ChevronLeft className="size-5" /></button>
                </>
              )}
              <p className="latin absolute bottom-3 right-3 text-sm text-on-image/80">{idx + 1} / {n}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
