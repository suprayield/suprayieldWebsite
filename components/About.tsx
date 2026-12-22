import ScrollReveal from "./ScrollReveal";

const values = [
  "Research-first: recommendations are backed by evidence and due diligence",
  "Numbers-conscious: yield, cash flow and growth are kept separate",
  "Honest about risk: no guaranteed returns, growth or outcomes",
  "Personal: you deal with Supra, one to one",
];

const firstCall = [
  { n: "01", title: "Your goals", text: "What you want to buy, your budget range and your timing." },
  { n: "02", title: "The fit", text: "Whether SupraYield's approach suits you, and what help you actually need." },
  { n: "03", title: "Next steps", text: "A clear idea of what to do next. No obligation to proceed." },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-sage text-white px-6 sm:px-8 lg:px-16 py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
    >
      {/* Left */}
      <div>
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-[#f1e1b8] mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold-light/50">
            About Supra
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-white leading-[1.1] mb-6">
            Don&apos;t just buy property.
            <br />
            Buy with <em className="italic text-gold-light">an edge</em>.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-[0.95rem] text-white/85 leading-relaxed mb-5">
            Hi, I&apos;m Supra Mitra. SupraYield is built on a simple idea: many buyers judge a property as it
            is, not as it could be. I help buyers look past the listing, understand the numbers and make a more
            informed decision anywhere in Australia.
          </p>
          <p className="text-[0.95rem] text-white/85 leading-relaxed mb-8">
            The approach combines buyer-side advocacy, attention to planning and building rules, and financial
            modelling. SupraYield is not a listing platform and it is not a developer. Property outcomes are
            never guaranteed, and the final decision is always yours.
          </p>
          <ul className="space-y-4">
            {values.map((v) => (
              <li
                key={v}
                className="flex gap-4 items-start text-[0.88rem] text-white/90 leading-relaxed before:content-['◆'] before:text-gold-light before:text-[0.5rem] before:mt-1.5 before:flex-shrink-0"
              >
                {v}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      {/* Right: what to expect on a first call */}
      <ScrollReveal delay={150}>
        <div className="border border-white/20 bg-white/[0.04] p-8 sm:p-10">
          <p className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#f1e1b8] mb-8">What to expect on a first call</p>
          <ol className="space-y-7 list-none">
            {firstCall.map((f) => (
              <li key={f.n} className="grid grid-cols-[48px_1fr] gap-4">
                <span className="font-cormorant text-4xl font-light text-gold-light leading-none" aria-hidden="true">{f.n}</span>
                <div>
                  <p className="font-archivo font-bold text-[0.82rem] uppercase tracking-[0.1em] text-white mb-1">{f.title}</p>
                  <p className="text-[0.9rem] text-white/80 leading-relaxed">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </ScrollReveal>
    </section>
  );
}
