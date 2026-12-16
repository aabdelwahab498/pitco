import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useContent } from "@/content";
import { usePhotography } from "@/content/cms-context";
import { workPhotography, type WorkPhoto } from "@/content/photography";
import { useT } from "@/i18n";
import { LLink } from "@/i18n/LLink";
import { pickCinematicSource, shouldLoadCinematicVideo } from "@/lib/cinematic-video";
import { cn } from "@/lib/utils";
import { ArrowLink, Logo } from "./primitives";

type PlaybackState = "loading" | "playing" | "paused" | "ended";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

/** Full-screen cinematic opening. The film loads only after the static, usable hero has rendered. */
export function CinematicHero() {
  const t = useT();
  const { locale } = useContent();
  const { opening } = usePhotography();
  const poster: WorkPhoto = opening[0]?.photos[0] ?? workPhotography.doorEntrance;
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [source, setSource] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ended, setEnded] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [playback, setPlayback] = useState<PlaybackState>("loading");

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    if (!shouldLoadCinematicVideo({
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      saveData: connection?.saveData ?? false,
      effectiveType: connection?.effectiveType,
    })) return;

    let cancelled = false;
    const load = () => { if (!cancelled) setSource(pickCinematicSource(window.innerWidth)); };
    const id = window.setTimeout(load, 900);
    return () => { cancelled = true; window.clearTimeout(id); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.12 },
    );
    if (root.current) observer.observe(root.current);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !ready || ended || failed || skipped) return;
    if (inView && tabVisible && !userPaused.current) {
      video.play().catch(() => setPlayback("paused"));
    } else {
      video.pause();
    }
  }, [inView, tabVisible, ready, ended, failed, skipped]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted, source]);

  const play = (fromStart = false) => {
    const video = videoRef.current;
    if (!video) return;
    if (fromStart) {
      video.currentTime = 0;
      setEnded(false);
    }
    userPaused.current = false;
    video.play().catch(() => setPlayback("paused"));
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (ended) { play(true); return; }
    if (video.paused) { play(); return; }
    userPaused.current = true;
    video.pause();
  };

  const skipVideo = () => {
    userPaused.current = true;
    videoRef.current?.pause();
    setSkipped(true);
    setPlayback("paused");
    const content = document.getElementById("homepage-content");
    if (!content) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    content.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    content.focus({ preventScroll: true });
  };

  const showVideo = source !== null && !failed && !skipped;
  const showFrame = ready && !ended && !failed && !skipped;
  const showControls = ready && !failed && !skipped;

  return (
    <div ref={root} className="relative isolate min-h-[100svh] overflow-hidden portrait:min-h-[calc(100svh-5rem)] landscape:min-h-[calc(100svh-5rem)] max-lg:landscape:min-h-[calc(100svh-9rem)] bg-deep" aria-label={t.home.video.label}>
      <img
        src={poster.large}
        srcSet={poster.srcSet}
        sizes="100vw"
        width={poster.width}
        height={poster.height}
        alt={poster.alt[locale]}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-overlay/90 via-overlay/25 to-overlay/55" />
      {/* The film carries its own logo and caption: wide screens show it full-bleed without the site text; upright screens show it uncropped above the text. */}
      {showVideo && (
        <video
          ref={videoRef}
          src={source}
          className={cn(
            "absolute inset-x-0 top-0 aspect-video w-full object-cover transition-opacity duration-700 landscape:inset-0 landscape:aspect-auto landscape:size-full",
            showFrame ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          autoPlay
          muted
          playsInline
          controls={false}
          loop={false}
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
          onPlaying={() => { setReady(true); setPlayback("playing"); }}
          onPause={() => { if (!ended) setPlayback("paused"); }}
          onEnded={() => { setEnded(true); setPlayback("ended"); }}
          onError={() => { setFailed(true); setReady(false); }}
        />
      )}

      <div
        className={cn(
          "container-site pointer-events-none relative z-10 flex min-h-[100svh] flex-col portrait:min-h-[calc(100svh-5rem)] landscape:min-h-[calc(100svh-5rem)] max-lg:landscape:min-h-[calc(100svh-9rem)] justify-end pb-52 pt-32 text-on-image transition-opacity duration-500 md:pb-40",
          showVideo && "portrait:pt-[calc(56.25vw+4.5rem)]",
          showFrame && "landscape:invisible landscape:absolute landscape:inset-0 landscape:opacity-0",
        )}
      >
        <div className={cn("dark mb-5 w-fit", showVideo && "portrait:hidden")}><Logo className="size-20 md:size-24" /></div>
        <h1 className="max-w-3xl text-3xl font-light leading-[1.6] md:text-5xl">{t.home.identityTitle}</h1>
        <p className="mt-4 max-w-xl text-sm leading-8 text-on-image/85 md:text-base">{t.home.identityIntro}</p>
        <div className="pointer-events-auto mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <LLink to="/request-quote"><ArrowLink light>{t.common.requestQuote}</ArrowLink></LLink>
          <LLink to="/projects"><ArrowLink light>{t.home.exploreProjects}</ArrowLink></LLink>
          <LLink to="/services"><ArrowLink light>{t.home.exploreServices}</ArrowLink></LLink>
        </div>
      </div>

      {showVideo && !ended && (
        <button
          type="button"
          onClick={skipVideo}
          className="absolute left-1/2 z-30 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 border border-on-image/40 bg-overlay/60 px-3 text-xs text-on-image backdrop-blur-md transition-colors hover:bg-on-image hover:text-deep portrait:left-5 portrait:top-[calc(56.25vw+0.75rem)] portrait:translate-x-0 landscape:top-28 sm:px-4 sm:text-sm"
        >
          <span>{t.home.video.skip}</span>
          <ArrowDown className="size-4" aria-hidden="true" />
        </button>
      )}

      {showControls && (
        <div className="absolute end-5 z-20 flex gap-2 portrait:top-[calc(56.25vw+0.75rem)] landscape:top-28 md:end-10" dir="ltr" aria-label={t.home.video.controls}>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={ended ? t.home.video.replay : playback === "playing" ? t.home.video.pause : t.home.video.play}
            title={ended ? t.home.video.replay : playback === "playing" ? t.home.video.pause : t.home.video.play}
            className="flex size-11 items-center justify-center border border-on-image/30 bg-overlay/30 text-on-image backdrop-blur-md transition-colors hover:bg-on-image hover:text-deep"
          >
            {ended ? <RotateCcw className="size-4" /> : playback === "playing" ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          {!ended && <button
            type="button"
            onClick={() => play(true)}
            aria-label={t.home.video.replay}
            title={t.home.video.replay}
            className="flex size-11 items-center justify-center border border-on-image/30 bg-overlay/30 text-on-image backdrop-blur-md transition-colors hover:bg-on-image hover:text-deep"
          >
            <RotateCcw className="size-4" />
          </button>}
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? t.home.video.unmute : t.home.video.mute}
            title={muted ? t.home.video.unmute : t.home.video.mute}
            aria-pressed={!muted}
            className="flex size-11 items-center justify-center border border-on-image/30 bg-overlay/30 text-on-image backdrop-blur-md transition-colors hover:bg-on-image hover:text-deep"
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
