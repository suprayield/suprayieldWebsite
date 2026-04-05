import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    num: "01",
    title: "Deep Market Scanning",
    text: "We systematically screen hundreds of listings weekly using zoning data, lot dimensions, council overlays, and slope analysis — identifying properties whose listed price doesn't reflect their development ceiling.",
  },
  {
    num: "02",
    title: "Potential Assessment",
    text: "Each shortlisted property is assessed for dual occupancy viability, subdivision potential, STCA development capacity, and any covenants or encumbrances that could restrict upside.",
  },
  {
    num: "03",
    title: "Financial Modelling",
    text: "We run full feasibility models across multiple development scenarios — build cost, holding costs, end values — so you see the risk-adjusted return before you commit.",
  },
  {
    num: "04",
    title: "Acquisition & Negotiation",
    text: "We negotiate as your buyer's agent, leveraging market intelligence to secure the best price and conditions — often before the property reaches the open market.",
  },
  {
    num: "05",
    title: "Handover & Connection",
    text: "Post-settlement, we connect you with our trusted network of town planners, architects, and project managers to help you action the strategy without delay.",
  },
  {
    num: "06",
    title: "Uplift Growth & Cash Flow",
    text: "Work closely with your project manager to unlock hidden value that results in uplift in growth and cash flow ",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="bg-cream px-8 lg:px-16 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
    >
      {/* Left sticky */}
      <div className="lg:sticky lg:top-24">
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Our Methodology
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-ink leading-[1.1] mb-6">
            We find what others <em className="italic text-gold">overlook</em>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-base leading-relaxed text-muted max-w-md mb-10">
            Most buyers and their agents look at a property as it is. We look
            at what it can become — analysing zoning, lot dimensions, overlays,
            and comparable approvals to find hidden potential priced out of the
            market.
          </p>
          <Link
            href="#contact"
            className="inline-block bg-ink text-paper font-mono text-[0.72rem] tracking-[0.18em] uppercase px-10 py-4 no-underline hover:bg-gold hover:text-ink transition-colors duration-200"
          >
            See Some Projects
          </Link>
        </ScrollReveal>
      </div>

      {/* Steps */}
      <div>
        {steps.map((step, i) => (
          <ScrollReveal key={step.num} delay={i * 80}>
            <div className="step-item grid grid-cols-[60px_1fr] gap-6 py-8 border-t border-border hover:pl-2 transition-all duration-300 last:border-b last:border-border group">
              <span className="font-cormorant text-5xl font-light text-border group-hover:text-gold transition-colors duration-300 leading-none">
                {step.num}
              </span>
              <div>
                <p className="font-archivo font-bold text-[0.82rem] uppercase tracking-[0.08em] text-ink mb-2">
                  {step.title}
                </p>
                <p className="text-[0.9rem] text-muted leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
