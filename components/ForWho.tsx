import ScrollReveal from "./ScrollReveal";

const personas = [
  {
    emoji: "🏗",
    title: "Active Developers",
    desc: "Small-to-mid scale developers seeking their next feasible site — priced as residential, primed for development.",
  },
  {
    emoji: "📈",
    title: "Yield-Focused Investors",
    desc: "Investors building a rental portfolio who want assets that can generate two income streams from a single acquisition.",
  },
  {
    emoji: "🏦",
    title: "SMSF Purchasers",
    desc: "SMSF trustees seeking high-yield property with strong capital growth runway — without speculative risk.",
  },
  {
    emoji: "🔑",
    title: "First-Time Strategists",
    desc: "Owner-occupiers who want to buy smart — a home they can live in now and develop or subdivide to fund their next move.",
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
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Who We Work With
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl text-ink leading-[1.1] mb-6">
            Built for <em className="italic text-gold">serious</em> property
            investors
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-base leading-relaxed text-muted">
            Supra Yield is a specialist buyer&apos;s agency. We work with a
            select group of clients who are ready to move decisively when the
            right opportunity is found.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
        {personas.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 80}>
            <div className="bg-cream p-10 hover:bg-paper transition-colors duration-300 h-full">
              <span className="text-3xl mb-4 block">{p.emoji}</span>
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
