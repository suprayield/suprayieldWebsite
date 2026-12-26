import { LICENCE } from "@/lib/business";

const ROWS: [string, string][] = [
  ["Licence holder", LICENCE.holder],
  ["Licence type", LICENCE.type],
  ["Licence number", LICENCE.number],
  ["Entity type", LICENCE.entity],
  ["Jurisdiction", LICENCE.jurisdiction],
  ["Expiry date", LICENCE.expires],
];

/** Text-only credential card. The licence document itself is never published. */
export default function LicenceCard() {
  return (
    <div id="licensing" aria-labelledby="licensing-heading" role="region" className="mt-14 scroll-mt-24 rounded-3xl border border-gold/50 bg-paper p-7 text-ink sm:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h3 id="licensing-heading" className="font-display text-[2.1rem] leading-tight">Licensing &amp; Credentials</h3>
          <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
            An individual Western Australian licence held by {LICENCE.holder}. It is not a SupraYield company licence.
          </p>
          <a href={LICENCE.register} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[40px] items-center text-[0.82rem] font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
            WA Consumer Protection licensing and registration →
          </a>
        </div>
        <dl className="grid grid-cols-1 gap-x-8 border-t border-border sm:grid-cols-2">
          {ROWS.map(([label, value]) => (
            <div key={label} className="border-b border-border py-4">
              <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold-ink">{label}</dt>
              <dd className="mt-1.5 font-display text-[1.4rem] leading-tight [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
