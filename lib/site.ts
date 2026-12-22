/**
 * Site-wide constants. Pure module (safe for server and client).
 *
 * SITE_URL is the canonical public origin. NEXT_PUBLIC_SITE_URL may override it, but a localhost value
 * is ignored so a mis-set variable can never put localhost into canonicals, the sitemap or JSON-LD.
 */
const FALLBACK = "https://www.suprayield.com.au";
const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "");

export const SITE_URL = fromEnv && !/localhost|127\.0\.0\.1/.test(fromEnv) ? fromEnv : FALLBACK;
export const ORG_NAME = "SupraYield";
export const FOUNDER_NAME = "Supra Mitra";

/**
 * True only on the real production deployment. Vercel sets VERCEL_ENV to "production" | "preview" | "development".
 * Preview and staging deployments must never be indexed. Outside Vercel (local builds) we treat the site as
 * indexable so a local production build behaves like production.
 */
export const IS_NON_PRODUCTION_DEPLOY = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

export const PROPERTY_INFO_HREF = "/property-intelligence";
export const GENERAL_INFO_NOTICE =
  "General information only. Not financial, legal or tax advice. Property outcomes are not guaranteed.";
