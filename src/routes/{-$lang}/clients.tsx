import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { CtaBand, PageHero, Reveal } from "@/components/site/primitives";
import { ClientLogoGrid } from "@/components/site/ClientLogoGrid";

export const Route = createFileRoute("/{-$lang}/clients")({
  head: ({ params }) => {
    const t = getT(toLocale(params.lang));
    return seo({ lang: params.lang, path: "/clients", title: t.clients.metaTitle, description: t.clients.metaDescription });
  },
  component: Clients,
});

function Clients() {
  const t = useT();
  const { clientGroups } = useContent();
  return (
    <>
      <PageHero eyebrow={t.clients.label} title={t.clients.heroTitle} intro={t.clients.heroIntro} crumbs={[{ label: t.clients.label }]} />
      <section className="py-24 md:py-32">
        <div className="container-site space-y-16">
          {clientGroups.map((g) => (
            <Reveal key={g.title}>
              <h2 className="mb-6 text-2xl font-bold text-forest">{g.title}</h2>
              <ClientLogoGrid items={g.items} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
