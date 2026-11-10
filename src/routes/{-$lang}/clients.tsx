import { createFileRoute } from "@tanstack/react-router";
import { clientGroups } from "@/content/clients";
import { CtaBand, PageHero, Reveal } from "@/components/site/primitives";
import { ClientLogoGrid } from "@/components/site/ClientLogoGrid";

export const Route = createFileRoute("/{-$lang}/clients")({
  head: () => ({
    meta: [
      { title: "عملاؤنا وجهات المشروعات — بيتكو PITCO" },
      { name: "description", content: "جهات ومنشآت وردت ضمن سابقة أعمال بيتكو في الرياضة والصناعة والسياحة والتعليم." },
      { property: "og:title", content: "عملاء وجهات مشروعات بيتكو" },
      { property: "og:description", content: "أسماء ارتبطت بسابقة أعمال بيتكو منذ 1997." },
    ],
  }),
  component: Clients,
});

function Clients() {
  return (
    <>
      <PageHero eyebrow="عملاؤنا" title="جهات ومنشآت في سابقة أعمالنا" intro="أسماء وردت ضمن مشروعات بيتكو كما في بيانات الشركة. يتم عرضها بالاسم لحين اعتماد الشعارات الرسمية، ولا يُقصد بها ادعاء شراكة أو تزكية." crumbs={[{ label: "عملاؤنا" }]} />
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
