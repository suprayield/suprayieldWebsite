import Link from "next/link";

/** The SupraYield wordmark, used by the header and footer. */
export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="SupraYield home" className={`font-display text-[1.75rem] leading-none tracking-[0.02em] ${light ? "text-paper" : "text-ink"}`}>
      Supra<span className={`italic ${light ? "text-gold-light" : "text-gold-deep"}`}>Yield</span>
    </Link>
  );
}
