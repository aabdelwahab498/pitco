import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useContent } from "@/content";
import { resolveSocialLinks } from "@/lib/social-links";

/** Contact links edited in the admin area, falling back to src/content/company.ts. */
export function useContactLinks() {
  const { company } = useContent();
  const q = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => (await supabase.from("site_settings").select("phone, whatsapp, email, facebook, instagram").eq("id", 1).maybeSingle()).data,
    staleTime: 5 * 60_000,
  });
  const s = q.data;
  const phone = s?.phone || company.phone;
  // Null = no company page added yet, so the button stays hidden instead of
  // sending visitors to the platform's front page.
  const social = resolveSocialLinks({
    facebook: s?.facebook || company.facebook,
    instagram: s?.instagram || company.instagram,
  });
  return {
    phone,
    phoneHref: s?.phone ? `tel:${s.phone.replace(/[^0-9+]/g, "").replace(/^0/, "+20")}` : company.phoneHref,
    whatsapp: s?.whatsapp || company.whatsapp,
    email: s?.email || company.email,
    facebook: social.facebook,
    instagram: social.instagram,
  };
}
