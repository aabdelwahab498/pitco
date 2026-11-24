import { Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { useContactLinks } from "@/hooks/use-site-settings";
import { useT } from "@/i18n";
import { LLink } from "@/i18n/LLink";
import { supabase } from "@/integrations/supabase/client";
import { socialPlatformByKey, type SocialKey } from "@/lib/social-links";

/** Only platforms whose company page link the staff has actually added are shown. */
const socialTone: Record<SocialKey, string> = {
  facebook: "bg-[#1877F2] text-white",
  instagram: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white",
};

/** Adds one to the anonymous daily click total shown in the admin report; editor previews are not counted. */
function countClick(platform: SocialKey, placement: "floating" | "mobile_bar") {
  if (location.hostname === "localhost" || location.hostname.startsWith("id-preview--")) return;
  void supabase.rpc("record_social_click", { click_platform: platform, click_placement: placement });
}

export function WhatsAppCTA() {
  const t = useT();
  const company = useContactLinks();
  const social: { key: SocialKey; href: string }[] = [
    company.facebook ? { key: "facebook", href: company.facebook } : null,
    company.instagram ? { key: "instagram", href: company.instagram } : null,
  ].filter((entry): entry is { key: SocialKey; href: string } => entry !== null);
  const mobileColumns = ["1fr", "1fr", ...social.map(() => "auto"), "1.4fr"].join(" ");

  return (
    <>
      <div className="fixed bottom-6 end-6 z-40 hidden flex-col items-center gap-3 lg:flex">
        {social.map(({ key, href }) => (
          <a
            key={key}
            href={href}
            onClick={() => { window.__lovableEvents?.track?.("project.social_link_clicked", { platform: key, placement: "floating" }); countClick(key, "floating"); }}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${socialPlatformByKey[key].latin} — PITCO`}
            className={`flex size-11 items-center justify-center rounded-full shadow-md transition-transform hover:scale-105 ${socialTone[key]}`}
          >
            {key === "facebook" ? <Facebook className="size-5" /> : <Instagram className="size-5" />}
          </a>
        ))}
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsappCta} className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle className="size-6" /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid border-t bg-background/95 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden" style={{ gridTemplateColumns: mobileColumns }}>
        <a href={company.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-xs text-forest"><Phone className="size-5" aria-hidden />{t.common.call}</a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-xs text-[#25D366]"><MessageCircle className="size-5" aria-hidden />{t.common.whatsapp}</a>
        {social.map(({ key, href }) => (
          <a key={key} href={href} onClick={() => { window.__lovableEvents?.track?.("project.social_link_clicked", { platform: key, placement: "mobile_bar" }); countClick(key, "mobile_bar"); }} target="_blank" rel="noopener noreferrer" aria-label={socialPlatformByKey[key].latin} className={`flex items-center justify-center px-3 ${key === "facebook" ? "text-[#1877F2]" : "text-[#E4405F]"}`}>
            {key === "facebook" ? <Facebook className="size-5" /> : <Instagram className="size-5" />}
          </a>
        ))}
        <LLink to="/request-quote" className="flex items-center justify-center bg-primary text-sm font-semibold text-primary-foreground">{t.common.quoteShort}</LLink>
      </div>
    </>
  );
}
