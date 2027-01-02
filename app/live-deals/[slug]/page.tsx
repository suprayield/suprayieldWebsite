import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCallButton from "@/components/BookCallButton";
import Footer from "@/components/Footer";
import { ImageLabel, Specs, StatusTag } from "@/components/live-deals/DealParts";
import Navbar from "@/components/Navbar";
import { DEAL_NOTICE, IMAGE_NOTICE, PUBLIC_DEALS, getDeal } from "@/lib/live-deals";
import { STATUS_LABEL, formatDate } from "@/lib/live-deals-shared";
import { ORG_NAME } from "@/lib/site";
import { DISCLAIMER } from "@/lib/strategic";

/** Only published records have a page; anything else is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => PUBLIC_DEALS.map((d) => ({ slug: d.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const deal = getDeal((await params).slug);
  if (!deal) return {};
  const url = `/live-deals/${deal.slug}`;
  const closed = deal.status === "closed";
  const title = `${closed ? "Closed: " : ""}${deal.title} | SupraYield`;
  const description = closed ? `This opportunity in ${deal.suburb}, ${deal.state} is closed.` : deal.summary;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_AU", siteName: ORG_NAME, url, title, description },
    twitter: { card: "summary", title, description },
    ...(closed && { robots: { index: false, follow: true } }),
  };
}

function Panel({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
      <h2 className="mb-4 border-b border-gold/25 pb-3 font-display text-2xl text-paper">{heading}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-[0.94rem] leading-relaxed text-paper/80">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function DealPage({ params }: Props) {
  const deal = getDeal((await params).slug);
  if (!deal) notFound();
  const closed = deal.status === "closed";
  const figures = [
    deal.rent,
    deal.appraisal ? { label: "Source-supplied rental appraisal (not guaranteed)", value: deal.appraisal } : null,
    deal.lease ? { label: "Lease (as reported)", value: deal.lease } : null,
  ].filter((f) => f !== null);

  return (
    <>
      <Navbar />
      <main id="main" className="on-dark bg-[#0d0d0b] pb-16 pt-[96px] text-paper">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper/60">
            <Link href="/live-deals" className="inline-flex min-h-[40px] items-center hover:text-gold-light">← Live Deal Room</Link>
          </nav>

          <header className="mt-3">
            <StatusTag status={deal.status} />
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.08] sm:text-5xl">{deal.title}</h1>
            <p className="mt-3 text-[0.92rem] text-paper/65">{deal.suburb}, {deal.state} · {deal.category}</p>
          </header>

          {closed && (
            <p className="mt-6 rounded-2xl border border-white/20 p-5 text-[0.95rem] text-paper/85">This opportunity is closed and is no longer available.</p>
          )}

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              {deal.image && (
                <figure className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
                  <Image src={deal.image.src} alt={deal.image.alt} fill sizes="(min-width: 1024px) 760px, 100vw" loading="eager" fetchPriority="high" className="object-cover" />
                  {deal.image.alt.startsWith("Illustrative") && <ImageLabel />}
                </figure>
              )}
              <p className="text-[0.98rem] leading-[1.75] text-paper/80">{deal.summary}</p>
              <Panel heading="Key features"><Bullets items={deal.features} /></Panel>
              {deal.potential.length > 0 && <Panel heading="Potential, subject to due diligence and approval"><Bullets items={deal.potential} /></Panel>}
              <Panel heading="Due diligence considerations"><Bullets items={deal.diligence} /></Panel>
              {deal.further && <Panel heading="Further information"><p className="text-[0.94rem] leading-relaxed text-paper/80">{deal.further}</p></Panel>}
            </div>

            <aside aria-label="Opportunity facts" className="self-start rounded-3xl border border-gold/30 bg-[#151512] p-6 sm:p-7 lg:sticky lg:top-24">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{deal.price.basis}</p>
              <p className="font-display text-4xl text-gold-light">{deal.price.label}</p>
              <Specs deal={deal} className="mt-5 border-y border-white/10 py-4" />
              {figures.length > 0 && (
                <dl className="mt-5 space-y-4">
                  {figures.map((f) => (
                    <div key={f.label}>
                      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{f.label}</dt>
                      <dd className="mt-1 text-[0.95rem] text-paper">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-[0.85rem]">
                <div><dt className="text-paper/60">Status</dt><dd>{STATUS_LABEL[deal.status]}</dd></div>
                <div><dt className="text-paper/60">Last updated</dt><dd>{formatDate(deal.updated)}</dd></div>
              </dl>
              {!closed && (
                <>
                  {deal.videoUrl && (
                    <a href={deal.videoUrl} target="_blank" rel="noopener noreferrer" className="btn mt-5 w-full border border-white/25 text-paper hover:border-gold">
                      Watch the walkthrough<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  <BookCallButton source={`deal:${deal.slug}`} about={deal.title} className="btn-gold mt-5 w-full">Discuss this opportunity</BookCallButton>
                  <p className="mt-3 text-[0.75rem] leading-relaxed text-paper/60">
                    Subject to availability and confirmation. A booking is confirmed only by Calendly&apos;s email and does not reserve the property.
                    An exact address or documents are not shared automatically.
                  </p>
                </>
              )}
            </aside>
          </div>

          <p className="mt-10 border-t border-white/10 pt-6 text-[0.78rem] leading-relaxed text-paper/55">{DEAL_NOTICE} {deal.image?.alt.startsWith("Illustrative") && IMAGE_NOTICE} {DISCLAIMER}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
