import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/intelligence/ArticleBody";
import ArticleCard from "@/components/intelligence/ArticleCard";
import FaqList from "@/components/intelligence/FaqList";
import ImageSlot from "@/components/intelligence/ImageSlot";
import IntelligenceCta from "@/components/intelligence/IntelligenceCta";
import JsonLd from "@/components/intelligence/JsonLd";
import ShareBar from "@/components/intelligence/ShareBar";
import { ARTICLE_PAGES, getPage } from "@/lib/strategic";
import {
  ORG_NAME,
  SITE_URL,
  articleHref,
  articles,
  categoryName,
  getArticle,
  getRelated,
  slugify,
} from "@/lib/property-intelligence";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = articleHref(a);
  return {
    title: { absolute: `${a.title} | SupraYield Property Intelligence` },
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.title,
      description: a.description,
      url,
      type: "article",
      locale: "en_AU",
      siteName: "SupraYield Property Intelligence",
      ...(a.cover ? { images: [{ url: a.cover, alt: a.coverAlt }] } : {}),
    },
    twitter: { card: a.cover ? "summary_large_image" : "summary", title: a.title, description: a.description },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const url = `${SITE_URL}${articleHref(a)}`;
  const cat = categoryName(a.category);
  const standfirst = a.intro.slice(0, a.leadCount);
  const related = getRelated(a);
  const toc = [...a.sections.map((s) => s.heading), "Frequently asked questions"].map((h, i, all) => ({
    label: h,
    id: i === all.length - 1 ? "faq" : slugify(h),
  }));

  const org = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: ORG_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: a.title,
        description: a.description,
        url,
        mainEntityOfPage: url,
        articleSection: cat,
        inLanguage: "en-AU",
        author: { "@id": org["@id"] },
        publisher: { "@id": org["@id"] },
        isPartOf: { "@type": "Blog", name: "SupraYield Property Intelligence", url: `${SITE_URL}/property-intelligence` },
        ...(a.cover ? { image: `${SITE_URL}${a.cover}` } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Property Intelligence", item: `${SITE_URL}/property-intelligence` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: a.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <article>
        {/* Header */}
        <header className="bg-paper gutter pb-12 pt-32 lg:pt-36">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex flex-wrap items-center gap-2 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                <li>
                  <Link href="/" className="no-underline transition-colors hover:text-gold">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/property-intelligence" className="no-underline transition-colors hover:text-gold">
                    Property Intelligence
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="max-w-[22rem] truncate text-ink">
                  {a.title}
                </li>
              </ol>
            </nav>

            <p className="mb-6 flex items-center gap-3 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.2em]">
              <span className="text-gold-ink">{cat}</span>
              <span className="text-ink/30" aria-hidden="true">/</span>
              <span className="text-muted">{a.readingMinutes} min read</span>
            </p>
            <h1 className="mb-8 font-display text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.6rem]">
              {a.title}
            </h1>
            <div className="mb-10 max-w-3xl space-y-3 border-l-2 border-gold pl-6 text-[1.15rem] leading-relaxed text-ink/75 sm:text-[1.25rem]">
              {standfirst.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="flex flex-col gap-5 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans font-semibold text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                By <span className="text-ink">{ORG_NAME}</span> · Property Intelligence
              </p>
              <ShareBar title={a.title} />
            </div>
          </div>
        </header>

        {/* Cover */}
        <div className="bg-paper gutter ">
          <div className="mx-auto max-w-6xl">
            <ImageSlot
              src={a.cover}
              alt={a.coverAlt}
              motif={a.motif}
              label={cat}
              ratio="aspect-[16/9] lg:aspect-[21/9]"
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
            />
          </div>
        </div>

        {/* Body + sticky contents */}
        <div className="bg-paper gutter pb-24 pt-16 lg:pt-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-[13rem_minmax(0,45rem)] lg:justify-center lg:gap-20">
            <aside className="hidden lg:block">
              <nav aria-label="In this article" className="sticky top-28">
                <p className="mb-5 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.2em] text-gold-ink">In this article</p>
                <ol className="space-y-3 border-l border-border">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-[0.85rem] leading-snug text-muted no-underline transition-colors hover:border-gold hover:text-ink"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div>
              <ArticleBody article={a} />
              <FaqList faq={a.faq} />
              {ARTICLE_PAGES[a.slug] && (
                <p className="mt-10 border-l-2 border-gold pl-5 text-[0.98rem] leading-relaxed text-ink/80">
                  Related:{" "}
                  {ARTICLE_PAGES[a.slug].map((slug) => (
                    <Link key={slug} href={`/${slug}`} className="font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
                      {getPage(slug)!.label}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="bg-cream gutter py-24 " aria-labelledby="related-h">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-6 flex items-center gap-3 font-sans font-semibold text-[0.65rem] uppercase tracking-[0.25em] text-gold-ink after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']">
              Keep Reading
            </p>
            <h2 id="related-h" className="font-display text-4xl leading-[1.1] text-ink lg:text-5xl">
              Related <em className="italic text-gold-deep">articles</em>
            </h2>
          </div>
          <Link
            href="/property-intelligence"
            className="font-sans font-semibold text-[0.68rem] uppercase tracking-[0.16em] text-ink no-underline transition-colors hover:text-gold"
          >
            ← All Property Intelligence
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <ArticleCard key={r.id} article={r} />
          ))}
        </div>
      </section>

      {/* Final CTA, using the article's own closing section */}
      <IntelligenceCta
        eyebrow="Your Next Step"
        heading={a.cta.heading}
        paragraphs={a.cta.paragraphs}
        tagline={a.cta.tagline}
        primaryLabel={a.ctaLabel}
        secondaryLabel="Explore SupraYield Services"
      />
    </>
  );
}
