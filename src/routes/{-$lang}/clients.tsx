import {publishedContentOptions} from "@/lib/published-content";
import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { CtaBand, PageHero, Reveal } from "@/components/site/primitives";
import { ClientLogoMarquee } from "@/components/site/ClientLogoMarquee";

export const Route = createFileRoute("/{-$lang}/clients")({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    return seo({ lang: params.lang, path: "/clients", title: t.clients.metaTitle, description: t.clients.metaDescription });
  },
  component: Clients,
});

function Clients() {
  const t = useT();
  const { clients } = useContent();
  return (
    <>
      <PageHero eyebrow={t.clients.label} title={t.clients.heroTitle} intro={t.clients.heroIntro} crumbs={[{ label: t.clients.label }]} />
      <section className="py-20 md:py-28">
        <Reveal>
          <ClientLogoMarquee items={clients} />
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
