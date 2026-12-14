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
      <p className="mb-6 font-mono text-[0.68rem] uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
      <h2 className="mb-6 font-cormorant text-4xl font-light leading-[1.1] text-paper lg:text-5xl">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p} className="mx-auto mb-4 max-w-xl text-base leading-relaxed text-white/60">
          {p}
        </p>
      ))}
      {tagline && (
        <p className="mx-auto mb-2 mt-8 max-w-xl font-cormorant text-2xl italic leading-snug text-gold-light">{tagline}</p>
      )}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href={primaryHref}
          className="bg-gold px-9 py-4 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink no-underline transition-colors duration-200 hover:bg-gold-light"
        >
          {primaryLabel}
        </Link>
        {secondaryLabel && (
          <Link
            href={secondaryHref}
            className="border border-white/25 px-9 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper no-underline transition-colors duration-200 hover:border-gold hover:text-gold"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );

  if (variant === "inline") {
    return <section className="mt-20 bg-ink px-6 py-16 sm:px-12">{inner}</section>;
  }
  return <section className="bg-ink px-6 py-28 lg:px-16 lg:py-36">{inner}</section>;
}
