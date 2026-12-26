import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

/**
 * Illustrative buyer scenarios. These are NOT customer reviews or results, and they say so on every card.
 * Real testimonials and case studies appear only with the client's written permission and substantiation.
 */
const stories = [
  {
    tag: "High cash flow",
    title: "How do I buy a high cash-flow investment property in Australia?",
    quote: "I wanted rental income that made sense after the real expenses, not just an attractive headline yield.",
    approach: "Rental evidence, acquisition and holding costs, vacancy, loan assumptions, and feasible income-improvement scenarios.",
    href: "#high-cash-flow",
  },
  {
    tag: "Renovation and value-add",
    title: "Can a buyer's agent help me find a property with renovation potential?",
    quote: "Rather than pay a premium for a finished home, I wanted to understand what I could improve and how the numbers might work.",
    approach: "Floor plan, total project cost, approvals, tenant demand and downside scenarios.",
    href: "#value-add",
  },
  {
    tag: "Interstate acquisition",
    title: "How can I buy an investment property interstate without travelling?",
    quote: "I was short on time and didn't want my search limited to where I lived. I needed someone to help me compare opportunities and coordinate the process.",
    approach: "A national brief, comparable evidence, inspections and local specialists.",
    href: "#interstate",
  },
];

export default function BuyerStories() {
  return (
    <section id="stories" aria-labelledby="stories-heading" className="section scroll-mt-16 border-t border-border">
      <div className="container-site">
        <SectionHeading eyebrow="Buyer scenarios" id="stories-heading" title={<>Different goals. <em className="text-gold-deep">Better-informed decisions.</em></>}>
          These are sample buyer situations that show the questions people ask. They are{" "}
          <strong className="font-semibold text-ink">illustrative scenarios, not customer reviews or past results</strong>.
          Genuine client feedback will be added only with the client&apos;s written permission.
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {stories.map((s, i) => (
            <ScrollReveal key={s.tag} delay={i * 90}>
              <article className="card flex h-full flex-col p-7 sm:p-8">
                <p className="self-start rounded-full bg-cream px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-ink/80">
                  Illustrative scenario · not a customer review
                </p>
                <p className="mt-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-ink">{s.tag}</p>
                <h3 className="mt-3 font-display text-[1.75rem] leading-[1.15] text-ink">{s.title}</h3>
                <p className="mt-5 flex-1 border-l border-gold pl-4 font-display text-[1.25rem] italic leading-snug text-ink/80">&ldquo;{s.quote}&rdquo;</p>
                <p className="mt-6 text-[0.88rem] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">SupraYield approach: </span>
                  {s.approach}
                </p>
                <Link href={s.href} className="mt-5 self-start text-[0.8rem] font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
                  Read the related FAQ →
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
