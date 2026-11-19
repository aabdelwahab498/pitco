import { useEffect, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import type { WorkPhoto } from '@/content/photography';
import { useContent } from '@/content';
import { useT } from '@/i18n';

export function StageComparison({ before, after, beforeLabel, afterLabel, playing, visible, onManual }: { before: WorkPhoto; after: WorkPhoto; beforeLabel: string; afterLabel: string; playing: boolean; visible: boolean; onManual?: () => void }) {
  const { locale } = useContent();
  const t = useT();
  const [position, setPosition] = useState(0);
  useEffect(() => {
    if (!playing || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let start: number | undefined;
    const animate = (time: number) => {
      start ??= time;
      const elapsed = Math.max(0, time - start - 700);
      setPosition(Math.min(100, elapsed / 3800 * 100));
      if (elapsed < 3800) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible]);
  const image = (photo: WorkPhoto) => <img src={photo.large} srcSet={photo.srcSet} sizes="(min-width: 1320px) 1240px, 100vw" width={photo.width} height={photo.height} alt={photo.alt[locale]} loading="lazy" className="size-full object-contain" />;
  return <div className="relative isolate aspect-[3/4] overflow-hidden bg-muted sm:aspect-[4/3] md:aspect-[16/10]" dir="ltr">
    <div className="absolute inset-0">{image(before)}</div>
    <div className="absolute inset-0 bg-muted" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>{image(after)}</div>
    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between gap-5 p-4 text-xs text-on-image" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <span className="bg-overlay/80 px-3 py-2">{afterLabel}</span><span className="bg-overlay/80 px-3 py-2">{beforeLabel}</span>
    </div>
    <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-on-image" style={{ left: `${position}%` }}>
      <span className="absolute top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-on-image bg-overlay text-on-image"><ChevronsLeftRight className="size-5" /></span>
    </div>
    <input type="range" min={0} max={100} step={1} value={position} aria-label={t.home.compareStages} onChange={(event) => { onManual?.(); setPosition(Number(event.target.value)); }} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
  </div>;
}