// Ad + analytics event helpers. Every call is a safe no-op when a tool isn't loaded
// (no ID configured, blocked by an ad blocker, or during server rendering).

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;
type Ttq = { track: (event: string, data?: Record<string, unknown>) => void; page: () => void };

declare global {
  interface Window {
    fbq?: Fbq;
    gtag?: Gtag;
    ttq?: Ttq;
  }
}

/** IDs from env. Only digits/letters/dashes are accepted so they can be safely put in a script. */
function cleanId(value: string | undefined): string | null {
  return value && /^[A-Za-z0-9-]+$/.test(value) ? value : null;
}

export const analyticsIds = {
  meta: cleanId(process.env.NEXT_PUBLIC_META_PIXEL_ID),
  tiktok: cleanId(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
  ga: cleanId(process.env.NEXT_PUBLIC_GA_ID),
};

/** A WhatsApp click: the main conversion for ads ("Lead"). */
export function trackLead(source: string) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Lead", { content_name: source });
  window.ttq?.track("Contact", { content_name: source });
  window.gtag?.("event", "generate_lead", { method: "whatsapp", source });
}

/** A phone call click. */
export function trackCall(source: string) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Contact", { content_name: source });
  window.ttq?.track("Contact", { content_name: source, method: "call" });
  window.gtag?.("event", "contact", { method: "phone", source });
}

/** Page view after client-side navigation (the first view is sent by each base snippet). */
export function trackPageView(path: string) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "PageView");
  window.ttq?.page();
  window.gtag?.("event", "page_view", { page_path: path });
}
