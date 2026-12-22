import ScrollReveal from "./ScrollReveal";

const opportunities = [
  {
    icon: "⌂",
    name: "Add-Value Plays",
    desc: "Properties priced on their current condition, where cosmetic or structural renovation may unlock value ahead of a dual occupancy or subdivision strategy.",
    tag: "Numbers first",
  },
  {
    icon: "⊞",
    name: "Dual Occupancy",
    desc: "Properties that may be able to accommodate a second dwelling, such as a granny flat, secondary residence or knockdown rebuild as a dual. A second income stream is hypothetical until planning and building checks are done.",
    tag: "Subject to approvals",
  },
  {
    icon: "⊡",
    name: "Subdivision",
    desc: "Corner blocks, battleaxe lots and larger lots in zones where council may approve a lot split. Every split depends on planning rules, approvals and costs.",
    tag: "Subject to approvals",
  },
  {
    icon: "⬡",
    name: "Development STCA",
    desc: "Sites that may suit townhouse, villa or small apartment development where zoning, access and lot configuration appear to align. Subject to town planning approval and feasibility.",
    tag: "Subject to town planning",
  },
  {
    icon: "◎",
    name: "Rezoning Upside",
    desc: "Sites near possible zone changes or infrastructure corridors. Future planning decisions are uncertain and this is a higher-risk idea that needs careful, independent advice.",
    tag: "Higher risk, uncertain",
  },
  {
    icon: "⟁",
    name: "Off-Market Opportunities",
    desc: "Some properties are sold without being publicly marketed. Off-market is not the same as below-market, so each one still needs to be assessed on its merits.",
    tag: "Assess on merit",
  },
];

export default function Opportunities() {
  return (
    <section id="opportunities" className="bg-paper px-8 lg:px-16 py-32">
      <div className="max-w-2xl mb-20">
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-ink mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            What We Source
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-ink leading-[1.1]">
            Here are some <em className="italic text-gold-deep">Hidden Potential</em> ideas
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={180}>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Potential is not a promise. Every idea below depends on planning, building rules, costs and the market.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {opportunities.map((opp, i) => (
          <ScrollReveal key={opp.name} delay={i * 60}>
            <div className="opp-card-border bg-paper p-10 relative overflow-hidden hover:bg-cream transition-colors duration-300 h-full">
              <span className="text-3xl mb-6 block" aria-hidden="true">{opp.icon}</span>
              <h3 className="font-cormorant text-2xl font-normal text-ink mb-4">
                {opp.name}
              </h3>
              <p className="text-[0.88rem] text-muted leading-relaxed mb-6">
                {opp.desc}
              </p>
              <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-sage bg-sage/10 px-3 py-1.5 inline-block">
                {opp.tag}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
