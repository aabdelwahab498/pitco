import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { workStages } from '@/content/photography';
import { useContent } from '@/content';
import { useT } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Label } from './primitives';
import { cn } from '@/lib/utils';
import { StageComparison } from './StageComparison';
import { OpeningShowcase } from './OpeningShowcase';

export function WorkStages({ opening = false }: { opening?: boolean }) {
  const t = useT();
  const { locale } = useContent();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const stage = workStages[active];
  const move = (direction: number) => setActive((active + direction + workStages.length) % workStages.length);
  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.15 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => { if (!document.hidden) setActive((active + 1) % workStages.length); }, 6000);
    return () => window.clearTimeout(timer);
  }, [playing, visible, active]);
  if (!stage) return null;
  return (
    <section ref={section} id="work-stages" className={cn('border-y border-border scroll-mt-24', opening ? 'pt-20 pb-12 md:pb-16' : 'py-16 md:py-24')}>
      {opening && <OpeningShowcase />}
      <div className={cn('container-site', opening && 'pt-9 md:pt-12')}>
        <Label n="02">{t.home.stagesLabel}</Label>
        <h2 className="mt-5 max-w-3xl text-3xl leading-[1.6] font-light md:text-4xl">{t.home.stagesTitle}</h2>
        <p className="mt-4 text-xs leading-7 text-muted-foreground">{t.home.stagesNote}</p>
        <div role="tablist" aria-label={t.home.stagesLabel} className="mt-9 grid grid-cols-2 border-b md:grid-cols-4 border-border">
          {workStages.map((item, index) => (
            <Button key={item.id} id={`stage-tab-${item.id}`} variant="ghost" role="tab" aria-selected={active === index} aria-controls="stage-panel" onClick={() => { setActive(index); setPlaying(false); }} className={cn('h-auto min-h-24 flex-col items-start justify-start gap-3 whitespace-normal border-b-2 px-2 py-4 text-start md:px-5', active === index ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground')}>
              <span className="latin text-xs">0{index + 1}</span>
              <span className="text-xs leading-6 md:text-base">{item.label[locale]}</span>
            </Button>
          ))}
        </div>
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage.id}`} className="mt-7">
          <StageComparison key={stage.id} before={stage.before} after={stage.after} beforeLabel={t.home.stageNames[0] ?? ''} afterLabel={t.home.stageNames[2] ?? ''} playing={playing} visible={visible} onManual={() => setPlaying(false)} />
          <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
            <div className="min-w-0 max-w-xl"><h3 className="text-lg leading-8">{stage.label[locale]}</h3><p className="mt-2 text-xs leading-7 text-muted-foreground">{stage.before.caption[locale]} ← {stage.after.alt[locale]}</p></div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" aria-label={t.home.previous} title={t.home.previous} onClick={() => { setPlaying(false); move(-1); }}><ChevronLeft className="size-4 rtl:rotate-180" /></Button>
              <Button variant="outline" size="icon" aria-label={playing ? t.home.pauseStages : t.home.playStages} title={playing ? t.home.pauseStages : t.home.playStages} onClick={() => setPlaying(!playing)}>{playing ? <Pause className="size-4" /> : <Play className="size-4" />}</Button>
              <Button variant="outline" size="icon" aria-label={t.home.next} title={t.home.next} onClick={() => { setPlaying(false); move(1); }}><ChevronRight className="size-4 rtl:rotate-180" /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}