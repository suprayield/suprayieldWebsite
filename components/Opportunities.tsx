import ScrollReveal from "./ScrollReveal";

const opportunities = [
  {
    icon: "⌂",
    name: "Add-Value Plays",
    desc: "Properties priced on their current condition where cosmetic or structural renovation will unlock significant equity ahead of a dual occ or subdivision strategy.",
    tag: "Layered yield strategy",
  },
  {
    icon: "⊞",
    name: "Dual Occupancy",
    desc: "Properties zoned and sized to accommodate a second dwelling — granny flat, secondary residence, or knockdown rebuild as a dual. The seller is selling a home; we see an income-producing asset.",
    tag: "Add $150K–$400K in value",
  },
  {
    icon: "⊡",
    name: "Subdivision",
    desc: "Corner blocks, battleaxe opportunities, and oversized lots in medium-density zones where council will approve a lot split. Buy one block — end up with two saleable assets.",
    tag: "Create land from a single title",
  },
  {
    icon: "⬡",
    name: "Development STCA",
    desc: "Sites with townhouse, villa, or small apartment potential that are selling under residential pricing. Zoning, access, and lot configuration all align — the seller simply hasn't pursued it.",
    tag: "3–8 lot development potential",
  },
  {
    icon: "◎",
    name: "Rezoning Upside",
    desc: "Sites on the cusp of zone changes or near infrastructure corridors where future density uplift is on the horizon but not yet priced in by the current owner or market.",
    tag: "Forward-looking land banking",
  },
  {
    icon: "⟁",
    name: "Off-Market Deals",
    desc: "Properties sourced directly from our agent network before public listing — giving our clients first access to opportunities where competition is low and pricing is more negotiable.",
    tag: "Pre-market advantage",
  },
];

export default function Opportunities() {
  return (
    <section id="opportunities" className="bg-paper px-8 lg:px-16 py-32">
      <div className="max-w-2xl mb-20">
        <ScrollReveal>
          <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold mb-6 flex items-center gap-3 after:content-[''] after:block after:w-14 after:h-px after:bg-gold/50">
            What We Source
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="font-cormorant font-light text-4xl lg:text-5xl xl:text-6xl text-ink leading-[1.1]">
            Here are some <em className="italic text-gold">Hidden Potential</em> ideas
          </h2>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {opportunities.map((opp, i) => (
          <ScrollReveal key={opp.name} delay={i * 60}>
            <div className="opp-card-border bg-paper p-10 relative overflow-hidden hover:bg-cream transition-colors duration-300 h-full">
              <span className="text-3xl mb-6 block">{opp.icon}</span>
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
