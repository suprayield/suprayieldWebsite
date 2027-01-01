/**
 * Strategic Acquisitions: copy comes from content/strategic-acquisitions/pages.json (taken from the
 * owner's website content document); this file holds the presentation choices around it.
 */
import type { Metadata } from "next";
import data from "@/content/strategic-acquisitions/pages.json";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ORG_NAME } from "@/lib/site";

export type Reference = { label: string; url: string };
export type StrategicPage = {
  slug: string;
  label: string;
  seoTitle: string;
  description: string;
  h1: string;
  intro: string[];
  sections: { heading: string; blocks: { text: string; ref?: Reference }[] }[];
  faqs: { id: number; q: string; a: string; ref?: Reference }[];
  cta: string;
  related: string[];
};

export const HUB_SLUG = "strategic-acquisitions";
export const DISCLAIMER: string = data.disclaimer;
export const HOMEPAGE = data.homepage;
export const PAGES = data.pages as StrategicPage[];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);
export const HUB = getPage(HUB_SLUG)!;
export const SPECIALIST_PAGES = PAGES.filter((p) => p.slug !== HUB_SLUG);
export const isStrategicPath = (pathname: string) => PAGES.some((p) => `/${p.slug}` === pathname);

/** How the specialist pages are grouped in the directory and labelled on each page. */
export const GROUPS = [
  {
    title: "Income and property opportunities",
    slugs: ["high-cash-flow-property", "acreage-buyers-agent", "farmland-investment", "vineyards-and-estates", "accommodation-villages"],
  },
  { title: "Alternative acquisition structures", slugs: ["vendor-finance-property", "property-joint-ventures", "property-purchase-options"] },
  { title: "Commercial and specialist assets", slugs: ["resort-and-hospitality-acquisitions", "commercial-property-acquisitions"] },
  { title: "Strategic land and research", slugs: ["energy-and-infrastructure-land", "data-centre-land-acquisition", "deal-lab", "founder-investment-experience"] },
];
export const groupTitle = (slug: string) => GROUPS.find((g) => g.slugs.includes(slug))?.title ?? "Strategic Acquisitions";

export type Motif = "acreage" | "farmland" | "vineyard" | "resort" | "village" | "commercial" | "energy" | "datacentre";
export type Visual = { src: string; alt: string; focus?: string } | { motif: Motif; alt: string };

/** One picture per page. Photographs reuse the owner's illustrative artwork; the rest are original line drawings. */
export const VISUALS: Record<string, Visual> = {
  "strategic-acquisitions": { ...LANDING_IMAGES.guides[2], focus: "object-[50%_60%]" },
  "high-cash-flow-property": LANDING_IMAGES.opportunities.dualOccupancy,
  "vendor-finance-property": LANDING_IMAGES.steps[3],
  "property-joint-ventures": LANDING_IMAGES.opportunities.development,
  "property-purchase-options": LANDING_IMAGES.steps[0],
  "acreage-buyers-agent": { motif: "acreage", alt: "Illustration of a homestead among rolling hills and paddocks" },
  "farmland-investment": { motif: "farmland", alt: "Illustration of ploughed fields, a windmill and a farm shed" },
  "vineyards-and-estates": { motif: "vineyard", alt: "Illustration of vine rows leading to an estate house" },
  "resort-and-hospitality-acquisitions": { motif: "resort", alt: "Illustration of a waterside pavilion with a terrace and palms" },
  "accommodation-villages": { motif: "village", alt: "Illustration of rows of small cabins along a village road" },
  "commercial-property-acquisitions": { motif: "commercial", alt: "Illustration of a commercial building beside a warehouse" },
  "energy-and-infrastructure-land": { motif: "energy", alt: "Illustration of solar panels, a wind turbine and power lines on open land" },
  "data-centre-land-acquisition": { motif: "datacentre", alt: "Illustration of a low industrial data centre building and a substation" },
  "deal-lab": LANDING_IMAGES.steps[1],
  "founder-investment-experience": LANDING_IMAGES.guides[1],
};

/** Property Intelligence articles that bear directly on a specialist page (and the reverse). */
export const RELATED_ARTICLES: Record<string, string[]> = {
  "high-cash-flow-property": ["dual-income-property-what-to-look-for", "the-property-nobody-wants-hidden-value"],
  "deal-lab": ["get-a-second-opinion-before-you-buy-a-house", "the-property-nobody-wants-hidden-value"],
  "founder-investment-experience": ["the-property-nobody-wants-hidden-value"],
};
export const ARTICLE_PAGES: Record<string, string[]> = {
  "dual-income-property-what-to-look-for": ["high-cash-flow-property"],
  "the-property-nobody-wants-hidden-value": ["deal-lab"],
  "get-a-second-opinion-before-you-buy-a-house": ["deal-lab"],
  "negotiation-only-buyers-agent": ["deal-lab"],
};

export function pageMetadata(page: StrategicPage): Metadata {
  const url = `/${page.slug}`;
  const visual = VISUALS[page.slug];
  const images = "src" in visual ? [{ url: visual.src, alt: visual.alt }] : undefined;
  return {
    title: { absolute: page.seoTitle },
    description: page.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_AU", siteName: ORG_NAME, url, title: page.seoTitle, description: page.description, images },
    twitter: { card: images ? "summary_large_image" : "summary", title: page.seoTitle, description: page.description },
  };
}
