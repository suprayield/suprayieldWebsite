import type { MetadataRoute } from "next";
import { articleHref, articles } from "@/lib/property-intelligence";
import { SITE_URL } from "@/lib/site";
import { HUB_SLUG, PAGES } from "@/lib/strategic";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: p.slug === HUB_SLUG ? 0.9 : 0.8,
    })),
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
