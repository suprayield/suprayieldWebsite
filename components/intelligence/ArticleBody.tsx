import Link from "next/link";
import type { ReactNode } from "react";
import ImageSlot from "./ImageSlot";
import {
  articleHref,
  getArticleById,
  slotImage,
  slugify,
  type Article,
  type Block,
} from "@/lib/property-intelligence";

/** Wraps the first occurrence of each configured phrase in a link to a related article. */
function withLinks(text: string, article: Article, used: Set<string>): ReactNode {
  for (const l of article.links) {
    if (used.has(l.phrase)) continue;
    const at = text.indexOf(l.phrase);
    if (at === -1) continue;
    used.add(l.phrase);
    const target = getArticleById(l.to);
    return (
      <>
        {text.slice(0, at)}
        <Link
          href={articleHref(target)}
          title={target.title}
          className="text-ink underline decoration-gold decoration-1 underline-offset-[5px] transition-colors hover:text-gold"
        >
          {l.phrase}
        </Link>
        {withLinks(text.slice(at + l.phrase.length), article, used)}
      </>
    );
  }
  return text;
}

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="not-prose my-10 overflow-x-auto border border-border" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="w-full min-w-[30rem] border-collapse text-left text-[0.95rem]">
        <thead>
          <tr className="bg-ink text-paper">
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-5 py-3.5 font-sans font-semibold text-[0.66rem] font-medium uppercase tracking-[0.14em]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, ri) => (
            <tr key={ri} className="border-t border-border odd:bg-paper even:bg-cream/50">
              {r.map((c, ci) => (
                <td key={ci} className={`px-5 py-3.5 leading-snug ${ci === 0 ? "font-semibold text-ink" : "text-ink/80"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleBody({ article }: { article: Article }) {
  const used = new Set<string>();
  const notes = new Set(article.notes);
  const restIntro = article.intro.slice(article.leadCount);

  const renderBlock = (b: Block, key: string) => {
    switch (b.t) {
      case "p":
        if (notes.has(b.text)) {
          return (
            <aside key={key} className="my-8 border-l-2 border-gold bg-cream px-6 py-5 text-[0.98rem] leading-relaxed text-ink/80">
              <span className="mb-1 block font-sans font-semibold text-[0.68rem] uppercase tracking-[0.2em] text-gold-ink">Please note</span>
              {withLinks(b.text, article, used)}
            </aside>
          );
        }
        return <p key={key}>{withLinks(b.text, article, used)}</p>;
      case "h3":
        return (
          <h3 key={key} className="mb-3 mt-10 font-display text-[1.7rem] leading-snug text-ink">
            {b.text}
          </h3>
        );
      case "ul":
        return (
          <ul key={key} className="my-6 space-y-3 pl-0">
            {b.items.map((it, i) => (
              <li
                key={i}
                className="flex gap-4 leading-relaxed before:mt-[0.7em] before:h-1.5 before:w-1.5 before:flex-shrink-0 before:rotate-45 before:bg-gold before:content-['']"
              >
                <span>{withLinks(it, article, used)}</span>
              </li>
            ))}
          </ul>
        );
      case "table":
        return <Table key={key} rows={b.rows} />;
    }
  };

  return (
    <div className="space-y-5 text-[1.1rem] leading-[1.85] text-ink/85">
      {restIntro.map((t, i) => (
        <p key={`i${i}`}>{withLinks(t, article, used)}</p>
      ))}

      {article.sections.map((s, si) => {
        const slotIdx = article.slots.findIndex((x) => x.afterSection === si);
        const slot = slotIdx >= 0 ? article.slots[slotIdx] : null;
        return (
          <section key={s.heading} aria-labelledby={slugify(s.heading)} className="!mt-14">
            <h2
              id={slugify(s.heading)}
              className="mb-6 scroll-mt-28 font-display text-3xl leading-[1.15] text-ink lg:text-[2.35rem]"
            >
              {s.heading}
            </h2>
            <div className="space-y-5">{s.blocks.map((b, bi) => renderBlock(b, `${si}-${bi}`))}</div>
            {slot && (
              <figure className="mt-10">
                <ImageSlot
                  src={slotImage(article.slug, slotIdx + 1)}
                  alt={slot.alt}
                  motif={slot.motif}
                  ratio="aspect-[16/9]"
                  sizes="(min-width: 1024px) 720px, 100vw"
                />
                {slotImage(article.slug, slotIdx + 1) && (
                  <figcaption className="mt-3 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                    {slot.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        );
      })}
    </div>
  );
}
