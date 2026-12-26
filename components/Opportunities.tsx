import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const opportunities = [
  { name: "Add-Value Plays", tag: "Numbers first", desc: "Properties priced on their current condition, where cosmetic or structural renovation may unlock value ahead of a dual occupancy or subdivision strategy." },
  { name: "Dual Occupancy", tag: "Subject to approvals", desc: "Properties that may be able to accommodate a second dwelling, such as a granny flat, secondary residence or knockdown rebuild as a dual. A second income stream is hypothetical until planning and building checks are done." },
  { name: "Subdivision", tag: "Subject to approvals", desc: "Corner blocks, battleaxe lots and larger lots in zones where council may approve a lot split. Every split depends on planning rules, approvals and costs." },
  { name: "Development STCA", tag: "Subject to town planning", desc: "Sites that may suit townhouse, villa or small apartment development where zoning, access and lot configuration appear to align. Subject to town planning approval and feasibility." },
  { name: "Rezoning Upside", tag: "Higher risk, uncertain", desc: "Sites near possible zone changes or infrastructure corridors. Future planning decisions are uncertain and this is a higher-risk idea that needs careful, independent advice." },
  { name: "Off-Market Opportunities", tag: "Assess on merit", desc: "Some properties are sold without being publicly marketed. Off-market is not the same as below-market, so each one still needs to be assessed on its merits." },
];

export default function Opportunities() {
  return (
    <section id="opportunities" aria-labelledby="opportunities-heading" className="section scroll-mt-16 border-t border-border bg-ivory">
      <div className="container-site grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <SectionHeading eyebrow="Opportunities" id="opportunities-heading" title={<>Potential worth <em className="text-gold-deep">investigating</em></>}>
            These are strategies we research and assess with clients, not live listings. Potential is not a promise: every idea depends on
            planning, building rules, costs and the market.
          </SectionHeading>
        </div>

        <ul className="border-t border-border">
          {opportunities.map((o) => (
            <li key={o.name} className="border-b border-border">
              <ScrollReveal>
                <div className="group grid grid-cols-1 gap-3 py-8 sm:grid-cols-[1fr_1.4fr] sm:gap-10">
                  <div>
                    <h3 className="font-display text-[2rem] leading-tight text-ink transition-colors group-hover:text-gold-deep">{o.name}</h3>
                    <p className="mt-3 inline-block rounded-full border border-gold/50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-gold-ink">{o.tag}</p>
                  </div>
                  <p className="text-[0.95rem] leading-relaxed text-muted">{o.desc}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
