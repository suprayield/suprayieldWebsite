import { COVERAGE_LINE, FEES_LINE, OBLIGATION_LINE, SERVICES_LINE } from "@/lib/business";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  heading: ReactNode;
  paragraphs: string[];
  tagline?: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** "band" = full-width dark section; "inline" = dark panel inside the reading column area */
  variant?: "band" | "inline";
};

/**
 * Conversion block. Links point at sections that exist on the main site
 * ("/#contact", "/#how"); update them if dedicated service pages are added.
 */
export default function IntelligenceCta({
  eyebrow = "Next Step",
  heading,
  paragraphs,
  tagline,
  primaryLabel,
  primaryHref = "/#contact",
  secondaryLabel = "Explore SupraYield Services",
  secondaryHref = "/#how",
  variant = "band",
}: Props) {
  const inner = (
    <div className="relative z-10 mx-auto max-w-3xl text-center">
      <p className="mb-6 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
      <h2 className="mb-6 font-display text-4xl leading-[1.1] text-paper lg:text-5xl">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p} className="mx-auto mb-4 max-w-xl text-base leading-relaxed text-white/60">
          {p}
        </p>
      ))}
      <p className="mb-6 text-[0.9rem] leading-relaxed text-paper/70">
        {COVERAGE_LINE} {SERVICES_LINE} {FEES_LINE} {OBLIGATION_LINE}
      </p>
      {tagline && (
        <p className="mx-auto mb-2 mt-8 max-w-xl font-display text-2xl italic leading-snug text-gold-light">{tagline}</p>
      )}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href={primaryHref}
          className="btn-gold"
        >
          {primaryLabel}
        </Link>
        {secondaryLabel && (
          <Link
            href={secondaryHref}
            className="btn border border-white/25 text-paper hover:border-gold hover:text-gold-light"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );

  if (variant === "inline") {
    return <section className="on-dark mt-20 rounded-3xl bg-ink px-6 py-16 sm:px-12">{inner}</section>;
  }
  return <section className="on-dark bg-ink px-6 py-28 lg:px-16 lg:py-36">{inner}</section>;
}
