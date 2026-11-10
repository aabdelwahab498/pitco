import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/company";
import { PageHero, btn } from "@/components/site/primitives";

export const Route = createFileRoute("/{-$lang}/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — بيتكو PITCO" },
      { name: "description", content: "تواصل مع بيتكو هاتفيًا أو عبر واتساب أو البريد الإلكتروني. التسعين الشمالي، التجمع الخامس، القاهرة الجديدة." },
      { property: "og:title", content: "تواصل مع بيتكو PITCO" },
      { property: "og:description", content: "هاتف، واتساب، بريد إلكتروني وعنوان بيتكو." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "يرجى إدخال الاسم").max(100),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/, "يرجى إدخال رقم هاتف صحيح"),
  message: z.string().trim().min(5, "يرجى كتابة رسالتك").max(1000),
});

function Contact() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const cards = [
    { icon: Phone, k: "الهاتف", v: <span className="latin">{company.phone}</span>, href: company.phoneHref },
    { icon: MessageCircle, k: "واتساب", v: "راسلنا مباشرة", href: company.whatsapp, ext: true },
    { icon: Mail, k: "البريد الإلكتروني", v: <span className="latin">{company.email}</span>, href: `mailto:${company.email}` },
  ];
  return (
    <>
      <PageHero eyebrow="تواصل معنا" title="يسعدنا الاستماع إلى تفاصيل مشروعك" intro="تواصل مع فريق بيتكو مباشرة عبر الهاتف أو واتساب، أو اطلب عرض سعر مفصلًا." crumbs={[{ label: "تواصل معنا" }]} />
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
              <h2 className="mt-6 text-2xl font-bold">العنوان</h2>
              <p className="mt-3 text-lg leading-8 text-deep-foreground/80">{company.address}</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className={btn.light}>افتح في خرائط Google</a>
              <Link to="/request-quote" className={btn.ghostLight}>اطلب عرض سعر <ArrowLeft className="size-4" aria-hidden /></Link>
            </div>
            <p className="mt-6 text-xs text-deep-foreground/55">رابط الخريطة يعتمد على العنوان العام لحين تحديد الموقع الدقيق.</p>
          </div>
          <form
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
              navigate({ to: "/thank-you" });
            }}
          >
            <h2 className="text-2xl font-bold text-forest">أرسل رسالة</h2>
            <p className="mt-2 text-sm text-muted-foreground">نموذج تجريبي — لن يتم إرسال الرسالة إلى الشركة حاليًا.</p>
            <div className="mt-8 space-y-5">
              {[{ n: "name", l: "الاسم" }, { n: "phone", l: "رقم الهاتف", t: "tel" }].map((f) => (
                <label key={f.n} className="block">
                  <span className="mb-2 block text-sm font-medium">{f.l}</span>
                  <input name={f.n} type={f.t ?? "text"} aria-invalid={!!errors[f.n]} className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-forest" />
                  {errors[f.n] && <span role="alert" className="mt-2 block text-sm text-destructive">{errors[f.n]}</span>}
                </label>
              ))}
              <label className="block">
                <span className="mb-2 block text-sm font-medium">الرسالة</span>
                <textarea name="message" rows={5} aria-invalid={!!errors["message"]} className="w-full rounded-sm border bg-background px-4 py-3 outline-none focus:border-forest" />
                {errors["message"] && <span role="alert" className="mt-2 block text-sm text-destructive">{errors["message"]}</span>}
              </label>
            </div>
            <button type="submit" className={`${btn.primary} mt-8 w-full`}>إرسال (تجريبي)</button>
          </form>
        </div>
      </section>
    </>
  );
}
