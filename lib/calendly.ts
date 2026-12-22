/**
 * Official Calendly inline-embed helpers (https://assets.calendly.com/assets/external/widget.js).
 * The widget script is loaded at most once per page, however many callers ask for it.
 */
/** The verified SupraYield introductory consultation event. Used if NEXT_PUBLIC_CALENDLY_URL is not set. */
export const DEFAULT_CALENDLY_URL = "https://calendly.com/suprayield/suprayield-property-consultation";
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || DEFAULT_CALENDLY_URL;
const WIDGET_SRC = "https://assets.calendly.com/assets/external/widget.js";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: {
        url: string;
        parentElement: HTMLElement;
        prefill?: { email?: string };
        utm?: Record<string, string>;
      }) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;

export function loadCalendlyScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Calendly) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null; // allow a retry
      script.remove();
      reject(new Error("Calendly script failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

/**
 * `email` is passed as Calendly's documented URL parameter (the widget's `prefill` option did not
 * populate the form in testing). It is only ever sent to Calendly, inside the embed.
 */
export function buildEmbedUrl(base: string, email?: string) {
  const u = new URL(base);
  if (email) u.searchParams.set("email", email);
  u.searchParams.set("embed_domain", window.location.hostname);
  u.searchParams.set("embed_type", "Inline");
  u.searchParams.set("hide_gdpr_banner", "1");
  // Brand colours (applied by Calendly on plans that support custom colours)
  u.searchParams.set("background_color", "f5f1ea");
  u.searchParams.set("text_color", "0f0e0c");
  u.searchParams.set("primary_color", "b8923a");
  return u.toString();
}
