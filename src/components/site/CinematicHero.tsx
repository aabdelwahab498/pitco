import { useContent } from "@/content";
import { workPhotography } from "@/content/photography";
import { useT } from "@/i18n";
import { LLink } from "@/i18n/LLink";
import { ArrowLink, Logo } from "./primitives";

/** Static villa entrance opening; the client film appears only in the finishing showcase. */
export function CinematicHero() {
  const t = useT();
  const { locale } = useContent();
  const poster = workPhotography.doorEntrance;

  return (
    <div className="relative isolate min-h-[100svh] overflow-hidden portrait:min-h-[calc(100svh-5rem)] landscape:min-h-[calc(100svh-5rem)] max-lg:landscape:min-h-[calc(100svh-9rem)] bg-deep">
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
      <div className="container-site pointer-events-none relative z-10 flex min-h-[100svh] flex-col portrait:min-h-[calc(100svh-5rem)] landscape:min-h-[calc(100svh-5rem)] max-lg:landscape:min-h-[calc(100svh-9rem)] justify-end pb-52 pt-32 text-on-image md:pb-40">
        <div className="dark mb-5 w-fit"><Logo className="size-20 md:size-24" /></div>
        <h1 className="max-w-3xl text-3xl font-light leading-[1.6] md:text-5xl">{t.home.identityTitle}</h1>
        <p className="mt-4 max-w-xl text-sm leading-8 text-on-image/85 md:text-base">{t.home.identityIntro}</p>
        <div className="pointer-events-auto mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <LLink to="/request-quote"><ArrowLink light>{t.common.requestQuote}</ArrowLink></LLink>
          <LLink to="/projects"><ArrowLink light>{t.home.exploreProjects}</ArrowLink></LLink>
          <LLink to="/services"><ArrowLink light>{t.home.exploreServices}</ArrowLink></LLink>
        </div>
      </div>
    </div>
  );
}
