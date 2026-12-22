import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseCms } from "@/content/cms-schema";

type PixelModule = typeof import("@/lib/meta-pixel");
const VALID_15 = "123456789012345";
const VALID_16 = "1234567890123456";

let pixel: PixelModule;
let calls: unknown[][];

function reset() {
  document.getElementById("pitco-meta-pixel")?.remove();
  delete window.fbq;
  delete window._fbq;
}
/** Records what the pixel would send, the way Meta's code does once it has loaded. */
function spyOnQueue() {
  const fbq = window.fbq;
  if (!fbq) throw new Error("pixel code was not prepared");
  calls = fbq.queue;
}
const sent = (event: string) => calls.filter((c) => c[0] === "track" && c[1] === event).length;

beforeEach(async () => {
  vi.resetModules();
  reset();
  calls = [];
  pixel = await import("@/lib/meta-pixel");
});
afterEach(() => {
  vi.useRealTimers();
  reset();
});

describe("Meta Pixel number", () => {
  it("accepts only 15 or 16 digits", () => {
    expect(pixel.isValidPixelId(VALID_15)).toBe(true);
    expect(pixel.isValidPixelId(VALID_16)).toBe(true);
    for (const bad of ["", "12345678901234", "12345678901234567", "12345678901234a", " 123456789012345", "<script>"]) {
      expect(pixel.isValidPixelId(bad)).toBe(false);
    }
  });
  it("is saved only when valid, and can be cleared", () => {
    expect(parseCms("tracking", { enabled: true, pixelId: VALID_15 })).toEqual({ enabled: true, pixelId: VALID_15 });
    expect(parseCms("tracking", { enabled: false, pixelId: "" })).toEqual({ enabled: false, pixelId: "" });
    expect(() => parseCms("tracking", { enabled: false, pixelId: "12345678" })).toThrow();
    expect(() => parseCms("tracking", { enabled: true, pixelId: "" })).toThrow();
  });
});

describe("Meta Pixel loading and events", () => {
  it("loads nothing and sends nothing while the pixel is off or the number is wrong", () => {
    expect(pixel.trackPixel("PageView")).toBe(false);
    expect(pixel.trackPixel("Lead")).toBe(false);
    expect(pixel.activatePixel("abc")).toBe(false);
    expect(pixel.activatePixel("")).toBe(false);
    expect(window.fbq).toBeUndefined();
    expect(document.getElementById("pitco-meta-pixel")).toBeNull();
  });
  it("loads the code once and sends PageView on every page", () => {
    pixel.activatePixel(VALID_15);
    pixel.activatePixel(VALID_15);
    spyOnQueue();
    pixel.trackPixel("PageView");
    pixel.trackPixel("PageView");
    pixel.trackPixel("PageView");
    expect(document.querySelectorAll("script#pitco-meta-pixel")).toHaveLength(1);
    expect(calls.filter((c) => c[0] === "init")).toEqual([["init", VALID_15, {}, { agent: "lovable" }]]);
    expect(sent("PageView")).toBe(3);
  });
  it("sends Lead and Contact once per action", () => {
    vi.useFakeTimers();
    pixel.activatePixel(VALID_16);
    spyOnQueue();
    expect(pixel.trackPixel("Lead")).toBe(true);
    expect(pixel.trackPixel("Lead")).toBe(false);
    expect(pixel.trackPixel("Contact")).toBe(true);
    expect(pixel.trackPixel("Contact")).toBe(false);
    expect(sent("Lead")).toBe(1);
    expect(sent("Contact")).toBe(1);
    vi.advanceTimersByTime(1500);
    expect(pixel.trackPixel("Contact")).toBe(true);
    expect(sent("Contact")).toBe(2);
  });
  it("stops sending after the pixel is switched off", () => {
    pixel.activatePixel(VALID_15);
    spyOnQueue();
    pixel.deactivatePixel();
    expect(pixel.trackPixel("PageView")).toBe(false);
    expect(pixel.trackPixel("Contact")).toBe(false);
    expect(sent("PageView")).toBe(0);
    expect(calls.at(-1)).toEqual(["consent", "revoke"]);
  });
  it("counts phone and WhatsApp links as contact actions, and nothing else", () => {
    expect(pixel.isContactHref("tel:+201149114444")).toBe(true);
    expect(pixel.isContactHref("https://wa.me/201149114444")).toBe(true);
    expect(pixel.isContactHref("https://www.facebook.com/pitco")).toBe(false);
    expect(pixel.isContactHref("/contact")).toBe(false);
  });
});
