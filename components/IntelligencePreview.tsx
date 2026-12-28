import Link from "next/link";
import ArticleCard from "@/components/intelligence/ArticleCard";
import SectionHeading from "@/components/SectionHeading";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { articles, featuredArticle, getRelated } from "@/lib/property-intelligence";

/** Homepage preview of published guides: the featured article and two related to it. */
export default function IntelligencePreview() {
  const picks = [featuredArticle, ...getRelated(featuredArticle)].slice(0, 3);
  return (
    <section id="intelligence" aria-labelledby="intelligence-heading" className="section border-t border-border bg-ivory">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Property Intelligence" id="intelligence-heading" title={<>Read before you <em className="text-gold-deep">buy</em></>}>
            Practical guides on fees, property assessment, negotiation and rental potential. General information only.
          </SectionHeading>
          <Link href="/property-intelligence" className="btn-secondary self-start lg:self-auto">All {articles.length} guides</Link>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {picks.map((a, i) => <ArticleCard key={a.id} article={a} image={LANDING_IMAGES.guides[i]} />)}
        </div>
      </div>
    </section>
  );
}
