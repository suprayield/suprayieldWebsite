import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import Footer from "@/components/Footer";
import JsonLd from "@/components/intelligence/JsonLd";
import DealExplorer from "@/components/live-deals/DealExplorer";
import Navbar from "@/components/Navbar";
import { ACTIVE_DEALS, DEAL_NOTICE, recentSince } from "@/lib/live-deals";
import { formatDate, isOpenForEnquiries, isRecent } from "@/lib/live-deals-shared";
import { ORG_NAME, SITE_URL } from "@/lib/site";
import { DISCLAIMER } from "@/lib/strategic";

/** Rebuilt at most daily, so "added in last 30 days" does not go stale between releases. */
export const revalidate = 86400;

const TITLE = "Live Deals: Current Property Opportunities | SupraYield";
const DESCRIPTION =
  "Current property opportunities and acquisition scenarios being reviewed by SupraYield, with source-supplied prices and rental details, subject to confirmation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/live-deals" },
  openGraph: { type: "website", locale: "en_AU", siteName: ORG_NAME, url: "/live-deals", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const activity = ACTIVE_DEALS.flatMap((d) => d.history.map((h) => ({ ...h, slug: d.slug, title: d.title })))
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 8);

export default function LiveDealsPage() {
  const url = `${SITE_URL}/live-deals`;
  const since = recentSince();
  const stats = [
    { label: "Active opportunities", value: ACTIVE_DEALS.length },
    { label: "Open for enquiries", value: ACTIVE_DEALS.filter(isOpenForEnquiries).length },
    { label: "Under review", value: ACTIVE_DEALS.filter((d) => d.status === "under_review").length },
    { label: "Recently added", value: ACTIVE_DEALS.filter((d) => isRecent(d, since)).length, note: "Last 30 days" },
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${url}#webpage`,
          url,
          name: TITLE,
          description: DESCRIPTION,
          inLanguage: "en-AU",
          isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: ORG_NAME },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: ACTIVE_DEALS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title, url: `${url}/${d.slug}` })),
          },
        }}
      />
      <Navbar />
      <main id="main" className="bg-paper">
        {/* No hero: a compact heading with the figures beside it, then straight into the deals. */}
        <div className="container-site pb-14 pt-[96px] lg:pt-[104px]">
          <header className="mb-5 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div>
              <p className="eyebrow">SupraYield · Live Opportunities</p>
              <h1 className="mt-2 font-display text-[2.6rem] leading-none text-ink sm:text-5xl">Live Deal Room</h1>
              <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-muted">
                Current property opportunities and acquisition scenarios being reviewed by SupraYield.
              </p>
            </div>
            <dl aria-label="Deal room summary" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/45 bg-gold/30 shadow-card sm:grid-cols-4 lg:w-[560px]">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-row-reverse items-center justify-end gap-2.5 bg-[#eee7d6] px-3.5 py-2 sm:flex-col-reverse sm:items-start sm:gap-0 sm:px-4 sm:py-4">
                  <dt className="text-[0.62rem] sm:mt-1.5 font-semibold uppercase leading-snug tracking-[0.1em] text-muted">
                    {s.label}
                    {s.note && <span className="sr-only"> ({s.note.toLowerCase()})</span>}
                  </dt>
                  <dd className="font-display text-[1.8rem] leading-none text-ink sm:text-[2.4rem]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <DealExplorer deals={ACTIVE_DEALS} recentSince={since} />
          <p className="mt-6 text-[0.76rem] leading-relaxed text-muted">{DEAL_NOTICE}</p>
        </div>

        <section aria-labelledby="activity-h" className="border-t border-border bg-ivory py-12">
          <div className="container-site">
            <h2 id="activity-h" className="font-display text-3xl text-ink">Recent deal activity</h2>
            <ol className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {activity.map((a) => (
                <li key={`${a.slug}-${a.date}-${a.event}`} className="border-l-2 border-gold/50 pl-4">
                  <time dateTime={a.date} className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-muted">{formatDate(a.date)}</time>
                  <p className="text-[0.88rem] leading-relaxed text-ink/85">
                    <Link href={`/live-deals/${a.slug}`} className="underline decoration-gold underline-offset-4 hover:text-gold-ink">{a.title}</Link>
                    <span className="text-muted"> · {a.event}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="deal-cta-h" className="border-t border-gold/30 bg-[#eee7d6] px-5 py-14 text-center">
          <h2 id="deal-cta-h" className="font-display text-3xl text-ink sm:text-4xl">Interested in a live opportunity?</h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.92rem] leading-relaxed text-muted">
            Book a consultation and tell us which one. Booking a call does not reserve a property, and please don&apos;t send financial or identity documents.
          </p>
          <BookCallButton source="deal:deal-room" className="btn-primary mt-6">Book a Consultation</BookCallButton>
        </section>

        <aside aria-label="Disclaimer" className="border-t border-border py-8">
          <p className="container-site text-[0.78rem] leading-relaxed text-muted">{DISCLAIMER}</p>
        </aside>
      </main>
      <Footer />
    </>
  );
}
