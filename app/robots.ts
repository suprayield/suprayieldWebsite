import type { MetadataRoute } from "next";
import { IS_NON_PRODUCTION_DEPLOY, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Preview and staging deployments: block everything and publish no sitemap.
  if (IS_NON_PRODUCTION_DEPLOY) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      // Search and search-oriented AI crawlers may read the public site. (Policy for AI *training* crawlers is an owner decision.)
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
