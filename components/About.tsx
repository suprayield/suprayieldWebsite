import ScrollReveal from "./ScrollReveal";

const metrics = [
  { num: "12+", label: "Years Combined Experience" },
  { num: "500+", label: "Properties Assessed" },
  { num: "3", label: "States Active" },
  { num: "100%", label: "Buy-Side Only" },
];

const values = [
  "Independent — we never take referral fees from vendors or agents",
  "Research-first — every recommendation is backed by full due diligence",
  "Selective — we only present opportunities we'd buy ourselves",
  "Transparent — our fee structure is simple and fixed, not commission-based",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-sage text-white px-8 lg:px-16 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
    >
      {/* Left */}
      <div>
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-light mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold-light/50">
            Our Philosophy
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-white leading-[1.1] mb-6">
            We don&apos;t buy property.
            <br />
            We <em className="italic text-gold-light">unlock</em> it.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-[0.95rem] text-white/70 leading-relaxed mb-5">
            Supra Yield was founded on a single insight: the Australian property
            market routinely misprices assets because sellers — and most buyers
            — evaluate property as it is, not as it could be. We exist to close
            that gap.
          </p>
          <p className="text-[0.95rem] text-white/70 leading-relaxed mb-8">
            Our team combines buyer&apos;s advocacy, town planning knowledge, and
            financial modelling to identify and secure properties with intrinsic
            upside that the vendor has yet to realise. We are not a listing
            platform. We are not a developer. We are a specialist
            search-and-acquisition firm that works exclusively for buyers.
          </p>
          <p className="text-[0.95rem] text-white/70 leading-relaxed mb-8">
            We acquire properties with hidden upside & unlock value so that we don't just rely on equity or the market to do the heavy lifting - We manufacture growth and cash flow even when the market is growing so we get astronomical equity and cash flow.
          </p>
          <ul className="space-y-4">
            {values.map((v) => (
              <li
                key={v}
                className="flex gap-4 items-start text-[0.88rem] text-white/80 leading-relaxed before:content-['◆'] before:text-gold-light before:text-[0.5rem] before:mt-1.5 before:flex-shrink-0"
              >
                {v}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      {/* Right metrics grid */}
      <ScrollReveal delay={150}>
        <div className="grid grid-cols-2 gap-px bg-white/15">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white/[0.04] p-10">
              <p className="font-cormorant font-light text-5xl text-gold-light">
                {m.num}
              </p>
              <p className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-white/50 mt-2">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
