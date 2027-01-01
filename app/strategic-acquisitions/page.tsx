import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  Breadcrumbs, Conditions, Disclaimer, PageFaqs, RelatedPages, StrategicCta, StructuredData, bookingSource,
} from "@/components/strategic/PageParts";
import Visual from "@/components/strategic/Visual";
import { GROUPS, HUB, VISUALS, getPage, pageMetadata } from "@/lib/strategic";

export const metadata: Metadata = pageMetadata(HUB);

const [lookBeyond, method] = HUB.sections;
/** "Beyond the asking price. A seller's..." becomes a heading and its explanation. */
const pillars = lookBeyond.blocks.map(({ text }) => {
  const end = text.indexOf(". ") + 1;
  return { title: text.slice(0, end), body: text.slice(end + 1) };
});
/** The first five sentences of the method are its stages; the rest follows them. */
const sentences = method.blocks.flatMap((b) => b.text.split(/(?<=\.)\s+/));
const stages = sentences.slice(0, 5);
const afterStages = sentences.slice(5).join(" ");

export default function StrategicAcquisitionsPage() {
  return (
    <>
      <StructuredData page={HUB} />
      <Navbar />
      <main id="main">
        <header className="bg-paper pb-16 pt-28 lg:pb-24 lg:pt-32">
          <div className="container-site">
            <Breadcrumbs page={HUB} />
            <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <p className="eyebrow mb-6">{HUB.label}</p>
                <h1 className="font-display text-[clamp(2.5rem,9vw,4rem)] leading-[1.04] text-ink lg:text-[clamp(3rem,4.6vw,4.4rem)]">{HUB.h1}</h1>
                <div className="lede mt-7 max-w-xl space-y-4">
                  {HUB.intro.map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <BookCallButton source={bookingSource(HUB)} className="btn-primary">{HUB.cta}</BookCallButton>
                  <a href="#specialist-pages" className="btn-secondary">Explore specialist pages</a>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cream lg:aspect-[5/6]">
                <Visual visual={VISUALS[HUB.slug]} sizes="(min-width: 1024px) 900px, 140vw" priority />
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="beyond-h" className="section border-t border-border bg-ivory">
          <div className="container-site">
            <p className="eyebrow mb-5">The wider view</p>
            <h2 id="beyond-h" className="h-section">{lookBeyond.heading}</h2>
            <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {pillars.map((p, i) => (
                <li key={p.title} className="card flex flex-col bg-paper p-7 sm:p-8">
                  {/* Small plan-style diagrams: price tag, changed floor plan, branching terms. */}
                  <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-deep">
                    {i === 0 && <path d="M8 34 34 8h22v22L30 56 8 34Zm36-14a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM24 34l10 10M30 28l10 10" />}
                    {i === 1 && <><path d="M8 10h48v44H8V10Zm24 0v22H8m24 22V42" /><path strokeDasharray="3 4" d="M32 32h24M44 32v22" /></>}
                    {i === 2 && <path d="M8 32h16c10 0 10-18 20-18h12M24 32c10 0 10 18 20 18h12M44 32h12M24 32h8M50 8l6 6-6 6M50 44l6 6-6 6" />}
                  </svg>
                  <h3 className="mt-6 font-display text-[1.85rem] leading-tight text-ink">{p.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="method-h" className="section on-dark bg-ink text-paper">
          <div className="container-site">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-light">How we work</p>
            <h2 id="method-h" className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]">{method.heading}</h2>
            <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {stages.map((stage, i) => (
                <li key={stage} className="border-t border-gold/50 pt-5">
                  <span aria-hidden="true" className="font-display text-4xl text-gold-light">{i + 1}</span>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-paper/90">{stage}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-paper/70">{afterStages}</p>
          </div>
        </section>

        <section id="specialist-pages" aria-labelledby="directory-h" className="section scroll-mt-16 bg-paper">
          <div className="container-site">
            <p className="eyebrow mb-5">Specialist pages</p>
            <h2 id="directory-h" className="h-section">Explore by opportunity</h2>
            {GROUPS.map((group) => (
              <div key={group.title} className="mt-16">
                <h3 className="border-b border-border pb-4 font-display text-3xl text-ink">{group.title}</h3>
                <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.slugs.map((slug) => {
                    const page = getPage(slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/${slug}`} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-gold">
                          <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                            <Visual visual={VISUALS[slug]} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
                          </div>
                          <div className="flex flex-1 flex-col p-6 sm:p-7">
                            <h4 className="font-display text-[1.75rem] leading-tight text-ink group-hover:text-gold-deep">{page.label}</h4>
                            <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-muted">{page.description}</p>
                            <span className="mt-5 text-[0.8rem] font-semibold text-ink underline decoration-gold underline-offset-4">Read more →</span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-border bg-paper pb-20 pt-4 sm:pb-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <PageFaqs page={HUB} />
            <Conditions />
          </div>
        </div>

        <RelatedPages page={HUB} />
        <StrategicCta page={HUB} />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
}
