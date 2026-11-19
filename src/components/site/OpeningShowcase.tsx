import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { openingSpecialties } from '@/content/photography';
import { useContent } from '@/content';
import { useT } from '@/i18n';
import { Logo, ArrowLink } from './primitives';
import { LLink } from '@/i18n/LLink';

const TICK_MS = 6000;

/**
 * Opening hero: four specialty panels that rotate positions (FLIP) while each
 * panel crossfades through its own photos. Auto-rotation runs only with
 * motion allowed, while visible, and while the tab is focused.
 */
export function OpeningShowcase() {
  const t = useT();
  const { locale } = useContent();
  const [order, setOrder] = useState<number[]>(openingSpecialties.map((_, i) => i));
  const [photoTick, setPhotoTick] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panels = useRef(new Map<string, HTMLElement>());
  const prevRects = useRef(new Map<string, DOMRect>());

  useEffect(() => {
    setEnabled(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.2 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || !visible) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      panels.current.forEach((el, key) => prevRects.current.set(key, el.getBoundingClientRect()));
      setOrder((current) => [...current.slice(1), current[0]!]);
      setPhotoTick((tick) => tick + 1);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [enabled, visible]);

  useLayoutEffect(() => {
    if (prevRects.current.size === 0) return;
    panels.current.forEach((el, key) => {
      const prev = prevRects.current.get(key);
      if (!prev) return;
      const now = el.getBoundingClientRect();
      const dx = prev.left - now.left;
      const dy = prev.top - now.top;
      if (!dx && !dy) return;
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      requestAnimationFrame(() => {
        el.style.transition = 'transform 1s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = '';
      });
    });
    prevRects.current.clear();
  }, [order]);

  const brand = (
    <>
      <div className="dark mb-5 w-fit"><Logo className="size-24 md:size-28" /></div>
      <h1 className="max-w-3xl text-3xl font-light leading-[1.6] md:text-4xl">{t.home.identityTitle}</h1>
      <p className="mt-4 max-w-xl text-sm leading-8 opacity-85">{t.home.identityIntro}</p>
      <div className="pointer-events-auto mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <LLink to="/request-quote"><ArrowLink light>{t.common.requestQuote}</ArrowLink></LLink>
        <LLink to="/projects"><ArrowLink light>{t.home.exploreProjects}</ArrowLink></LLink>
        <LLink to="/services"><ArrowLink light>{t.home.exploreServices}</ArrowLink></LLink>
      </div>
    </>
  );

  return (
    <div ref={root}>
      <div className="bg-primary text-primary-foreground md:hidden">
        <div className="container-site py-7">{brand}</div>
      </div>
      <div className="relative isolate overflow-hidden bg-muted">
        <div className="grid grid-cols-2 gap-1 md:grid-cols-4 md:gap-2">
        {order.map((specialtyIndex) => {
          const specialty = openingSpecialties[specialtyIndex]!;
          const photo = specialty.photos[photoTick % specialty.photos.length]!;
          return (
            <figure
              key={specialty.id}
              ref={(el) => { if (el) panels.current.set(specialty.id, el); else panels.current.delete(specialty.id); }}
              className="group relative h-[300px] min-w-0 overflow-hidden md:h-[560px]"
            >
              {specialty.photos.map((item, index) => (
                <img
                  key={item.id}
                  src={item.large}
                  srcSet={item.srcSet}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  width={item.width}
                  height={item.height}
                  alt={item.alt[locale]}
                  loading={index === 0 && photoTick === 0 ? undefined : 'lazy'}
                  fetchPriority={specialtyIndex === 0 && index === 0 ? 'high' : 'auto'}
                  aria-hidden={item.id !== photo.id}
                  className={`absolute inset-0 size-full object-cover saturate-[1.15] contrast-[1.05] transition-opacity duration-1000 ${item.id === photo.id ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-overlay/85 via-overlay/40 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-4 px-3 text-center text-on-image md:bottom-7 md:px-4">
                <span className="latin mb-1 block text-[11px] text-on-image/70 md:mb-2 md:text-xs">0{specialtyIndex + 1}</span>
                <span className="block text-xs leading-6 md:text-lg md:leading-8">{specialty.label[locale]}</span>
                <span className="mt-1 hidden text-[11px] leading-5 text-on-image/75 md:block">{specialty.description[locale]}</span>
                {specialty.illustrative && <span className="mt-2 inline-block rounded-full border border-on-image/40 px-2 py-0.5 text-[10px] text-on-image/80">{t.common.illustrative}</span>}
              </figcaption>
            </figure>
          );
        })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-2/3 bg-gradient-to-b from-overlay/75 via-overlay/35 to-transparent md:block" />
        <div className="container-site pointer-events-none absolute inset-x-0 top-0 hidden py-7 text-on-image md:block md:py-10">{brand}</div>
      </div>
    </div>
  );
}
