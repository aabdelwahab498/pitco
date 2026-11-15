import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { workStages } from '@/content/photography';
import { useContent } from '@/content';
import { useT } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Label } from './primitives';
import { cn } from '@/lib/utils';

export function WorkStages() {
  const t = useT();
  const { locale } = useContent();
  const [active, setActive] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);
  const stage = workStages[active];
  const photo = stage?.photos[photoIndex];
  const selectStage = (index: number) => { setActive(index); setPhotoIndex(0); };
  const move = (direction: number) => {
    if (!stage) return;
    const next = photoIndex + direction;
    if (next >= 0 && next < stage.photos.length) setPhotoIndex(next);
    else {
      const index = (active + direction + workStages.length) % workStages.length;
      const nextStage = workStages[index];
      if (!nextStage) return;
      setActive(index);
      setPhotoIndex(direction > 0 ? 0 : nextStage.photos.length - 1);
    }
  };
  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.15 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible || !stage) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      if (photoIndex + 1 < stage.photos.length) setPhotoIndex(photoIndex + 1);
      else { setActive((active + 1) % workStages.length); setPhotoIndex(0); }
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [playing, visible, active, photoIndex, stage]);
  if (!stage || !photo) return null;
  return (
    <section ref={section} id="work-stages" className="border-y border-border py-16 scroll-mt-24 md:py-24">
      <div className="container-site">
        <Label n="02">{t.home.stagesLabel}</Label>
        <h2 className="mt-5 max-w-3xl text-3xl leading-[1.6] font-light md:text-4xl">{t.home.stagesTitle}</h2>
        <p className="mt-4 text-xs leading-7 text-muted-foreground">{t.home.stagesNote}</p>
        <div role="tablist" aria-label={t.home.stagesLabel} className="mt-9 grid grid-cols-3 border-b border-border">
          {workStages.map((item, index) => (
            <Button key={item.id} id={`stage-tab-${item.id}`} variant="ghost" role="tab" aria-selected={active === index} aria-controls="stage-panel" onClick={() => { selectStage(index); setPlaying(false); }} className={cn('h-auto min-h-24 flex-col items-start justify-start gap-3 whitespace-normal border-b-2 px-2 py-4 text-start md:px-5', active === index ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground')}>
              <span className="latin text-xs">0{index + 1}</span>
              <span className="text-xs leading-6 md:text-base">{t.home.stageNames[index]}</span>
            </Button>
          ))}
        </div>
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage.id}`} className="mt-7">
          <div className="relative isolate aspect-[3/4] overflow-hidden bg-muted sm:aspect-[4/3] md:aspect-[16/10]" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX;
            if (touchStart.current === null || end === undefined) return;
            const delta = end - touchStart.current;
            if (Math.abs(delta) > 45) { setPlaying(false); move((delta < 0 ? 1 : -1) * (locale === 'ar' ? -1 : 1)); }
            touchStart.current = null;
          }}>
            <div key={photo.id} className="animate-wipe absolute inset-0">
              <img src={photo.large} srcSet={photo.srcSet} sizes="(min-width: 1320px) 1240px, 100vw" width={photo.width} height={photo.height} alt={photo.alt[locale]} loading="lazy" className="size-full object-contain" />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
            <div className="min-w-0 max-w-xl"><h3 className="text-lg leading-8">{t.home.stageDetails[active]}</h3><p className="mt-2 text-xs leading-7 text-muted-foreground">{photo.caption[locale]}</p></div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" aria-label={t.home.previous} title={t.home.previous} onClick={() => { setPlaying(false); move(-1); }}><ChevronLeft className="size-4 rtl:rotate-180" /></Button>
              <Button variant="outline" size="icon" aria-label={playing ? t.home.pauseStages : t.home.playStages} title={playing ? t.home.pauseStages : t.home.playStages} onClick={() => setPlaying(!playing)}>{playing ? <Pause className="size-4" /> : <Play className="size-4" />}</Button>
              <Button variant="outline" size="icon" aria-label={t.home.next} title={t.home.next} onClick={() => { setPlaying(false); move(1); }}><ChevronRight className="size-4 rtl:rotate-180" /></Button>
            </div>
          </div>
          {stage.photos.length > 1 && <div className="mt-6 flex gap-3 overflow-x-auto pb-2">{stage.photos.map((item, index) => <Button key={item.id} variant="ghost" aria-label={t.home.stagePhoto(index + 1)} aria-pressed={photoIndex === index} onClick={() => { setPhotoIndex(index); setPlaying(false); }} className={cn('h-20 w-16 shrink-0 overflow-hidden border-2 p-0', photoIndex === index ? 'border-primary' : 'border-transparent opacity-60')}><img src={item.small} alt={item.alt[locale]} loading="lazy" className="size-full object-cover" /></Button>)}</div>}
        </div>
      </div>
    </section>
  );
}