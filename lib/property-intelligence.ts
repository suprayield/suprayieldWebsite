import fs from "node:fs";
import path from "node:path";
import raw from "@/content/property-intelligence/articles.json";

export * from "./pi-shared";
import {
  type Article,
  type CategoryId,
  type ImageSlotDef,
  type Motif,
  type RawArticle,
} from "./pi-shared";

/* ------------------------------------------------------------------ */
/* Per-article editorial metadata (content itself lives in the JSON)   */
/* ------------------------------------------------------------------ */

const IMG = "/images/property-intelligence";

type Meta = {
  slug: string;
  category: CategoryId;
  leadCount: number;
  motif: Motif;
  coverAlt: string;
  related: number[];
  ctaLabel: string;
  slots: ImageSlotDef[];
  links: { phrase: string; to: number }[];
  notes: string[];
};

const meta: Record<number, Meta> = {
  1: {
    slug: "how-much-does-a-buyers-agent-cost-in-perth",
    category: "fees",
    leadCount: 1,
    motif: "chart",
    coverAlt: "A Perth family home with a for-sale sign, representing the cost of buying with professional help",
    related: [9, 5, 10],
    ctaLabel: "Get a Property Checked",
    slots: [
      {
        afterSection: 1,
        motif: "plan",
        alt: "Buyer reviewing a property listing on a laptop before deciding what help they need",
        caption: "A buyer researching listings at home.",
      },
    ],
    links: [
      { phrase: "percentage-based commissions", to: 9 },
      { phrase: "limited-service buyer's agent", to: 2 },
    ],
    notes: [],
  },
  2: {
    slug: "negotiation-only-buyers-agent-perth",
    category: "services",
    leadCount: 2,
    motif: "keys",
    coverAlt: "Handing over keys at the conclusion of a property negotiation",
    related: [1, 3, 5],
    ctaLabel: "Ask About Negotiation Support",
    slots: [
      {
        afterSection: 2,
        motif: "chart",
        alt: "Diagram comparing an asking price, comparable sales and a maximum offer price",
        caption: "Simple offer-strategy diagram.",
      },
    ],
    links: [
      { phrase: "interstate buyers", to: 7 },
      { phrase: "agreed assessment", to: 3 },
    ],
    notes: [
      "Legal advice, formal valuations and specialist inspections should be obtained from appropriately qualified professionals.",
    ],
  },
  3: {
    slug: "get-a-second-opinion-before-you-buy-a-house",
    category: "assessment",
    leadCount: 1,
    motif: "plan",
    coverAlt: "Close inspection of a house exterior and roofline before making an offer",
    related: [7, 2, 6],
    ctaLabel: "Get This Property Assessed",
    slots: [
      {
        afterSection: 1,
        motif: "floor",
        alt: "Checklist graphic showing price, condition, income, potential and risk",
        caption: "The five-point property check.",
      },
    ],
    links: [
      { phrase: "without necessarily appointing them to search for properties", to: 2 },
      { phrase: "better use of existing space", to: 6 },
    ],
    notes: [
      "It is not a formal valuation, structural inspection, legal opinion or guarantee of future property performance.",
    ],
  },
  4: {
    slug: "how-to-compare-buyers-agents-in-perth",
    category: "services",
    leadCount: 1,
    motif: "keys",
    coverAlt: "Two documents side by side being compared, representing buyer's agent proposals",
    related: [10, 9, 1],
    ctaLabel: "Register Your Interest",
    slots: [],
    links: [
      { phrase: "limited-service arrangement", to: 2 },
      { phrase: "more structured way", to: 10 },
    ],
    notes: [],
  },
  5: {
    slug: "is-a-buyers-agent-worth-15000",
    category: "fees",
    leadCount: 2,
    motif: "chart",
    coverAlt: "Calculator and property documents on a desk, weighing the value of a buyer's agent fee",
    related: [1, 9, 2],
    ctaLabel: "Talk to SupraYield About Your Circumstances",
    slots: [],
    links: [
      { phrase: "interstate or overseas", to: 7 },
      { phrase: "assessment and negotiation", to: 2 },
    ],
    notes: [],
  },
  6: {
    slug: "the-property-nobody-wants-hidden-value",
    category: "investment",
    leadCount: 1,
    motif: "floor",
    coverAlt: "A dated but structurally sound house with renovation potential",
    related: [8, 3, 7],
    ctaLabel: "Send Us the Listing",
    slots: [
      {
        afterSection: 1,
        motif: "floor",
        alt: "Floor plan with unused space highlighted to show how a layout could be improved",
        caption: "Floor plan showing underused space.",
      },
    ],
    links: [
      { phrase: "different ways to accommodate occupants", to: 8 },
      { phrase: "send SupraYield the listing", to: 3 },
    ],
    notes: [
      "The figures are hypothetical and do not represent a guaranteed or typical outcome.",
    ],
  },
  7: {
    slug: "buying-perth-investment-property-interstate-or-overseas",
    category: "assessment",
    leadCount: 2,
    motif: "plan",
    coverAlt: "Perth skyline and suburban homes, for buyers purchasing from interstate or overseas",
    related: [3, 2, 1],
    ctaLabel: "Tell Us What You're Looking For",
    slots: [
      {
        afterSection: 1,
        motif: "plan",
        alt: "A Perth street with houses, illustrating the importance of local knowledge",
        caption: "A Perth streetscape.",
      },
    ],
    links: [
      { phrase: "assess individual assets", to: 3 },
      { phrase: "engaging local assistance", to: 2 },
    ],
    notes: [],
  },
  8: {
    slug: "dual-income-property-what-to-look-for",
    category: "investment",
    leadCount: 2,
    motif: "floor",
    coverAlt: "Home exterior with a separate entrance, illustrating a dual-income property",
    related: [6, 3, 7],
    ctaLabel: "Send Us the Listing and Floor Plan",
    slots: [
      {
        afterSection: 1,
        motif: "floor",
        alt: "Floor plan showing a house that could be configured as two accommodation arrangements",
        caption: "Floor plan with separate access.",
      },
    ],
    links: [
      { phrase: "existing layout", to: 6 },
      { phrase: "investigated before the property is purchased", to: 3 },
    ],
    notes: [
      "It is not the net return on the property or a guaranteed investment outcome.",
    ],
  },
  9: {
    slug: "fixed-fee-vs-percentage-based-buyers-agents",
    category: "fees",
    leadCount: 2,
    motif: "chart",
    coverAlt: "Fee comparison between a fixed price and a percentage of property value",
    related: [1, 10, 4],
    ctaLabel: "Enquire About a Tailored Service",
    slots: [],
    links: [
      { phrase: "a 2% fee including GST", to: 1 },
      { phrase: "Compare the actual scope of work", to: 4 },
    ],
    notes: [
      "These figures illustrate pricing mechanics only. They are not quotes or comparisons of equivalent services.",
    ],
  },
  10: {
    slug: "buyers-agent-marketplace-make-agents-compete",
    category: "services",
    leadCount: 4,
    motif: "keys",
    coverAlt: "Several proposals arriving for a single buyer's brief, representing a buyer's agent marketplace",
    related: [4, 9, 2],
    ctaLabel: "Register Your Interest",
    slots: [],
    links: [
      {
        phrase: "compare their fees, experience, specialisations, service inclusions and contract terms",
        to: 4,
      },
      { phrase: "buyers who have already identified a property", to: 2 },
    ],
    notes: [],
  },
};

