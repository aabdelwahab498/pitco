import { Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { useContent } from "@/content";
import { useT } from "@/i18n";
import { LLink } from "@/i18n/LLink";

export function WhatsAppCTA() {
  const t = useT();
  const { company } = useContent();
  return (
    <>
      <div className="fixed bottom-6 end-6 z-40 hidden flex-col items-center gap-3 md:flex">
        <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex size-11 items-center justify-center rounded-full border border-charcoal/15 bg-background text-charcoal shadow-md transition-transform hover:scale-105"><Facebook className="size-5" /></a>
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-11 items-center justify-center rounded-full border border-charcoal/15 bg-background text-charcoal shadow-md transition-transform hover:scale-105"><Instagram className="size-5" /></a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsappCta} className="flex size-14 items-center justify-center rounded-full bg-forest text-primary-foreground shadow-lg transition-transform hover:scale-105"><MessageCircle className="size-6" /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto_auto_1.4fr] border-t bg-background/95 backdrop-blur md:hidden">
        <a href={company.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><Phone className="size-5" aria-hidden />{t.common.call}</a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><MessageCircle className="size-5" aria-hidden />{t.common.whatsapp}</a>
        <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex items-center px-3 text-forest"><Facebook className="size-5" /></a>
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center px-3 text-forest"><Instagram className="size-5" /></a>
        <LLink to="/request-quote" className="flex items-center justify-center bg-charcoal text-sm font-semibold text-on-image">{t.common.quoteShort}</LLink>
      </div>
    </>
  );
}
