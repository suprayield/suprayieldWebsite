import Link from "next/link";
import { HOMEPAGE } from "@/lib/strategic";
import ScrollReveal from "./ScrollReveal";

/** Homepage introduction to the Strategic Acquisitions pages. */
export default function StrategicSection() {
  return (
    <section id="strategic" aria-labelledby="strategic-heading" className="section on-dark scroll-mt-16 bg-ink text-paper">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <ScrollReveal>
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-light">{HOMEPAGE.navLabel}</p>
          <h2 id="strategic-heading" className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]">{HOMEPAGE.headline}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75 sm:text-[1.0625rem]">{HOMEPAGE.body}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={HOMEPAGE.cta.href} className="btn-gold">{HOMEPAGE.cta.label}</Link>
            <Link href={HOMEPAGE.secondary.href} className="btn border border-white/25 text-paper hover:border-gold hover:text-gold-light">
              {HOMEPAGE.secondary.label}
            </Link>
          </div>
        </ScrollReveal>
        <ul className="self-center border-t border-white/15">
          {HOMEPAGE.services.map((service) => (
            <li key={service} className="flex items-baseline gap-4 border-b border-white/15 py-5">
              <span aria-hidden="true" className="h-px w-6 shrink-0 self-center bg-gold" />
              <span className="font-display text-2xl leading-snug">{service}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
