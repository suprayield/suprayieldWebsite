import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

/**
 * Illustrative buyer scenarios. These are NOT customer reviews, and they say so on every card.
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
    <section id="stories" aria-labelledby="stories-heading" className="bg-paper px-6 sm:px-8 lg:px-16 py-28 lg:py-32">
      <div className="max-w-2xl mb-14">
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-ink mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Buyer stories
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 id="stories-heading" className="font-cormorant font-light text-4xl lg:text-5xl text-ink leading-[1.1] mb-6">
            Different goals. <em className="italic text-gold-deep">Better-informed decisions.</em>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <p className="text-base leading-relaxed text-muted">
            These are sample buyer situations that show the questions people ask. They are <strong className="font-semibold text-ink">illustrative scenarios, not customer reviews</strong>.
            Genuine client feedback will be added only with the client&apos;s written permission.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((s, i) => (
          <ScrollReveal key={s.tag} delay={i * 100}>
            <article className="border border-border p-8 sm:p-9 h-full flex flex-col bg-paper">
              <p className="inline-block self-start bg-cream border border-border font-mono text-[0.58rem] tracking-[0.14em] uppercase text-ink px-3 py-1.5 mb-6">
                Illustrative scenario · not a customer review
              </p>
              <p className="font-mono text-[0.65rem] tracking-[0.18em] uppercase text-gold-ink mb-3">{s.tag}</p>
              <h3 className="font-cormorant text-[1.55rem] font-normal leading-snug text-ink mb-5">{s.title}</h3>
              <p className="font-cormorant italic text-[1.08rem] leading-relaxed text-ink/90 mb-6 flex-1">
                &ldquo;{s.quote}&rdquo;
              </p>
              <p className="text-[0.88rem] text-muted leading-relaxed mb-6">
                <span className="font-semibold text-ink">SupraYield approach: </span>
                {s.approach}
              </p>
              <Link
                href={s.href}
                className="self-start font-mono text-[0.66rem] uppercase tracking-[0.15em] text-ink underline underline-offset-4 decoration-gold hover:text-gold-ink"
              >
                Read the related FAQ →
              </Link>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