/* ------------------------------------------------------------------ */
/* Assembly                                                            */
/* ------------------------------------------------------------------ */

const FEATURED_ID = 1;

/** Drop a file at public/images/property-intelligence/<slug>.jpg and it is picked up automatically. */
function resolveCover(slug: string): string | null {
  const file = path.join(process.cwd(), "public", "images", "property-intelligence", `${slug}.jpg`);
  return fs.existsSync(file) ? `${IMG}/${slug}.jpg` : null;
}

function wordCount(a: RawArticle): number {
  const parts: string[] = [a.title, ...a.intro];
  for (const s of a.sections) {
    parts.push(s.heading);
    for (const b of s.blocks) {
      if (b.t === "p" || b.t === "h3") parts.push(b.text);
      else if (b.t === "ul") parts.push(...b.items);
      else parts.push(...b.rows.flat());
    }
  }
  for (const f of a.faq) parts.push(f.q, f.a);
  parts.push(a.cta.heading, ...a.cta.paragraphs, a.cta.tagline);
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

/** First sentences of the lead text, cut at a sentence boundary under ~155 chars. */
function describe(text: string): string {
  if (text.length <= 155) return text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > 155) break;
    out = (out + s).trim() + " ";
  }
  return (out.trim() || text.slice(0, 152) + "…");
}

export const articles: Article[] = (raw as RawArticle[]).map((a, i) => {
  const id = i + 1;
  const m = meta[id];
  const excerpt = a.intro.slice(0, m.leadCount).join(" ");
  return {
    ...a,
    ...m,
    id,
    cover: resolveCover(m.slug),
    excerpt,
    description: describe(excerpt),
    readingMinutes: Math.max(1, Math.round(wordCount(a) / 200)),
  };
});

export const featuredArticle = articles.find((a) => a.id === FEATURED_ID)!;

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const getArticleById = (id: number) => articles.find((a) => a.id === id)!;
export const getRelated = (a: Article) => a.related.map(getArticleById);

/* ------------------------------------------------------------------ */
/* Site constants                                                      */
/* ------------------------------------------------------------------ */

/** Set NEXT_PUBLIC_SITE_URL in production. Used for canonicals, sitemap and JSON-LD. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const ORG_NAME = "SupraYield";

/** In-article image n (1-based) for an article, if a file has been supplied: <slug>-<n>.jpg */
export function slotImage(slug: string, n: number): string | null {
  const file = path.join(process.cwd(), "public", "images", "property-intelligence", `${slug}-${n}.jpg`);
  return fs.existsSync(file) ? `${IMG}/${slug}-${n}.jpg` : null;
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
