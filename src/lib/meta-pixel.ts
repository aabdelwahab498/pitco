/** Meta Pixel loader: the number always comes from the saved admin setting, never from code. */
export type PixelEvent = "PageView" | "Lead" | "Contact";
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Fbq;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const SCRIPT_ID = "pitco-meta-pixel";
const SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";
/** A double submit or double click inside this window counts as one action. */
const REPEAT_GUARD_MS = 1000;

let initialisedId: string | null = null;
let active = false;
const lastSent: Partial<Record<PixelEvent, number>> = {};

/** Pixel ID / Dataset ID: digits only, 15 or 16 of them. */
export function isValidPixelId(value: string): boolean {
  return /^[0-9]{15,16}$/.test(value);
}

/** Phone and WhatsApp links are the direct-contact actions reported as Contact. */
export function isContactHref(href: string): boolean {
  return /^tel:/i.test(href) || /^https:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href);
}

function ensureLoaded(id: string) {
  if (!window.fbq) {
    const fn: Fbq = Object.assign(
      function (...args: unknown[]) {
        if (fn.callMethod) fn.callMethod.apply(fn, args);
        else fn.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    );
    fn.push = fn;
    window.fbq = fn;
    window._fbq = fn;
  }
  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = SCRIPT_SRC;
    script.id = SCRIPT_ID;
    document.head.appendChild(script);
  }
  if (initialisedId !== id) {
    window.fbq?.("init", id, {}, { agent: "lovable" });
    initialisedId = id;
  }
}

function send(event: PixelEvent) {
  window.fbq?.("track", event, {}, { eventID: crypto.randomUUID() });
}

/** Loads the pixel code once and allows events; an invalid number loads nothing. */
export function activatePixel(id: string): boolean {
  if (!isValidPixelId(id)) return false;
  ensureLoaded(id);
  window.fbq?.("consent", "grant");
  active = true;
  return true;
}

export function deactivatePixel() {
  active = false;
  window.fbq?.("consent", "revoke");
}

/** Sends one event when the pixel is active; otherwise does nothing and never throws. */
export function trackPixel(event: PixelEvent): boolean {
  if (!active || !window.fbq) return false;
  const now = Date.now();
  if (event !== "PageView" && now - (lastSent[event] ?? -Infinity) < REPEAT_GUARD_MS) return false;
  lastSent[event] = now;
  send(event);
  return true;
}

/** Admin check: confirms this browser can load Meta's code for the number and fires one PageView. */
export function testPixel(id: string): Promise<"sent" | "blocked" | "invalid"> {
  if (!isValidPixelId(id)) return Promise.resolve("invalid");
  return new Promise((resolve) => {
    ensureLoaded(id);
    const script = document.getElementById(SCRIPT_ID);
    const finish = (ok: boolean) => {
      clearTimeout(timer);
      script?.removeEventListener("load", onLoad);
      script?.removeEventListener("error", onError);
      if (ok) {
        window.fbq?.("consent", "grant");
        send("PageView");
        if (!active) window.fbq?.("consent", "revoke");
        resolve("sent");
        return;
      }
      script?.remove();
      delete window.fbq;
      delete window._fbq;
      initialisedId = null;
      active = false;
      resolve("blocked");
    };
    const onLoad = () => finish(true);
    const onError = () => finish(false);
    const timer = setTimeout(() => finish(Boolean(window.fbq?.callMethod)), 8000);
    if (window.fbq?.callMethod) {
      finish(true);
      return;
    }
    script?.addEventListener("load", onLoad);
    script?.addEventListener("error", onError);
  });
}
