import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useSiteContent } from "@/content/cms-context";
import { supabase } from "@/integrations/supabase/client";
import { canTrack, onConsentChange, saveChoices } from "@/lib/consent";
import { activatePixel, deactivatePixel, isContactHref, trackPixel } from "@/lib/meta-pixel";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";

export function SiteTracking() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const cms = useSiteContent();
  const locale = useLocale();
  const tracking = cms.tracking;
  const enabled = tracking?.enabled === true;
  const pixelId = tracking?.pixelId ?? "";
  const pageViewFor = useRef<string | null>(null);

  useEffect(() => {
    if (location.hostname === "localhost" || location.hostname.startsWith("id-preview--")) return;
    const device = innerWidth < 768 ? "mobile" : innerWidth < 1024 ? "tablet" : "desktop";
    void supabase.rpc("record_site_view", { view_path: pathname, view_device: device });
  }, [pathname]);

  useEffect(() => {
    let live = true;
    async function sync() {
      if (!enabled || !pixelId) {
        deactivatePixel();
        return;
      }
      const allowed = await canTrack("advertising");
      if (!live) return;
      if (!allowed || !activatePixel(pixelId)) {
        deactivatePixel();
        return;
      }
      // One PageView per page visited, also when consent is restored on the same page.
      if (pageViewFor.current !== pathname && trackPixel("PageView")) pageViewFor.current = pathname;
    }
    void sync();
    const off = onConsentChange(() => {
      void sync();
    });
    return () => {
      live = false;
      off();
    };
  }, [enabled, pixelId, pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (link && isContactHref(link.getAttribute("href") ?? "")) trackPixel("Contact");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!enabled) return null;
  return (
    <div className="container-site pt-4 pb-2 text-end">
      <Button
        variant="link"
        size="sm"
        className="h-auto text-xs text-muted-foreground underline-offset-4 hover:underline"
        onClick={() => {
          saveChoices({ advertising: "denied" });
          deactivatePixel();
        }}
      >
        {locale === "ar" ? "إيقاف تتبّع الإعلانات" : "Disable advertising tracking"}
      </Button>
    </div>
  );
}
