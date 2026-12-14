/**
 * Thin, PII-free analytics helper. The site has no analytics configured yet,
 * so this is a no-op until GTM (dataLayer) or gtag is added to the layout.
 * NEVER pass email addresses, names or other personal data in `params`.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params });
    else if (typeof window.gtag === "function") window.gtag("event", event, params);
  } catch {
    /* analytics must never break the booking flow */
  }
}
