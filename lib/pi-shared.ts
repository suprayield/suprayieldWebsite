// Pure types/helpers safe for client components (no Node APIs).

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "table"; rows: string[][] };

export type Section = { heading: string; blocks: Block[] };
export type Faq = { q: string; a: string };
export type Cta = { heading: string; paragraphs: string[]; tagline: string };

export type RawArticle = {
  title: string;
  intro: string[];
  sections: Section[];
  faq: Faq[];
  cta: Cta;
};

export type Motif = "plan" | "chart" | "keys" | "floor";

export type ImageSlotDef = {
  /** Render the slot after this section index (0-based). */
  afterSection: number;
  motif: Motif;
  alt: string;
  caption: string;
};

export type Article = RawArticle & {
  id: number;
  slug: string;
  category: CategoryId;
  /** Number of intro paragraphs used as the standfirst / card excerpt. */
  leadCount: number;
  motif: Motif;
  /** Public path to the cover image once supplied, e.g. /images/property-intelligence/slug.jpg */
  cover: string | null;
  coverAlt: string;
  related: number[];
  ctaLabel: string;
  slots: ImageSlotDef[];
  links: { phrase: string; to: number }[];
  /** Paragraphs rendered as an editorial note (text is unchanged). */
  notes: string[];
  readingMinutes: number;
  excerpt: string;
  description: string;
};

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export type CategoryId = "fees" | "services" | "assessment" | "investment";

export const categories: {
  id: CategoryId;
  name: string;
  blurb: string;
}[] = [
  {
    id: "fees",
    name: "Fees & Pricing",
    blurb: "What buyer's agents charge, how fee models compare and when the cost is justified.",
  },
  {
    id: "services",
    name: "Buyer's Agent Services",
    blurb: "Negotiation-only help, comparing agents and the proposed buyer's agent marketplace.",
  },
  {
    id: "assessment",
    name: "Property Assessment",
    blurb: "Second opinions, what to check before buying and buying interstate or overseas.",
  },
  {
    id: "investment",
    name: "Investment Strategy",
    blurb: "Hidden value, rental potential and dual-income properties.",
  },
];

export const categoryName = (id: CategoryId) =>
  categories.find((c) => c.id === id)!.name;

export const articleHref = (a: { slug: string }) => `/property-intelligence/${a.slug}`;
