import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { FEES_LINE, OBLIGATION_LINE, SERVICES } from "@/lib/business";
import { LANDING_IMAGES } from "@/lib/landing-images";

const steps = [
  {
    title: "Understand your objectives",
    text: "We start with your goals, budget, timing and how hands-on you want to be, so the search is shaped around you and not around a set suburb.",
  },
  {
    title: "Search and shortlist",
    text: "We search for properties, research them using information such as zoning, lot dimensions, council overlays and comparable sales, and shortlist those that suit your brief.",
  },
  {
    title: "Assess properties and potential",
    text: "Where relevant, we assess renovation, subdivision and dual-occupancy potential and model purchase costs, holding costs, likely rent and improvement scenarios, including downside cases, so the assumptions are clear before you commit.",
  },
  {
    title: "Support the purchase",
    text: "We coordinate property due diligence and assist with negotiation or auction bidding. The final decision always stays with you.",
  },
];

const after = [
  {
    title: "Handover and connection",
    text: "After settlement, we can introduce you to relevant professionals, including town planners and architects.",
  },
  {
    title: "Value and cash flow",
    text: "Work with your chosen professionals on improvements that may lift value and rent. Outcomes depend on approvals, costs and the market, and are never guaranteed.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="section scroll-mt-16">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="How it works" id="how-heading" title={<>We find what others <em className="text-gold-deep">overlook</em></>}>
            Most buyers look at a property as it is. We also look at what it could become, checking zoning, lot
            dimensions, overlays and comparable approvals.
          </SectionHeading>
          <Link href="#buyer-brief" className="btn-secondary self-start lg:self-auto">Build your buyer brief</Link>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <ScrollReveal delay={i * 80} className="h-full">
                <div className="card h-full overflow-hidden transition-shadow duration-300 hover:shadow-card">
                  <div className="relative aspect-[3/2] bg-cream">
                    <Image src={LANDING_IMAGES.steps[i].src} alt={LANDING_IMAGES.steps[i].alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-7">
                    <p aria-hidden="true" className="font-display text-5xl italic leading-none text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-6 font-display text-[1.7rem] leading-[1.15] text-ink">{step.title}</h3>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-2xl border border-border bg-ivory p-7">
          <p className="eyebrow mb-5">What we help with</p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-[0.9rem] text-ink sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.82rem] text-muted">{FEES_LINE} {OBLIGATION_LINE}</p>
        </div>

        <ScrollReveal className="mt-4">
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border bg-cream p-7 lg:grid-cols-[180px_1fr_1fr] lg:gap-10">
            <p className="eyebrow self-start">After you buy</p>
            {after.map((a) => (
              <div key={a.title}>
                <h3 className="text-[0.95rem] font-bold text-ink">{a.title}</h3>
                <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
