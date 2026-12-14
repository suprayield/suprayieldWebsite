import type { Metadata } from "next";
import Link from "next/link";
import ArticleExplorer from "@/components/intelligence/ArticleExplorer";
import ImageSlot from "@/components/intelligence/ImageSlot";
import IntelligenceCta from "@/components/intelligence/IntelligenceCta";
import JsonLd from "@/components/intelligence/JsonLd";
import {
  ORG_NAME,
  SITE_URL,
  articleHref,
  articles,
  categories,
  categoryName,
  featuredArticle as f,
} from "@/lib/property-intelligence";

const TITLE = "SupraYield Property Intelligence: Property Buying Guides for Western Australia";
const DESCRIPTION =
  "Practical property guides and independent insights on buyer's agent fees, property assessment, negotiation, rental potential and buying in Perth and Western Australia.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/property-intelligence" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/property-intelligence", type: "website", locale: "en_AU" },
};

const eyebrow =
  "mb-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-gold after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']";

export default function PropertyIntelligencePage() {
  const org = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: ORG_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: ORG_NAME, publisher: { "@id": org["@id"] }, inLanguage: "en-AU" },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/property-intelligence`,
        url: `${SITE_URL}/property-intelligence`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": org["@id"] },
        inLanguage: "en-AU",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${articleHref(a)}`,
            name: a.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Property Intelligence", item: `${SITE_URL}/property-intelligence` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* A. Editorial hero */}
      <section className="relative overflow-hidden bg-paper px-6 pb-20 pt-36 lg:px-16 lg:pb-24 lg:pt-40" aria-labelledby="pi-h1">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="mb-8 flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.25em] text-gold">
              <span className="block h-px w-10 bg-gold" />
              SupraYield Property Intelligence
            </p>
            <h1
              id="pi-h1"
              className="mb-8 font-cormorant text-5xl font-light leading-[1.02] text-ink sm:text-6xl xl:text-7xl"
            >
              Make Better Property Decisions.{" "}
              <em className="italic text-gold">Start With Better Information.</em>
            </h1>
            <p className="mb-10 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Explore practical property guides, independent insights and detailed explanations designed to help you
              understand the decisions behind buying property in Western Australia.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="#articles"
                className="bg-ink px-10 py-4 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-paper no-underline transition-colors duration-200 hover:bg-gold hover:text-ink"
              >
                Browse All Articles
              </Link>
              <Link
                href={articleHref(f)}
                className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.15em] text-muted no-underline transition-colors duration-200 after:content-['→'] hover:text-ink"
              >
                Start With the Featured Guide
              </Link>
            </div>
          </div>

          <div className="relative">
            <ImageSlot
              alt="Western Australian home with architectural plans overlaid, representing property research"
              motif="plan"
              ratio="aspect-[5/4]"
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute -bottom-6 left-6 bg-ink px-6 py-5 text-paper sm:left-auto sm:right-6">
              <p className="font-cormorant text-4xl font-light leading-none text-gold-light">{articles.length}</p>
              <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/55">
                In-depth guides · Perth &amp; WA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Featured article */}
      <section className="bg-ink px-6 py-24 text-paper lg:px-16 lg:py-28" aria-labelledby="featured-h">
        <p className="mb-10 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-gold-light after:block after:h-px after:w-14 after:bg-gold-light/50 after:content-['']">
          Featured Guide
        </p>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Link href={articleHref(f)} tabIndex={-1} aria-hidden="true" className="block no-underline">
            <ImageSlot src={f.cover} alt={f.coverAlt} motif={f.motif} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" />
          </Link>
          <div>
            <p className="mb-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.18em]">
              <span className="text-gold-light">{categoryName(f.category)}</span>
              <span className="text-white/30" aria-hidden="true">/</span>
              <span className="text-white/50">{f.readingMinutes} min read</span>
            </p>
            <h2 id="featured-h" className="mb-6 font-cormorant text-4xl font-light leading-[1.1] text-paper lg:text-5xl">
              {f.title}
            </h2>
            <p className="mb-10 max-w-lg text-base leading-relaxed text-white/60">{f.excerpt}</p>
            <Link
              href={articleHref(f)}
              className="inline-block bg-gold px-10 py-4 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink no-underline transition-colors duration-200 hover:bg-gold-light"
            >
              Read Article →
            </Link>
          </div>
        </div>
      </section>

      {/* C + D. Topics, search, filters and all articles */}
      <ArticleExplorer articles={articles} categories={categories} />

      {/* E. Trust / brand introduction */}
      <section className="bg-sage px-6 py-24 text-white lg:px-16 lg:py-28" aria-labelledby="why-h">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-gold-light">Why We Publish</p>
          <h2 id="why-h" className="mb-8 font-cormorant text-4xl font-light leading-[1.1] text-white lg:text-5xl">
            Property Knowledge Should Help You <em className="italic text-gold-light">Make Better Decisions.</em>
          </h2>
          <p className="mb-5 text-[1.02rem] leading-relaxed text-white/75">
            Property decisions involve more than finding a house. Understanding fees, risks, rental potential,
            negotiation and the details behind a property can make a meaningful difference.
          </p>
          <p className="text-[1.02rem] leading-relaxed text-white/75">
            SupraYield publishes practical information to help buyers ask better questions and make more informed decisions.
          </p>
        </div>
      </section>

      {/* F. Conversion */}
      <IntelligenceCta
        eyebrow="Get Started"
        heading={
          <>
            Found a Property <em className="italic text-gold">You&apos;re Interested In?</em>
          </>
        }
        paragraphs={[
          "Before making a decision, understand what you're looking at. SupraYield can help you investigate a property and explore the right next steps.",
        ]}
        primaryLabel="Get a Property Checked"
        secondaryLabel="Explore SupraYield Services"
      />
    </>
  );
}
