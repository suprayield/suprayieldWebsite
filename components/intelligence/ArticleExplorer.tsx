"use client";

import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import type { Article, CategoryId } from "@/lib/pi-shared";

type Cat = { id: CategoryId; name: string; blurb: string };

/**
 * Topic cards + search + filtered grid. All nine+ articles are rendered on the
 * server for the initial HTML; filtering only hides/shows them client-side.
 */
export default function ArticleExplorer({
  articles,
  categories,
}: {
  articles: Article[];
  categories: Cat[];
}) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of articles) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, [articles]);

  const q = query.trim().toLowerCase();
  const visible = articles.filter((a) => {
    if (active !== "all" && a.category !== active) return false;
    if (!q) return true;
    const cat = categories.find((c) => c.id === a.category)?.name ?? "";
    return `${a.title} ${a.excerpt} ${cat}`.toLowerCase().includes(q);
  });

  const choose = (id: CategoryId | "all") => {
    setActive(id);
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Explore topics */}
      <section id="topics" className="bg-cream gutter py-24 lg:py-28" aria-labelledby="topics-h">
        <div className="mb-14 max-w-2xl">
          <p className="mb-6 flex items-center gap-3 font-sans font-semibold text-[0.65rem] uppercase tracking-[0.25em] text-gold-ink after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']">
            Explore Topics
          </p>
          <h2 id="topics-h" className="font-display text-4xl leading-[1.1] text-ink lg:text-5xl">
            Start with the question <em className="italic text-gold-deep">on your mind</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => choose(c.id)}
              aria-pressed={active === c.id}
              className={`flex h-full flex-col bg-cream p-8 text-left transition-colors duration-300 hover:bg-paper ${
                active === c.id ? "!bg-paper" : ""
              }`}
            >
              <span className="mb-6 font-display text-4xl leading-none text-border">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mb-3 font-display text-2xl text-ink">{c.name}</span>
              <span className="mb-6 text-[0.88rem] leading-relaxed text-muted">{c.blurb}</span>
              <span className="mt-auto font-sans font-semibold text-[0.68rem] uppercase tracking-[0.16em] text-gold-ink">
                {counts[c.id] ?? 0} {(counts[c.id] ?? 0) === 1 ? "article" : "articles"}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* All articles */}
      <section id="articles" className="scroll-mt-20 bg-paper gutter py-24 lg:py-28" aria-labelledby="articles-h">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-6 flex items-center gap-3 font-sans font-semibold text-[0.65rem] uppercase tracking-[0.25em] text-gold-ink after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']">
              All Articles
            </p>
            <h2 id="articles-h" className="font-display text-4xl leading-[1.1] text-ink lg:text-5xl">
              The full <em className="italic text-gold-deep">library</em>
            </h2>
          </div>
          <div className="w-full lg:max-w-sm">
            <label htmlFor="pi-search" className="mb-2 block font-sans font-semibold text-[0.68rem] uppercase tracking-[0.18em] text-muted">
              Search articles
            </label>
            <input
              id="pi-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, topics, questions"
              className="w-full rounded-full border border-border bg-ivory px-5 py-3.5 font-sans font-semibold text-[0.8rem] tracking-[0.03em] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold"
            />
          </div>
        </div>

        <div className="mb-12 flex flex-wrap gap-3" role="group" aria-label="Filter articles by topic">
          {[{ id: "all" as const, name: "All" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              aria-pressed={active === c.id}
              className={`rounded-full border px-5 py-2.5 font-sans font-semibold text-[0.66rem] uppercase tracking-[0.15em] transition-colors duration-200 ${
                active === c.id
                  ? "border-ink bg-ink text-paper"
                  : "border-border text-muted hover:border-gold hover:text-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "article" : "articles"} shown
        </p>

        {visible.length === 0 ? (
          <div className="border border-border p-12 text-center">
            <p className="mb-2 font-display text-2xl text-ink">No articles match your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActive("all");
              }}
              className="font-sans font-semibold text-[0.68rem] uppercase tracking-[0.15em] text-gold-ink underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
