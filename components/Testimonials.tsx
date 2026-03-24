import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "Supra Yield found a property our own searches had missed entirely. The dual occ analysis was laid out so clearly — we said yes in 48 hours. Best decision we've made in property.",
    name: "Michael R.",
    role: "Portfolio Investor, Melbourne",
    initials: "MR",
  },
  {
    quote:
      "I've used three buyer's agents. None of them came close to the level of due diligence Supra Yield provides. The feasibility model alone was worth the engagement fee.",
    name: "Sarah L.",
    role: "SMSF Trustee, Brisbane",
    initials: "SL",
  },
  {
    quote:
      "We bought a corner block that looked ordinary on paper. Supra Yield identified subdivision potential we hadn't seen. Twelve months later we have two titles worth more than we paid for the original.",
    name: "James T.",
    role: "Developer, Sydney",
    initials: "JT",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-paper px-8 lg:px-16 py-32">
      <div className="max-w-2xl mb-16">
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            Client Voices
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl text-ink leading-[1.1]">
            What our clients say
          </h2>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <ScrollReveal key={t.name} delay={i * 100}>
            <div className="border border-border p-10 hover:border-gold transition-colors duration-300 h-full flex flex-col">
              <div className="font-cormorant text-6xl text-gold/30 leading-none mb-6 mt-4 block">
                &ldquo;
              </div>
              <p className="font-cormorant italic text-[1.08rem] leading-relaxed text-ink mb-8 flex-1">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage to-gold flex items-center justify-center text-white font-mono text-[0.72rem] flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-archivo font-semibold text-[0.82rem] uppercase tracking-[0.05em] text-ink">
                    {t.name}
                  </p>
                  <p className="text-[0.75rem] text-muted mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
