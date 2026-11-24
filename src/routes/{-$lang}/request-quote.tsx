import {publishedContentOptions} from "@/lib/published-content";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useContent } from "@/content";
import { getT, seo, toLocale, useT } from "@/i18n";
import { Breadcrumbs } from "@/components/site/primitives";
import { QuoteForm } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/{-$lang}/request-quote")({
  validateSearch: (s: Record<string, unknown>): { service?: string | undefined } => ({
    service: typeof s["service"] === "string" ? s["service"] : undefined,
  }),
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    return seo({ lang: params.lang, path: "/request-quote", title: t.quote.metaTitle, description: t.quote.metaDescription });
  },
  component: RequestQuote,
});

function RequestQuote() {
  const { service } = Route.useSearch();
  const t = useT();
  const { company } = useContent();
  return (
    <section className="bg-sage pt-36 pb-24 md:pb-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Breadcrumbs items={[{ label: t.common.requestQuote }]} />
          <span className="eyebrow mt-6">{t.common.requestQuote}</span>
          <h1 className="mt-5 text-4xl font-bold text-forest md:text-5xl md:leading-[1.2]">{t.quote.heading}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{t.quote.intro}</p>
          <ul className="mt-10 space-y-4 border-t pt-8">
            <li><a href={company.phoneHref} className="flex items-center gap-3 text-forest hover:underline"><Phone className="size-5" aria-hidden /><span className="latin">{company.phone}</span></a></li>
            <li><a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-forest hover:underline"><MessageCircle className="size-5" aria-hidden />{t.quote.directWhatsapp}</a></li>
            <li><a href={`mailto:${company.email}`} className="flex items-center gap-3 text-forest hover:underline"><Mail className="size-5" aria-hidden /><span className="latin">{company.email}</span></a></li>
          </ul>
        </div>
        <div className="lg:col-span-8">
          <QuoteForm key={t.quote.heading} defaultService={service} />
        </div>
      </div>
    </section>
  );
}
