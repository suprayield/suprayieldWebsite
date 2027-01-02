/**
 * Live Deals types, labels and filtering. Safe for the browser: it holds no deal data, so records
 * that are not published can never reach the client bundle through it.
 */
export type DealStatus = "live" | "eoi" | "under_review" | "coming_soon" | "closed";
export type AssetType =
  | "residential" | "dual-occupancy" | "commercial" | "acreage-land" | "development" | "hospitality" | "strategic";

export type Deal = {
  id: number;
  slug: string;
  title: string;
  suburb: string;
  state: string;
  assetTypes: AssetType[];
  category: string;
  status: DealStatus;
  publication: "published" | "unpublished";
  featured: boolean;
  price: { label: string; basis: string; aud: number | null };
  bedrooms: number | null;
  bathrooms: number | null;
  carSpaces: string | null;
  landSqm: number | null;
  rent: { label: string; value: string } | null;
  appraisal: string | null;
  lease: string | null;
  summary: string;
  features: string[];
  potential: string[];
  diligence: string[];
  further: string | null;
  videoUrl: string | null;
  /** Shown on the opportunity's own page only. Cards are text only, so a new deal needs no picture. */
  image: { src: string; alt: string } | null;
  added: string;
  updated: string;
  history: { date: string; event: string }[];
};

export const STATUS_LABEL: Record<DealStatus, string> = {
  live: "Live",
  eoi: "Expressions of interest",
  under_review: "Under review",
  coming_soon: "Coming soon",
  closed: "Closed",
};

export const ASSET_TYPES: { value: AssetType; label: string }[] = [
  { value: "residential", label: "Residential" },
  { value: "dual-occupancy", label: "Dual Occupancy" },
  { value: "commercial", label: "Commercial" },
  { value: "acreage-land", label: "Acreage & Land" },
  { value: "development", label: "Development" },
  { value: "hospitality", label: "Hospitality" },
  { value: "strategic", label: "Strategic Acquisitions" },
];

export const STATE_NAMES: Record<string, string> = {
  WA: "Western Australia",
  QLD: "Queensland",
  VIC: "Victoria",
  TAS: "Tasmania",
  NSW: "New South Wales",
  SA: "South Australia",
  ACT: "Australian Capital Territory",
  NT: "Northern Territory",
};

export const isOpenForEnquiries = (d: Deal) => d.status === "live" || d.status === "eoi";
/** Dates are ISO yyyy-mm-dd, so they compare as text. */
export const isRecent = (d: Deal, since: string) => d.added >= since;

export type StatusFilter = "all" | "live" | "open" | "eoi" | "under_review" | "recent";
export const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Deals" },
  { value: "live", label: "Live" },
  { value: "open", label: "Open for Enquiries" },
  { value: "eoi", label: "Expressions of Interest" },
  { value: "under_review", label: "Under Review" },
  { value: "recent", label: "Recently Added" },
];

export type Sort = "latest" | "price-asc" | "price-desc";
export type Filters = { status: StatusFilter; type: AssetType | "all"; state: string; query: string; sort: Sort };
export const NO_FILTERS: Filters = { status: "all", type: "all", state: "all", query: "", sort: "latest" };

export function filterDeals(deals: Deal[], f: Filters, recentSince: string): Deal[] {
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = deals.filter((d) => {
    if (f.status === "open" && !isOpenForEnquiries(d)) return false;
    if (f.status === "recent" && !isRecent(d, recentSince)) return false;
    if ((f.status === "live" || f.status === "eoi" || f.status === "under_review") && d.status !== f.status) return false;
    if (f.type !== "all" && !d.assetTypes.includes(f.type)) return false;
    if (f.state !== "all" && d.state !== f.state) return false;
    if (!words.length) return true;
    const text = [d.title, d.suburb, d.state, STATE_NAMES[d.state], d.category, d.summary, ...d.features]
      .join(" ")
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
  return matches.sort((a, b) => {
    if (f.sort === "latest") return b.added.localeCompare(a.added) || a.id - b.id;
    // Deals without a confirmed price go last in either price order.
    if (a.price.aud === null || b.price.aud === null) return Number(a.price.aud === null) - Number(b.price.aud === null);
    return (f.sort === "price-asc" ? 1 : -1) * (a.price.aud - b.price.aud) || a.id - b.id;
  });
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
