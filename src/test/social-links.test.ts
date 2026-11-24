import { describe, expect, it } from "vitest";
import {
  normalizeSocialUrl,
  resolveSocialLinks,
  socialHandle,
} from "@/lib/social-links";
import { companyRecord } from "@/content/company";

describe("admin social page links", () => {
  it("accepts a Facebook page link in any common form and stores the canonical page URL", () => {
    expect(normalizeSocialUrl("facebook", "facebook.com/PITCO.Contracting")).toBe(
      "https://www.facebook.com/PITCO.Contracting",
    );
    expect(normalizeSocialUrl("facebook", "  https://www.facebook.com/pitco/  ")).toBe(
      "https://www.facebook.com/pitco",
    );
    expect(normalizeSocialUrl("facebook", "http://facebook.com/pitco?mibextid=ZbWKwL")).toBe(
      "https://www.facebook.com/pitco",
    );
    expect(normalizeSocialUrl("facebook", "https://fb.com/pitco")).toBe(
      "https://www.facebook.com/pitco",
    );
  });

  it("accepts an Instagram profile link and stores the canonical profile URL", () => {
    expect(normalizeSocialUrl("instagram", "instagram.com/pitco.eg")).toBe(
      "https://www.instagram.com/pitco.eg",
    );
    expect(normalizeSocialUrl("instagram", "https://www.instagram.com/pitco.eg/?hl=en")).toBe(
      "https://www.instagram.com/pitco.eg",
    );
  });

  it("rejects the platform front page, so a button is never shown for it", () => {
    expect(normalizeSocialUrl("facebook", "https://www.facebook.com/")).toBeNull();
    expect(normalizeSocialUrl("facebook", "https://facebook.com")).toBeNull();
    expect(normalizeSocialUrl("instagram", "https://www.instagram.com/")).toBeNull();
    // The shipped fallbacks are platform home pages, so they stay hidden too.
    expect(normalizeSocialUrl("facebook", companyRecord.facebook)).toBeNull();
    expect(normalizeSocialUrl("instagram", companyRecord.instagram)).toBeNull();
  });

  it("rejects links that are not the company page on that platform", () => {
    expect(normalizeSocialUrl("facebook", "https://www.instagram.com/pitco/")).toBeNull();
    expect(normalizeSocialUrl("instagram", "https://www.facebook.com/pitco")).toBeNull();
    expect(normalizeSocialUrl("facebook", "https://example.com/facebook")).toBeNull();
    expect(normalizeSocialUrl("facebook", "javascript:alert(1)")).toBeNull();
    expect(normalizeSocialUrl("facebook", "")).toBeNull();
    expect(normalizeSocialUrl("instagram", null)).toBeNull();
  });

  it("resolves stored settings to page URLs, or null when nothing was added", () => {
    expect(
      resolveSocialLinks({ facebook: "facebook.com/pitco.eg", instagram: "instagram.com/pitco.eg" }),
    ).toEqual({
      facebook: "https://www.facebook.com/pitco.eg",
      instagram: "https://www.instagram.com/pitco.eg",
    });
    expect(resolveSocialLinks({ facebook: null, instagram: "https://www.instagram.com/" })).toEqual({
      facebook: null,
      instagram: null,
    });
  });

  it("shows the handle next to each platform", () => {
    expect(socialHandle("facebook", "https://www.facebook.com/PITCO.Contracting")).toBe(
      "PITCO.Contracting",
    );
    expect(socialHandle("instagram", "https://www.instagram.com/pitco.eg")).toBe("@pitco.eg");
    expect(socialHandle("instagram", null)).toBeNull();
  });
});
