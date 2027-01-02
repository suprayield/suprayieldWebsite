/** Server-side access to the deal records. Do not import this from a client component. */
import data from "@/content/live-deals/deals.json";
import type { Deal } from "./live-deals-shared";

const ALL = data.deals as Deal[];
/** Everything allowed on the website, including closed deals (which only keep their own page). */
export const PUBLIC_DEALS = ALL.filter((d) => d.publication === "published");
/** What the Live Deal Room lists. */
export const ACTIVE_DEALS = PUBLIC_DEALS.filter((d) => d.status !== "closed");
export const getDeal = (slug: string) => PUBLIC_DEALS.find((d) => d.slug === slug);

export const DEAL_NOTICE =
  "Prices, rents, appraisals and property details are supplied by the source of each opportunity and have not been independently verified. Every opportunity is subject to availability and confirmation.";
/** For opportunity pages that show a stand-in picture. */
export const IMAGE_NOTICE = "Images are illustrative and do not show the property.";

/** "Recently added" means the last 30 days. The page is rebuilt daily so the count stays true. */
export const recentSince = (now = new Date()) => new Date(now.getTime() - 30 * 86_400_000).toISOString().slice(0, 10);
