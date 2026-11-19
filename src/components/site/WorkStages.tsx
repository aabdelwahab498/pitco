import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { workStages, openingPhotography } from '@/content/photography';
import { useContent } from '@/content';
import { useT } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Label, Logo } from './primitives';
import { cn } from '@/lib/utils';
import { StageComparison } from './StageComparison';
import { LLink } from '@/i18n/LLink';
import { ArrowLink } from './primitives';

export function WorkStages({ opening = false }: { opening?: boolean }) {
  const t = useT();
  const { locale } = useContent();
  const [active, setActive] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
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
  const nextStage = workStages[active === 0 ? 1 : 2];
  const before = active === 2 ? workStages[0].photos[0] : photo;
  const after = active === 2 ? photo : nextStage.photos[0];
  return (
    <section ref={section} id="work-stages" className={cn('border-y border-border scroll-mt-24', opening ? 'pt-20 pb-12 md:pb-16' : 'py-16 md:py-24')}>
      {opening && <div className="relative isolate h-[520px] overflow-hidden bg-muted md:h-[560px]">
        <div className="absolute inset-0 grid grid-cols-3 gap-1 md:gap-2">
          {openingPhotography.map(({ photo, label }, index) => <figure key={photo.id} className="group relative min-w-0 overflow-hidden">
            <img src={photo.large} srcSet={photo.srcSet} sizes="33vw" width={photo.width} height={photo.height} alt={photo.alt[locale]} fetchPriority={index === 1 ? 'high' : 'auto'} className="size-full object-cover transition-transform duration-1000 saturate-[1.15] contrast-[1.05] motion-safe:group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-overlay/80 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-5 px-2 text-center text-xs leading-6 text-on-image md:bottom-8 md:px-6 md:text-lg"><span className="latin mb-2 block text-xs text-on-image/70">0{index + 1}</span>{label[locale]}</figcaption>
          </figure>)}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-overlay/70 via-overlay/30 to-transparent" />
        <div className="container-site relative py-7 text-on-image md:py-10">
          <div className="dark mb-5 w-fit"><Logo className="size-24 md:size-28" /></div>
          <h1 className="max-w-3xl text-3xl font-light leading-[1.6] md:text-4xl">{t.home.identityTitle}</h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-on-image/85">{t.home.identityIntro}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm"><LLink to="/request-quote"><ArrowLink light>{t.common.requestQuote}</ArrowLink></LLink><LLink to="/projects"><ArrowLink light>{t.home.exploreProjects}</ArrowLink></LLink><LLink to="/services"><ArrowLink light>{t.home.exploreServices}</ArrowLink></LLink></div>
        </div>
      </div>}
      <div className={cn('container-site', opening && 'pt-9 md:pt-12')}>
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
          <StageComparison key={`${active}-${photo.id}`} before={before} after={after} beforeLabel={t.home.stageNames[active === 2 ? 0 : active] ?? ''} afterLabel={t.home.stageNames[active === 0 ? 1 : 2] ?? ''} playing={playing} visible={visible} onManual={() => setPlaying(false)} />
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