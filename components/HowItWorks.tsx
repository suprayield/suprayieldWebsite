import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    num: "01",
    title: "Understand your brief",
    text: "We start with your goals, budget, timing and how hands-on you want to be, so the search is shaped around you and not around a set suburb.",
  },
  {
    num: "02",
    title: "Screen for potential",
    text: "Properties are screened using available information such as zoning, lot dimensions, council overlays and comparable sales, looking for places where the asking price may not reflect the potential.",
  },
  {
    num: "03",
    title: "Test the numbers",
    text: "Where relevant, we model purchase costs, holding costs, likely rent and improvement scenarios, including downside cases, so the assumptions are clear before you commit.",
  },
  {
    num: "04",
    title: "Acquisition & negotiation",
    text: "Support with due diligence coordination and negotiation, with clear reasoning behind each recommendation. The final decision always stays with you.",
  },
  {
    num: "05",
    title: "Handover & connection",
    text: "After settlement, we can introduce relevant professionals such as town planners, architects and project managers, where that suits your plans.",
  },
  {
    num: "06",
    title: "Value and cash flow",
    text: "Work with your chosen professionals on improvements that may lift value and rent. Outcomes depend on approvals, costs and the market, and are never guaranteed.",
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
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-ink mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Our Methodology
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-ink leading-[1.1] mb-6">
            We find what others <em className="italic text-gold-deep">overlook</em>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-base leading-relaxed text-muted max-w-md mb-10">
            Most buyers look at a property as it is. I also look at what it
            could become: checking zoning, lot dimensions, overlays and comparable
            approvals to find potential that the asking price may not reflect.
          </p>
          <Link
            href="#buyer-brief"
            className="inline-block bg-ink text-paper font-mono text-[0.72rem] tracking-[0.18em] uppercase px-10 py-4 no-underline hover:bg-gold hover:text-ink transition-colors duration-200"
          >
            Build your buyer brief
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
