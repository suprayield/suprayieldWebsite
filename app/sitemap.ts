import type { MetadataRoute } from "next";
import { SITE_URL, articleHref, articles } from "@/lib/property-intelligence";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/property-intelligence`, changeFrequency: "weekly", priority: 0.9 },
    ...articles.map((a) => ({
      url: `${SITE_URL}${articleHref(a)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
