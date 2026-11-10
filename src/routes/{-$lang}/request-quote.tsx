import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/company";
import { Breadcrumbs } from "@/components/site/primitives";
import { QuoteForm } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/{-$lang}/request-quote")({
  validateSearch: (s: Record<string, unknown>): { service?: string | undefined } => ({
    service: typeof s["service"] === "string" ? s["service"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "اطلب عرض سعر — بيتكو PITCO" },
      { name: "description", content: "شاركنا تفاصيل مشروعك في المقاولات أو التشطيبات أو اللاندسكيب أو حمامات السباحة واطلب عرض سعر من بيتكو." },
      { property: "og:title", content: "اطلب عرض سعر من بيتكو" },
      { property: "og:description", content: "نموذج طلب عرض سعر للأفراد والشركات." },
    ],
  }),
  component: RequestQuote,
});

function RequestQuote() {
  const { service } = Route.useSearch();
  return (
    <section className="bg-sage pt-36 pb-24 md:pb-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Breadcrumbs items={[{ label: "اطلب عرض سعر" }]} />
          <span className="eyebrow mt-6">اطلب عرض سعر</span>
          <h1 className="mt-5 text-4xl font-bold text-forest md:text-5xl md:leading-[1.2]">لنبدأ الحديث عن مشروعك</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">سواء كنت صاحب فيلا أو جهة تطوير، ثلاث خطوات قصيرة تساعدنا على فهم احتياجاتك.</p>
          <ul className="mt-10 space-y-4 border-t pt-8">
            <li><a href={company.phoneHref} className="flex items-center gap-3 text-forest hover:underline"><Phone className="size-5" aria-hidden /><span className="latin">{company.phone}</span></a></li>
            <li><a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-forest hover:underline"><MessageCircle className="size-5" aria-hidden />واتساب مباشر</a></li>
            <li><a href={`mailto:${company.email}`} className="flex items-center gap-3 text-forest hover:underline"><Mail className="size-5" aria-hidden /><span className="latin">{company.email}</span></a></li>
          </ul>
        </div>
        <div className="lg:col-span-8">
          <QuoteForm defaultService={service} />
        </div>
      </div>
    </section>
  );
}
