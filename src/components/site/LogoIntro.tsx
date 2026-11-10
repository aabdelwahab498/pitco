import { useEffect, useRef, useState } from "react";
import { useT } from "@/i18n";
import logoAsset from "@/assets/pitco-logo-transparent.png.asset.json";

export const INTRO_KEY = "pitco-intro-seen";

/** Runs before hydration: marks the session as already-introduced so the SSR overlay never flashes. */
export const introBootScript = `try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-done");else document.documentElement.classList.add("intro-playing")}catch(e){document.documentElement.classList.add("intro-done")}`;

const EASE = "cubic-bezier(0.65, 0, 0.2, 1)";

/**
 * Mask-based drawing reveal of the real PNG logo (no vector source exists, so no fake paths),
 * then a FLIP flight onto the header logo ([data-header-logo]).
 */
export function LogoIntro() {
  const [gone, setGone] = useState(false);
  const t = useT();
  const stage = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const sketch = useRef<HTMLImageElement>(null);
  const color = useRef<HTMLImageElement>(null);
  const pen = useRef<HTMLSpanElement>(null);
  const anims = useRef<Animation[]>([]);

  const finish = () => {
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* ignore */ }
    anims.current.forEach((a) => a.cancel());
    document.documentElement.classList.remove("intro-playing");
    document.documentElement.classList.add("intro-done");
    document.body.style.overflow = "";
    setGone(true);
  };

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-done")) { setGone(true); return; }
    const s = stage.current, l = logo.current, sk = sketch.current, c = color.current, p = pen.current;
    if (!s || !l || !sk || !c || !p) return;
    document.body.style.overflow = "hidden";
    const run = (el: Element, k: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(k, { fill: "both", ...o });
      anims.current.push(a);
      return a;
    };
    const start = () => {
      // Phase 2: sketch drawn top→bottom (roof, greenery, wordmark, small text), pen line leads.
      run(sk, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], { delay: 250, duration: 1350, easing: EASE });
      run(p, [{ top: "0%", opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.92 }, { top: "100%", opacity: 0 }], { delay: 250, duration: 1350, easing: EASE });
      // Phase 3: original colours fill in.
      run(c, [{ clipPath: "inset(0 0 100% 0)", opacity: 0.4 }, { clipPath: "inset(0 0 0% 0)", opacity: 1 }], { delay: 1350, duration: 650, easing: EASE });
      run(sk, [{ opacity: 1 }, { opacity: 0 }], { delay: 1800, duration: 300 });
      // Phase 4: FLIP to the real header logo.
      const flight = window.setTimeout(() => {
        const target = document.querySelector<HTMLElement>("[data-header-logo]");
        const from = l.getBoundingClientRect();
        const to = target?.getBoundingClientRect();
        const dx = to ? to.left + to.width / 2 - (from.left + from.width / 2) : 0;
        const dy = to ? to.top + to.height / 2 - (from.top + from.height / 2) : -from.top;
        const sc = to ? to.width / from.width : 0.1;
        run(l, [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${sc})` }], { duration: 800, easing: EASE });
        run(s, [{ opacity: 1 }, { opacity: 0 }], { delay: 250, duration: 550, easing: "ease-out" });
        anims.current.at(-1)!.onfinish = finish;
      }, 2100);
      return () => window.clearTimeout(flight);
    };
    let cleanup: (() => void) | undefined;
    const img = new Image();
    img.src = logoAsset.url;
    img.decode().catch(() => {}).finally(() => { cleanup = start(); });
    return () => { cleanup?.(); anims.current.forEach((a) => a.cancel()); document.body.style.overflow = ""; };
  }, []);

  if (gone) return null;
  return (
    <div className="logo-intro fixed inset-0 z-[100]" aria-hidden={false} role="presentation">
      <div ref={stage} className="absolute inset-0 bg-intro" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div ref={logo} className="relative aspect-square w-[70vw] max-w-[420px] will-change-transform">
          <img ref={sketch} src={logoAsset.url} alt="" className="absolute inset-0 size-full object-contain" style={{ clipPath: "inset(0 0 100% 0)", filter: "grayscale(1) brightness(0.35) opacity(0.5)" }} />
          <img ref={color} src={logoAsset.url} alt={t.common.logoAlt} className="absolute inset-0 size-full object-contain" style={{ clipPath: "inset(0 0 100% 0)" }} />
          <span ref={pen} className="absolute inset-x-[8%] h-px bg-forest/60" style={{ top: 0, opacity: 0 }} />
        </div>
      </div>
      <button type="button" onClick={finish} className="label-en absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-charcoal">
        {t.common.intro.skip}
      </button>
    </div>
  );
}
