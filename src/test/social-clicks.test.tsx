import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WhatsAppCTA } from "@/components/site/WhatsAppCTA";

const links = vi.hoisted(() => ({
  facebook: "https://www.facebook.com/pitco",
  instagram: "https://www.instagram.com/pitco",
  whatsapp: "https://wa.me/201000000000",
  phoneHref: "tel:+201000000000",
}));
vi.mock("@/hooks/use-site-settings", () => ({ useContactLinks: () => links }));
vi.mock("@/i18n", () => ({ useT: () => ({ common: { whatsappCta: "WhatsApp", call: "Call", whatsapp: "WhatsApp", quoteShort: "Quote" } }) }));
vi.mock("@/i18n/LLink", () => ({ LLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));

afterEach(() => {
  cleanup();
  delete window.__lovableEvents;
});

describe("public social click tracking", () => {
  for (const platform of ["facebook", "instagram"] as const) {
    for (const placement of ["floating", "mobile_bar"] as const) {
      it(`counts one ${platform} click in the ${placement} without sending its URL`, () => {
        const track = vi.fn(() => null);
        window.__lovableEvents = { track };
        render(<WhatsAppCTA />);
        const label = platform === "facebook" ? "Facebook" : "Instagram";
        const link = screen.getByRole("link", { name: placement === "floating" ? `${label} — PITCO` : label });
        link.addEventListener("click", (event) => event.preventDefault());
        fireEvent.click(link);
        expect(track).toHaveBeenCalledTimes(1);
        expect(track).toHaveBeenCalledWith("project.social_link_clicked", { platform, placement });
        expect(link).toHaveAttribute("href", links[platform]);
      });
    }
  }

  it("keeps links usable when the tracker is unavailable", () => {
    render(<WhatsAppCTA />);
    const link = screen.getByRole("link", { name: "Facebook — PITCO" });
    link.addEventListener("click", (event) => event.preventDefault());
    expect(() => fireEvent.click(link)).not.toThrow();
    expect(link).toHaveAttribute("href", links.facebook);
  });
});