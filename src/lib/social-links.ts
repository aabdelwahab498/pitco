/**
 * Social links are managed by staff in «السوشيال والتواصل» (public.site_settings).
 * What staff pastes there must be the company's own page / profile URL, so every
 * read path (buttons, dashboard, assistant) funnels through this normaliser and a
 * bare platform home page never reaches a visitor.
 */
export type SocialKey = "facebook" | "instagram";

export type SocialPlatform = {
  key: SocialKey;
  /** Column/panel label shown in the admin area. */
  label: string;
  /** Field label, explicit that this is the company page — not the platform site. */
  field: string;
  hint: string;
  placeholder: string;
  latin: string;
};

export const socialPlatforms = [
  {
    key: "facebook",
    label: "صفحة فيسبوك",
    field: "رابط صفحة بيتكو على فيسبوك",
    hint: "الرابط الكامل لصفحة الشركة، مثال: facebook.com/PITCO.Contracting",
    placeholder: "facebook.com/…",
    latin: "Facebook",
  },
  {
    key: "instagram",
    label: "حساب إنستجرام",
    field: "رابط حساب بيتكو على إنستجرام",
    hint: "الرابط الكامل لحساب الشركة، مثال: instagram.com/pitco.eg",
    placeholder: "instagram.com/…",
    latin: "Instagram",
  },
] as const satisfies readonly SocialPlatform[];

export const socialPlatformByKey: Record<SocialKey, SocialPlatform> = {
  facebook: socialPlatforms[0] as unknown as SocialPlatform,
  instagram: socialPlatforms[1] as unknown as SocialPlatform,
};

const CANONICAL_HOST: Record<SocialKey, string> = {
  facebook: "www.facebook.com",
  instagram: "www.instagram.com",
};

const ALLOWED_HOSTS: Record<SocialKey, string[]> = {
  facebook: ["facebook.com", "fb.com", "fb.me"],
  instagram: ["instagram.com", "instagr.am"],
};

/**
 * Returns the canonical `https://www.facebook.com/…` (or instagram) page URL, or
 * null when the value is empty, malformed, belongs to another site, or points at
 * the platform home page rather than a company page/profile.
 */
export function normalizeSocialUrl(key: SocialKey, raw: string | null | undefined): string | null {
  const trimmed = (raw ?? "").trim().replace(/^["'`<]+|["'`>]+$/g, "");
  if (!trimmed) return null;
  // Reject anything with a scheme other than http(s) (javascript:, data:, ftp:, …).
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) return null;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (!host || !ALLOWED_HOSTS[key].some((domain) => host === domain || host.endsWith(`.${domain}`))) return null;
  const path = url.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  // `facebook.com` alone is the platform front page, not PITCO's page.
  if (!path || path === "/") return null;
  return `https://${CANONICAL_HOST[key]}${path}`;
}

/** Short handle for labels: `PITCO.Contracting` / `@pitco.eg`. */
export function socialHandle(key: SocialKey, url: string | null): string | null {
  if (!url) return null;
  try {
    const segment = new URL(url).pathname.split("/").filter(Boolean).pop();
    if (!segment) return null;
    return key === "instagram" ? `@${segment}` : segment;
  } catch {
    return null;
  }
}

/** Resolved page URLs from stored values; null means "not published yet". */
export function resolveSocialLinks(values: { facebook?: string | null; instagram?: string | null }) {
  return {
    facebook: normalizeSocialUrl("facebook", values.facebook),
    instagram: normalizeSocialUrl("instagram", values.instagram),
  };
}
