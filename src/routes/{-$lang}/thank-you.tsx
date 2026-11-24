import {publishedContentOptions} from "@/lib/published-content";
import { createFileRoute } from "@tanstack/react-router";
import { getT, seo, toLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { CheckCircle2 } from "lucide-react";
import { Logo, WhatsAppLink, btn } from "@/components/site/primitives";

export const Route = createFileRoute("/{-$lang}/thank-you")({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    const m = seo({ lang: params.lang, path: "/thank-you", title: t.thankyou.metaTitle, description: t.thankyou.metaDescription });
    return { ...m, meta: [...m.meta, { name: "robots", content: "noindex" }] };
  },
  component: ThankYou,
});

function ThankYou() {
  const { thankyou: t } = useT();
  return (
    <section className="flex min-h-[90vh] items-center bg-sage pt-32 pb-20">
      <div className="container-site max-w-2xl text-center">
        <Logo className="mx-auto size-24" />
        <CheckCircle2 className="mx-auto mt-10 size-14 text-leaf" aria-hidden />
        <h1 className="mt-6 text-3xl font-bold text-forest md:text-5xl">{t.heading}</h1>
        <p className="mx-auto mt-6 max-w-lg rounded-sm border border-forest/20 bg-card p-5 text-lg leading-8 text-charcoal">
          {t.disclosure}
        </p>
        <p className="mt-5 text-muted-foreground">{t.contact}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className={btn.primary}>{t.home}</Link>
          <Link to="/projects" className={btn.outline}>{t.projects}</Link>
          <WhatsAppLink className={btn.outline} />
        </div>
      </div>
    </section>
  );
}
