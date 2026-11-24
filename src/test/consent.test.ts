import { afterEach, describe, expect, it, vi } from "vitest";

type ConsentModule = typeof import("@/lib/consent");

const TRACE = (country: string) =>
  `fl=1\nh=localhost\nip=1.2.3.4\nloc=${country}\nsliver=050-tier1\n`;

async function loadConsent(opts: {
  country?: string;
  unreachable?: boolean;
  gpc?: boolean;
  slow?: boolean;
}): Promise<ConsentModule> {
  vi.resetModules();
  localStorage.clear();
  Object.defineProperty(navigator, "globalPrivacyControl", {
    value: opts.gpc ?? false,
    configurable: true,
  });
  const body = TRACE(opts.country ?? "EG");
  const fetchImpl = vi.fn(async () => {
    if (opts.unreachable) throw new Error("trace unreachable");
    if (opts.slow) await new Promise((resolve) => setTimeout(resolve, 20));
    return { ok: true, status: 200, text: async () => body } as unknown as Response;
  });
  vi.stubGlobal("fetch", fetchImpl);
  return await import("@/lib/consent");
}

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("advertising tracking gate (no consent banner route)", () => {
  it("tracks visitors outside consent regions with no stored answer", async () => {
    const consent = await loadConsent({ country: "EG" });
    expect(await consent.canTrack("advertising")).toBe(true);
  });

  it("blocks visitors inside consent regions with no stored answer", async () => {
    const consent = await loadConsent({ country: "DE" });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("blocks when the region cannot be resolved", async () => {
    const consent = await loadConsent({ unreachable: true });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("blocks unknown country codes", async () => {
    const consent = await loadConsent({ country: "XX" });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("keeps an explicit refusal blocking outside consent regions", async () => {
    const consent = await loadConsent({ country: "EG" });
    consent.saveChoices({ advertising: "denied" });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("keeps an explicit grant working inside consent regions", async () => {
    const consent = await loadConsent({ country: "DE" });
    consent.saveChoices({ advertising: "granted" });
    expect(await consent.canTrack("advertising")).toBe(true);
  });

  it("blocks whenever the browser sends Global Privacy Control", async () => {
    const consent = await loadConsent({ country: "EG", gpc: true });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("saves a refusal made while the region lookup is still pending", async () => {
    const consent = await loadConsent({ country: "EG", slow: true });
    const pending = consent.canTrack("advertising");
    consent.saveChoices({ advertising: "denied" });
    expect(await pending).toBe(false);
  });
});
