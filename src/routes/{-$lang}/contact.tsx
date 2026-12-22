import {publishedContentOptions} from "@/lib/published-content";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/contact.functions";
import { trackPixel } from "@/lib/meta-pixel";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useContent } from "@/content";
import { getT, langParam, seo, toLocale, useLocale, useT } from "@/i18n";
import { LLink as Link } from "@/i18n/LLink";
import { z } from "zod";
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero, btn } from "@/components/site/primitives";

export const Route = createFileRoute("/{-$lang}/contact")({
  loader: ({context})=>context.queryClient.ensureQueryData(publishedContentOptions),
  head: ({ params,loaderData }) => {
    const t = getT(toLocale(params.lang),loaderData);
    return seo({ lang: params.lang, path: "/contact", title: t.contact.metaTitle, description: t.contact.metaDescription });
  },
  component: Contact,
});

function Contact() {
  const navigate = useNavigate();
  const t = useT();
  const locale = useLocale();
  const { company } = useContent();
  const v = t.contact.v;
  const schema = z.object({
    name: z.string().trim().min(2, v.name).max(100, v.nameMax),
    phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/, v.phone),
    message: z.string().trim().min(5, v.message).max(1000, v.messageMax),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const send = useServerFn(submitContactMessage);
  const cards = [
    { icon: Phone, k: t.contact.phone, v: <span className="latin">{company.phone}</span>, href: company.phoneHref },
    { icon: MessageCircle, k: t.common.whatsapp, v: t.contact.directMessage, href: company.whatsapp, ext: true },
    { icon: Mail, k: t.contact.email, v: <span className="latin">{company.email}</span>, href: `mailto:${company.email}` },
  ];
  return (
    <>
      <PageHero eyebrow={t.contact.label} title={t.contact.heroTitle} intro={t.contact.heroIntro} crumbs={[{ label: t.contact.label }]} />
      <section className="py-20">
        <div className="container-site grid gap-px overflow-hidden rounded-sm border bg-border md:grid-cols-3">
          {cards.map((c) => (
            <a key={c.k} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group bg-card p-8 transition-colors hover:bg-sage">
              <c.icon className="size-6 text-leaf" aria-hidden />
              <p className="mt-6 text-sm text-muted-foreground">{c.k}</p>
              <p className="mt-1 text-xl font-semibold text-forest">{c.v}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-sm bg-deep p-8 text-deep-foreground md:p-12">
            <div>
              <MapPin className="size-7 text-sage" aria-hidden />
              <h2 className="mt-6 text-2xl font-bold">{t.contact.address}</h2>
              <p className="mt-3 text-lg leading-8 text-deep-foreground/80">{company.address}</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className={btn.light}>{t.contact.openMaps}</a>
              <Link to="/request-quote" className={btn.ghostLight}>{t.common.requestQuote} <ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden /></Link>
            </div>
            <p className="mt-6 text-xs text-deep-foreground/55">{t.contact.mapDisclosure}</p>
          </div>
          <form
            key={locale}
            noValidate
            className="rounded-sm border bg-card p-8 md:p-10"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = Object.fromEntries(new FormData(e.currentTarget));
              const r = schema.safeParse(fd);
              if (!r.success) {
                setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])));
                return;
              }
              setErrors({});
              setFailed(false);
              setBusy(true);
              send({ data: { ...r.data, locale } })
                .then(() => { trackPixel("Contact"); return navigate({ to: "/{-$lang}/thank-you", params: { lang: langParam(locale) } }); })
                .catch(() => setFailed(true))
                .finally(() => setBusy(false));
            }}
          >
            <h2 className="text-2xl font-bold text-forest">{t.contact.formTitle}</h2>
                        <div className="mt-8 space-y-5">
              {[{ n: "name", l: t.contact.name }, { n: "phone", l: t.contact.phoneNumber, t: "tel" }].map((f) => (
                <label key={f.n} className="block">
                  <span className="mb-2 block text-sm font-medium">{f.l}</span>
                  <input name={f.n} type={f.t ?? "text"} aria-invalid={!!errors[f.n]} className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-forest" />
                  {errors[f.n] && <span role="alert" className="mt-2 block text-sm text-destructive">{errors[f.n]}</span>}
                </label>
              ))}
              <label className="block">
                <span className="mb-2 block text-sm font-medium">{t.contact.message}</span>
                <textarea name="message" rows={5} aria-invalid={!!errors["message"]} className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-forest" />
                {errors["message"] && <span role="alert" className="mt-2 block text-sm text-destructive">{errors["message"]}</span>}
              </label>
            </div>
            {failed && <p role="alert" className="mt-6 text-sm text-destructive">{t.contact.sendError}</p>}
            <button type="submit" disabled={busy} className={`${btn.primary} mt-8 w-full disabled:opacity-60`}>{busy ? t.contact.sending : t.contact.submit}</button>
          </form>
        </div>
      </section>
    </>
  );
}
