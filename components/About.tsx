import Image from "next/image";
import LicenceCard from "./LicenceCard";
import ScrollReveal from "./ScrollReveal";
import { LANDING_IMAGES } from "@/lib/landing-images";

const values = [
  "Research-first: look at the evidence before the asking price",
  "Numbers-conscious: yield, cash flow and growth are kept separate",
  "Honest about risk: no guaranteed returns, growth or outcomes",
  "Founder-led: SupraYield is led by Supra Mitra",
];

const firstCall = [
  { title: "Your goals", text: "What you want to buy, your budget range and your timing." },
  { title: "The fit", text: "Whether SupraYield's approach suits you, and what help you actually need." },
  { title: "Next steps", text: "A clear idea of what to do next. No obligation to proceed." },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="on-dark section relative isolate scroll-mt-16 bg-ink pb-52 text-paper sm:pb-60 lg:pb-60">
      {/* Anchored to the foot of this tall section so the skyline is not zoomed away; it fades up into ink. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[max(360px,44vw)]">
        <Image src={LANDING_IMAGES.about.src} alt={LANDING_IMAGES.about.alt} fill sizes="(min-width: 1024px) 110vw, 1000px" className="object-cover object-[76%_100%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink/10" />
      </div>
      <div className="container-site grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
        <ScrollReveal>
          <p className="eyebrow mb-5 !text-gold-light">About SupraYield</p>
          <h2 id="about-heading" className="font-display text-[2.8rem] leading-[1.05] sm:text-6xl">
            Don&apos;t just buy property. Buy with <em className="text-gold-light">an edge</em>.
          </h2>
          <p className="mt-7 font-display text-[1.5rem] leading-snug text-paper/90">
            I&apos;m Supra Mitra, and I lead SupraYield. It is built on a simple idea: many buyers judge a property as it is, not as it
            could be.
          </p>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-paper/75">
            SupraYield is a buyer&apos;s agency providing support Australia-wide: searching and shortlisting, coordinating due
            diligence, and assisting with negotiation and auction bidding. The aim is to help buyers understand the numbers
            and make a more informed decision. SupraYield is not a listing platform and it is not a developer. Property outcomes are never
            guaranteed, and the final decision is always yours.
          </p>
          <ul className="mt-9 divide-y divide-white/10 border-y border-white/10">
            {values.map((v) => (
              <li key={v} className="flex items-start gap-4 py-3.5 text-[0.92rem] leading-relaxed text-paper/85">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-gold" />
                {v}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="rounded-3xl border border-gold/30 bg-charcoal p-8 sm:p-10">
            <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-light">What to expect on a first call</h3>
            <ol className="mt-8 space-y-8">
              {firstCall.map((f, i) => (
                <li key={f.title} className="grid grid-cols-[52px_1fr] gap-3">
                  <span aria-hidden="true" className="font-display text-4xl italic leading-none text-gold-light">{i + 1}</span>
                  <div>
                    <p className="font-display text-2xl leading-tight">{f.title}</p>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-paper/75">{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </div>
      <div className="container-site">
        <LicenceCard />
      </div>
    </section>
  );
}
