import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { LANDING_IMAGES } from "@/lib/landing-images";

/**
 * Hypothetical buyer scenarios. They describe no real client, experience or result, and say so on every card.
 * Real testimonials and case studies appear only with the client's written permission and substantiation.
 */
const stories = [
  {
    tag: "High cash flow",
    image: LANDING_IMAGES.scenarioCards.cashFlow,
    focus: "object-[50%_70%]",
    title: "How do I buy a high cash-flow investment property in Australia?",
    situation: "Suppose a buyer wants rental income that still makes sense after real expenses, not only an attractive headline yield.",
    approach: "Rental evidence, acquisition and holding costs, vacancy, loan assumptions, and feasible income-improvement scenarios.",
    href: "#high-cash-flow",
  },
  {
    tag: "Renovation and value-add",
    image: LANDING_IMAGES.scenarioCards.renovation,
    focus: "object-[50%_75%]",
    title: "Can a buyer's agent help me find a property with renovation potential?",
    situation: "Suppose a buyer would rather not pay a premium for a finished home, and wants to know what could be improved and how the numbers might work.",
    approach: "Floor plan, total project cost, approvals, tenant demand and downside scenarios.",
    href: "#value-add",
  },
  {
    tag: "Interstate acquisition",
    image: LANDING_IMAGES.scenarioCards.interstate,
    focus: "object-[50%_85%]",
    title: "How can I buy an investment property interstate without travelling?",
    situation: "Suppose a buyer is short on time, does not want to search only near home, and needs a way to compare properties from a distance.",
    approach: "A national brief, comparable evidence, inspections and local specialists.",
    href: "#interstate",
  },
];

export default function BuyerStories() {
  return (
    <section id="stories" aria-labelledby="stories-heading" className="section scroll-mt-16 border-t border-border">
      <div className="container-site">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
        <SectionHeading eyebrow="Buyer scenarios" id="stories-heading" title={<>Different goals. <em className="text-gold-deep">Better-informed decisions.</em></>}>
          Examples of the questions a buyer might face. Each one is{" "}
          <strong className="font-semibold text-ink">hypothetical: not a real client, review or result</strong>.
        </SectionHeading>
          <ScrollReveal className="w-full lg:w-[38%] lg:shrink-0">
            <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-cream md:aspect-[13/5] lg:aspect-[2/1]">
              <Image src={LANDING_IMAGES.scenarios.src} alt={LANDING_IMAGES.scenarios.alt} fill sizes="(min-width: 1024px) 600px, 130vw" className="object-cover object-[78%_50%]" />
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {stories.map((s, i) => (
            <ScrollReveal key={s.tag} delay={i * 90}>
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] bg-cream">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={`object-cover ${s.focus}`} />
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="self-start rounded-full bg-cream px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-ink/80">
                  Hypothetical scenario · not a real client
                </p>
                <p className="mt-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-ink">{s.tag}</p>
                <h3 className="mt-3 font-display text-[1.75rem] leading-[1.15] text-ink">{s.title}</h3>
                <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink/80">{s.situation}</p>
                <p className="mt-6 text-[0.88rem] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">What to examine: </span>
                  {s.approach}
                </p>
                <Link href={s.href} className="mt-5 self-start text-[0.8rem] font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
                  Read the related FAQ →
                </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
