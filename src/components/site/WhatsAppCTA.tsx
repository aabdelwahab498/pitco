import { Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { useContactLinks } from "@/hooks/use-site-settings";
import { useT } from "@/i18n";
import { LLink } from "@/i18n/LLink";

export function WhatsAppCTA() {
  const t = useT();
  const company = useContactLinks();
  return (
    <>
      <div className="fixed bottom-6 end-6 z-40 hidden flex-col items-center gap-3 lg:flex">
        <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex size-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md transition-transform hover:scale-105"><Facebook className="size-5" /></a>
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-11 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white shadow-md transition-transform hover:scale-105"><Instagram className="size-5" /></a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsappCta} className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle className="size-6" /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto_auto_1.4fr] border-t bg-background/95 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden">
        <a href={company.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><Phone className="size-5" aria-hidden />{t.common.call}</a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-xs text-[#25D366]"><MessageCircle className="size-5" aria-hidden />{t.common.whatsapp}</a>
        <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex items-center px-3 text-[#1877F2]"><Facebook className="size-5" /></a>
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center px-3 text-[#E4405F]"><Instagram className="size-5" /></a>
        <LLink to="/request-quote" className="flex items-center justify-center bg-primary text-sm font-semibold text-primary-foreground">{t.common.quoteShort}</LLink>
      </div>
    </>
  );
}
