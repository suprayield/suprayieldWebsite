import Link from "next/link";
import ImageSlot from "./ImageSlot";
import { articleHref, categoryName, type Article } from "@/lib/pi-shared";

/** `image` replaces the article's own cover on this card only. */
export default function ArticleCard({ article, image }: { article: Article; image?: { src: string; alt: string } }) {
  const href = articleHref(article);
  const cat = categoryName(article.category);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-ivory transition-[border-color,box-shadow] duration-300 hover:border-gold/70 hover:shadow-card">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden no-underline">
        <ImageSlot
          src={image?.src ?? article.cover}
          alt={image?.alt ?? article.coverAlt}
          motif={article.motif}
          ratio="aspect-[16/10]"
          rounded={false}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="!border-0 !border-b !border-border transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <p className="mb-4 flex items-center gap-3 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.18em]">
          <span className="text-gold-ink">{cat}</span>
          <span className="text-ink/30" aria-hidden="true">/</span>
          <span className="text-muted">{article.readingMinutes} min read</span>
        </p>
        <h3 className="mb-4 font-display text-[1.65rem] leading-[1.15] text-ink">
          <Link href={href} className="no-underline transition-colors group-hover:text-gold-ink">
            {article.title}
          </Link>
        </h3>
        <p className="mb-6 line-clamp-3 text-[0.92rem] leading-relaxed text-muted">{article.excerpt}</p>
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-2 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.16em] text-ink no-underline transition-colors group-hover:text-gold-ink"
          aria-label={`Read article: ${article.title}`}
        >
          Read Article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
