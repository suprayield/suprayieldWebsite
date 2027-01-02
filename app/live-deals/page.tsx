import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import Footer from "@/components/Footer";
import JsonLd from "@/components/intelligence/JsonLd";
import DealExplorer from "@/components/live-deals/DealExplorer";
import { LiveDot } from "@/components/live-deals/DealParts";
import Navbar from "@/components/Navbar";
import { ACTIVE_DEALS, DEAL_NOTICE, recentSince } from "@/lib/live-deals";
import { formatDate } from "@/lib/live-deals-shared";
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
      <main id="main" className="on-dark bg-[#0d0d0b] text-paper">
        {/* No hero: a compact heading, then straight into the deals. Fine gold contour lines sit behind it. */}
        <div className="relative isolate overflow-hidden pb-16 pt-[90px] sm:pt-[96px]">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] w-full text-gold/[0.09]" viewBox="0 0 1440 520" preserveAspectRatio="none" fill="none" stroke="currentColor">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <path key={i} d={`M0 ${120 + i * 46} C 240 ${40 + i * 52}, 480 ${230 + i * 30}, 760 ${130 + i * 44} S 1220 ${20 + i * 60}, 1440 ${90 + i * 48}`} />
            ))}
          </svg>
          <div className="container-site">
            <header className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold-light">SupraYield · Live Opportunities</p>
                <h1 className="mt-2 font-display text-[2.6rem] leading-none sm:text-5xl">Live Deal Room</h1>
                <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-paper/70">
                  Current property opportunities and acquisition scenarios being reviewed by SupraYield.
                </p>
              </div>
              <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#ff4d4f]/40 bg-[#ff4d4f]/[0.07] px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] sm:self-auto sm:px-4 sm:py-2 sm:text-[0.72rem] sm:tracking-[0.16em]">
                <LiveDot />
                {ACTIVE_DEALS.length} active {ACTIVE_DEALS.length === 1 ? "listing" : "listings"}
              </p>
            </header>

            <DealExplorer deals={ACTIVE_DEALS} recentSince={recentSince()} />
            <p className="mt-6 text-[0.76rem] leading-relaxed text-paper/55">{DEAL_NOTICE}</p>
          </div>
        </div>

        <section aria-labelledby="activity-h" className="border-t border-white/10 py-14">
          <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr]">
            <h2 id="activity-h" className="font-display text-3xl">Recent deal activity</h2>
            <ol className="border-l border-gold/35">
              {activity.map((a) => (
                <li key={`${a.slug}-${a.date}-${a.event}`} className="relative pb-5 pl-6 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[4px] top-2 h-[7px] w-[7px] rounded-full bg-gold" />
                  <time dateTime={a.date} className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper/55">{formatDate(a.date)}</time>
                  <p className="text-[0.9rem] leading-relaxed text-paper/85">
                    <Link href={`/live-deals/${a.slug}`} className="underline decoration-gold/50 underline-offset-4 hover:text-gold-light">{a.title}</Link>
                    <span className="text-paper/60"> · {a.event}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="deal-cta-h" className="border-t border-gold/25 bg-ink px-5 py-16 text-center">
          <h2 id="deal-cta-h" className="font-display text-3xl sm:text-4xl">Interested in a live opportunity?</h2>
          <p className="mx-auto mt-4 max-w-lg text-[0.92rem] leading-relaxed text-paper/70">
            Book a consultation and tell us which one. Booking a call does not reserve a property, and please don&apos;t send financial or identity documents.
          </p>
          <BookCallButton source="deal:deal-room" className="btn-gold mt-7">Book a Consultation</BookCallButton>
        </section>

        <aside aria-label="Disclaimer" className="border-t border-white/10 py-8">
          <p className="container-site text-[0.78rem] leading-relaxed text-paper/55">{DISCLAIMER}</p>
        </aside>
      </main>
      <Footer />
    </>
  );
}
