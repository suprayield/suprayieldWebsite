import ScrollReveal from "./ScrollReveal";

const personas = [
  {
    emoji: "🏗",
    title: "Small-scale developers",
    desc: "Developers looking for sites that may suit development, subject to planning approval and feasibility.",
  },
  {
    emoji: "📈",
    title: "Yield-focused investors",
    desc: "Investors building a rental portfolio who want to understand cash flow, yield and improvement potential before they buy.",
  },
  {
    emoji: "🏦",
    title: "SMSF trustees",
    desc: "Trustees considering property. SMSF, tax and finance questions need a qualified specialist, and SupraYield does not provide that advice.",
  },
  {
    emoji: "🔑",
    title: "First-time strategists",
    desc: "Owner-occupiers who want to buy smart: a home to live in now, with potential to improve later.",
  },
];

export default function ForWho() {
  return (
    <section
      id="who"
      className="bg-cream px-8 lg:px-16 py-32 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start"
    >
      <div>
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-ink mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Who We Work With
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl text-ink leading-[1.1] mb-6">
            Built for buyers who want <em className="italic text-gold-deep">the numbers</em>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-base leading-relaxed text-muted">
            SupraYield provides property buying and investment support across
            Australia. It suits buyers who are ready to do the numbers and move
            decisively when the right opportunity appears.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
        {personas.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 80}>
            <div className="bg-cream p-10 hover:bg-paper transition-colors duration-300 h-full">
              <span className="text-3xl mb-4 block" aria-hidden="true">{p.emoji}</span>
              <p className="font-archivo font-bold text-[0.82rem] uppercase tracking-[0.1em] text-ink mb-3">
                {p.title}
              </p>
              <p className="text-[0.85rem] text-muted leading-relaxed">{p.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
