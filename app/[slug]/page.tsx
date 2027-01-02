import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookCallButton from "@/components/BookCallButton";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/intelligence/ArticleCard";
import Navbar from "@/components/Navbar";
import {
  Breadcrumbs, Conditions, Disclaimer, PageFaqs, RelatedPages, SourceLink, StrategicCta, StructuredData, bookingSource,
} from "@/components/strategic/PageParts";
import Visual from "@/components/strategic/Visual";
import { getArticle } from "@/lib/property-intelligence";
import { RELATED_ARTICLES, SPECIALIST_PAGES, VISUALS, getPage, groupTitle, pageMetadata } from "@/lib/strategic";

/** The 14 specialist pages share this template. Any other top-level address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SPECIALIST_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getPage((await params).slug);
  return page ? pageMetadata(page) : {};
}

/** Anything made up to show how an assessment works says so beside its heading. */
const isHypothetical = (heading: string) => /^(Illustrative scenario|An example)/.test(heading);

export default async function SpecialistPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const articles = (RELATED_ARTICLES[page.slug] ?? []).map((slug) => getArticle(slug)!);

  return (
    <>
      <StructuredData page={page} />
      <Navbar />
      <main id="main">
        <header className="bg-paper pb-14 pt-28 lg:pb-20 lg:pt-32">
          <div className="container-site">
            <Breadcrumbs page={page} />
            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <p className="eyebrow mb-6">{groupTitle(page.slug)}</p>
                <h1 className="font-display text-[clamp(2.25rem,8.5vw,3.5rem)] leading-[1.07] text-ink lg:text-[clamp(2.75rem,4vw,3.75rem)]">{page.h1}</h1>
                <div className="lede mt-7 max-w-xl space-y-4">
                  {page.intro.map((p) => <p key={p}>{p}</p>)}
                </div>
                <BookCallButton source={bookingSource(page)} className="btn-primary mt-9">{page.cta}</BookCallButton>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border bg-cream">
                <Visual visual={VISUALS[page.slug]} sizes="(min-width: 1024px) 800px, 130vw" priority />
              </div>
            </div>
          </div>
        </header>

        {page.sections.map((section, i) => (
          <section key={section.heading} aria-labelledby={`section-${i}`} className={`border-t border-border py-14 sm:py-20 ${i % 2 ? "bg-paper" : "bg-ivory"}`}>
            <div className="container-site grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
              <div>
                {isHypothetical(section.heading) && (
                  <p className="mb-4 inline-block rounded-full bg-cream px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-ink/80">
                    Hypothetical · not a real property or client result
                  </p>
                )}
                <h2 id={`section-${i}`} className="font-display text-3xl leading-[1.15] text-ink sm:text-4xl">{section.heading}</h2>
              </div>
              <div className="max-w-[65ch] space-y-5 text-[1.02rem] leading-[1.8] text-ink/80">
                {section.blocks.map((b) => (
                  <p key={b.text}>
                    {b.text}
                    {b.ref && <SourceLink reference={b.ref} />}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ))}

        <div className="border-t border-border bg-paper pb-20 pt-4 sm:pb-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <PageFaqs page={page} />
            <Conditions />
          </div>
        </div>

        {articles.length > 0 && (
          <section aria-labelledby="reading-h" className="section border-t border-border bg-ivory">
            <div className="container-site">
              <p className="eyebrow mb-5">Property Intelligence</p>
              <h2 id="reading-h" className="h-section">Related reading</h2>
              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
              </div>
            </div>
          </section>
        )}

        <RelatedPages page={page} />
        <StrategicCta page={page} />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
}
