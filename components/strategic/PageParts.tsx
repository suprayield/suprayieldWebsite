import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import FaqList from "@/components/intelligence/FaqList";
import JsonLd from "@/components/intelligence/JsonLd";
import { CALENDLY_URL } from "@/lib/calendly";
import { ORG_NAME, SITE_URL } from "@/lib/site";
import { DISCLAIMER, HUB, VISUALS, getPage, type Reference, type StrategicPage } from "@/lib/strategic";
import Visual from "./Visual";

/** The booking source names the page, so the enquiry can be traced to where it started. */
export const bookingSource = (page: StrategicPage) => `strategic:${page.slug}`;

export function SourceLink({ reference }: { reference: Reference }) {
  return (
    <>
      {" "}
      Reference:{" "}
      <a href={reference.url} target="_blank" rel="noopener noreferrer" className="break-words font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
        {reference.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      .
    </>
  );
}

export function Breadcrumbs({ page }: { page: StrategicPage }) {
  const crumbs = [
    { name: "Home", href: "/" },
    ...(page.slug === HUB.slug ? [] : [{ name: HUB.label, href: `/${HUB.slug}` }]),
  ];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
        {crumbs.map((c) => (
          <li key={c.href} className="flex items-center gap-2">
            <Link href={c.href} className="inline-flex min-h-[32px] items-center hover:text-ink">{c.name}</Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">{page.label}</li>
      </ol>
    </nav>
  );
}

export function StructuredData({ page }: { page: StrategicPage }) {
  const url = `${SITE_URL}/${page.slug}`;
  const trail = [
    { name: "Home", item: SITE_URL },
    ...(page.slug === HUB.slug ? [] : [{ name: HUB.label, item: `${SITE_URL}/${HUB.slug}` }]),
    { name: page.label, item: url },
  ];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: page.seoTitle,
            description: page.description,
            inLanguage: "en-AU",
            isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: ORG_NAME },
          },
          { "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })) },
          {
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.ref ? `${f.a} Reference: ${f.ref.label}.` : f.a },
            })),
          },
        ],
      }}
    />
  );
}

export function PageFaqs({ page }: { page: StrategicPage }) {
  return (
    <FaqList
      faq={page.faqs.map((f) => ({ q: f.q, a: f.a, anchor: `faq-${f.id}`, extra: f.ref && <SourceLink reference={f.ref} /> }))}
    />
  );
}

const CONDITIONS = [
  "An agreed scope of work.",
  "Applicable licensing and authorisations.",
  "Independent specialist review.",
  "Planning and other relevant approvals.",
  "Seller, operator and third-party agreement.",
];

export function Conditions() {
  return (
    <section aria-labelledby="conditions-h" className="mt-16 rounded-2xl border border-border bg-ivory p-7 sm:p-9">
      <h2 id="conditions-h" className="font-display text-3xl leading-[1.15] text-ink">Before anything proceeds</h2>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">Any work described on this page is subject to:</p>
      <ul className="mt-4 grid gap-3 text-[0.95rem] leading-relaxed text-ink/80 sm:grid-cols-2">
        {CONDITIONS.map((c) => (
          <li key={c} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RelatedPages({ page }: { page: StrategicPage }) {
  return (
    <section aria-labelledby="related-pages-h" className="section border-t border-border bg-cream">
      <div className="container-site">
        <p className="eyebrow mb-5">Keep exploring</p>
        <h2 id="related-pages-h" className="h-section">Related pages</h2>
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.related.map((slug) => {
            const target = getPage(slug)!;
            return (
              <li key={slug}>
                <Link href={`/${slug}`} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-gold">
                  <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                    <Visual visual={VISUALS[slug]} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl leading-tight text-ink group-hover:text-gold-deep">{target.label}</h3>
                    <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{target.description}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function StrategicCta({ page }: { page: StrategicPage }) {
  return (
    <section aria-labelledby="strategic-cta-h" className="on-dark bg-ink px-5 py-20 text-center text-paper sm:py-28">
      <div className="mx-auto max-w-2xl">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-light">Next step</p>
        <h2 id="strategic-cta-h" className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">Start with a <em className="text-gold-light">conversation</em>.</h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-paper/75">
          An introductory call carries no obligation to proceed. Fees depend on the scope of work. Please don&apos;t send
          financial or identity documents.
        </p>
        <BookCallButton source={bookingSource(page)} className="btn-gold mt-9">{page.cta}</BookCallButton>
        <p className="mt-5 text-[0.78rem] text-paper/60">
          Your time is confirmed by Calendly by email.{" "}
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-paper">
            Open Calendly in a new tab
          </a>
        </p>
      </div>
    </section>
  );
}

export function Disclaimer() {
  return (
    <aside aria-label="Disclaimer" className="border-t border-border bg-paper py-8">
      <p className="container-site text-[0.82rem] leading-relaxed text-muted">{DISCLAIMER}</p>
    </aside>
  );
}
