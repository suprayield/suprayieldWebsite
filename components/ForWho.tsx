import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const personas = [
  { title: "Small-scale developers", desc: "Developers looking for sites that may suit development, subject to planning approval and feasibility." },
  { title: "Yield-focused investors", desc: "Investors building a rental portfolio who want to understand cash flow, yield and improvement potential before they buy." },
  { title: "SMSF trustees", desc: "Trustees considering property. SMSF, tax and finance questions need a qualified specialist, and SupraYield does not provide that advice." },
  { title: "First-time strategists", desc: "Owner-occupiers who want to buy smart: a home to live in now, with potential to improve later." },
];

export default function ForWho() {
  return (
    <section id="who" aria-labelledby="who-heading" className="section border-t border-border bg-cream">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionHeading eyebrow="Who we work with" id="who-heading" title={<>Built for buyers who want <em className="text-gold-deep">the numbers</em></>}>
          SupraYield is a buyer&apos;s agency supporting clients in every Australian state and territory. It suits buyers who are ready to
          do the numbers and move decisively when the right opportunity appears.
        </SectionHeading>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {personas.map((p, i) => (
            <li key={p.title}>
              <ScrollReveal delay={i * 70} className="h-full">
                <div className="card h-full p-7">
                  <span aria-hidden="true" className="block h-px w-8 bg-gold" />
                  <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-ink">{p.title}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{p.desc}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
