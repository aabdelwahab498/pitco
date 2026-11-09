import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { categoryLabel, formatArea, type Project } from "@/content/projects";
import { images, type ImageKey } from "@/content/images";
import { IllustrativeBadge } from "./primitives";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, aspect = "aspect-[4/3]", large }: { project: Project; aspect?: string; large?: boolean }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="group block">
      <div className={cn("relative overflow-hidden rounded-sm bg-muted", aspect)}>
        <img
          src={images[project.image]}
          alt={`صورة توضيحية لمشروع ${project.name}`}
          loading="lazy"
          width={1280}
          height={960}
          className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-overlay/0 transition-colors duration-500 group-hover:bg-overlay/15" />
        <IllustrativeBadge />
        <span className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-full bg-on-image text-forest opacity-0 transition-all duration-500 group-hover:opacity-100">
          <ArrowUpLeft className="size-5" aria-hidden />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 border-b pb-4">
        <div>
          <p className="text-xs font-medium text-leaf">{categoryLabel(project.category)}</p>
          <h3 className={cn("mt-1.5 font-bold text-charcoal transition-colors group-hover:text-forest", large ? "text-2xl" : "text-lg")}>{project.name}</h3>
        </div>
        <div className="shrink-0 text-left text-sm text-muted-foreground">
          {project.location && <p className="flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{project.location}</p>}
          {project.areaM2 && <p className="latin mt-1">{formatArea(project.areaM2)}</p>}
        </div>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
    </div>
  );
}

export function ImageGallery({ items, title }: { items: ImageKey[]; title: string }) {
  const [idx, setIdx] = useState<number | null>(null);
  const n = items.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));
  return (
    <>
      <div className="grid gap-4 md:grid-cols-6">
        {items.map((k, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            className={cn("group relative overflow-hidden rounded-sm bg-muted", i === 0 ? "aspect-[16/10] md:col-span-4 md:row-span-2 md:aspect-auto" : "aspect-[4/3] md:col-span-2")}
            aria-label={`عرض الصورة ${i + 1} بحجم أكبر`}
          >
            <img src={images[k]} alt={`صورة توضيحية ${i + 1} — ${title}`} loading="lazy" width={1280} height={960} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <IllustrativeBadge />
          </button>
        ))}
      </div>
      <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-6xl border-0 bg-overlay p-0 [&>button]:hidden" onKeyDown={(e) => { if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); }}>
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {idx !== null && (
            <div className="relative">
              <img src={images[items[idx] ?? items[0]!]} alt={`صورة توضيحية — ${title}`} className="max-h-[85vh] w-full object-contain" />
              <IllustrativeBadge />
              <button type="button" onClick={() => setIdx(null)} className="absolute top-3 left-3 rounded-full bg-on-image/90 p-2 text-forest" aria-label="إغلاق"><X className="size-5" /></button>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-on-image/90 p-2 text-forest" aria-label="السابق"><ChevronRight className="size-5" /></button>
                  <button type="button" onClick={() => go(1)} className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-on-image/90 p-2 text-forest" aria-label="التالي"><ChevronLeft className="size-5" /></button>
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
