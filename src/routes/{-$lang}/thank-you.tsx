import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Logo, WhatsAppLink, btn } from "@/components/site/primitives";

export const Route = createFileRoute("/{-$lang}/thank-you")({
  head: () => ({
    meta: [
      { title: "تم تسجيل النموذج — بيتكو PITCO" },
      { name: "description", content: "صفحة تأكيد نموذج طلب عرض السعر في النسخة التجريبية من موقع بيتكو." },
      { property: "og:title", content: "شكرًا لك — بيتكو" },
      { property: "og:description", content: "صفحة تأكيد نموذج بيتكو." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <section className="flex min-h-[90vh] items-center bg-sage pt-32 pb-20">
      <div className="container-site max-w-2xl text-center">
        <Logo className="mx-auto size-24" />
        <CheckCircle2 className="mx-auto mt-10 size-14 text-leaf" aria-hidden />
        <h1 className="mt-6 text-3xl font-bold text-forest md:text-5xl">شكرًا لاهتمامك بالتعامل مع بيتكو</h1>
        <p className="mx-auto mt-6 max-w-lg rounded-sm border border-forest/20 bg-card p-5 text-lg leading-8 text-charcoal">
          تم تسجيل بيانات النموذج في النسخة التجريبية فقط، ولم يتم إرسال طلب فعلي إلى الشركة.
        </p>
        <p className="mt-5 text-muted-foreground">للتواصل الفعلي الآن، يمكنك مراسلتنا مباشرة عبر واتساب.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className={btn.primary}>العودة للرئيسية</Link>
          <Link to="/projects" className={btn.outline}>تصفح سابقة أعمالنا</Link>
          <WhatsAppLink className={btn.outline} />
        </div>
      </div>
    </section>
  );
}
