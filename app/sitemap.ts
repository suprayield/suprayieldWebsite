import type { MetadataRoute } from "next";
import { articleHref, articles } from "@/lib/property-intelligence";
import { SITE_URL } from "@/lib/site";
import { HUB_SLUG, PAGES } from "@/lib/strategic";
import { ACTIVE_DEALS } from "@/lib/live-deals";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: p.slug === HUB_SLUG ? 0.9 : 0.8,
    })),
    // Closed opportunities drop out of the sitemap.
    { url: `${SITE_URL}/live-deals`, changeFrequency: "daily", priority: 0.9 },
    ...ACTIVE_DEALS.map((d) => ({ url: `${SITE_URL}/live-deals/${d.slug}`, lastModified: d.updated, changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/property-intelligence`, changeFrequency: "weekly", priority: 0.9 },
    ...articles.map((a) => ({
      url: `${SITE_URL}${articleHref(a)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${SITE_URL}/disclaimer`, changeFrequency: "yearly" as const, priority: 0.3 },
  ];
}
