import Link from "next/link";

const metrics = [
  { val: "$150K", label: "Equity Created" },
  { val: "12wk", label: "From Purchase to Yield" },
  { val: "$1000PW", label: "Rental Increased by" },
  { val: "$68K", label: "Gross Annual Rent Forecast" },
];

export default function CaseStudy() {
  return (
    <section
      id="case-study"
      className="bg-ink text-paper grid grid-cols-1 lg:grid-cols-2"
    >
      {/* Visual left */}
      <div className="bg-gradient-to-br from-[#2a3d2e] to-[#1a2a1e] px-8 lg:px-16 py-24 flex flex-col justify-center relative">
        <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-gold-light mb-8">
          Results / Case Study
        </p>
        <h2 className="font-cormorant font-light text-4xl lg:text-5xl text-paper leading-tight mb-2">
          Armadale,
          <br />
          WA
        </h2>
        <p className="font-mono text-[0.78rem] tracking-[0.05em] opacity-50 mb-10">
          Dual Occupancy · 2026
        </p>

        {/* Before / After */}
        <div className="grid grid-cols-2 gap-px bg-white/10 relative mb-8">
          <div className="bg-black/30 p-6">
            <p className="font-mono text-[0.58rem] tracking-[0.2em] uppercase opacity-50 mb-4">
              Purchase Price
            </p>
            <p className="font-cormorant text-4xl text-gold-light">$580K</p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Single dwelling — 730m² lot
            </p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Corner Block
            </p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Ugly House
            </p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Rental appraisal : $300 PW
            </p>
          </div>
          {/* Arrow */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-gold text-ink flex items-center justify-center text-base z-10 font-bold">
            →
          </div>
          <div className="bg-black/30 p-6">
            <p className="font-mono text-[0.58rem] tracking-[0.2em] uppercase opacity-50 mb-4">
              End Value
            </p>
            <p className="font-cormorant text-4xl text-gold-light">$990K</p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Triple Occ & Rented already
            </p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              New Rental: $1300 PW
            </p>
          </div>
        </div>

        <p className="text-[0.82rem] opacity-50 leading-relaxed italic">
          &ldquo;Zoning permitted Subdivision too. Seller didn't spot the opportunity to create more value. We did.&rdquo;
        </p>
      </div>

      {/* Content right */}
      <div className="px-8 lg:px-16 py-24 flex flex-col justify-center">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 p-6 bg-white/[0.04] border border-white/[0.08] mb-10">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="font-cormorant text-3xl text-gold-light">{m.val}</p>
              <p className="font-mono text-[0.58rem] tracking-[0.12em] uppercase opacity-45 mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-[0.92rem] opacity-65 leading-relaxed mb-6">
          The property was listed as a distressed 4-bedroom home in need of updating listed at around $620,000. Negotiated and at  $580,000 it appeared unremarkable. Our analysis identified the lot in a General Residential Zone with no overlays restricting a second dwelling. Council's as-of-right provisions meant no planning permit was required. Our relationship with council and on ground staff's information showed massive demand for second dwelling but even before that massive demand for rental. Our database of tenants also were ready to pour into the suburb.
        </p>
        <p className="text-[0.92rem] opacity-65 leading-relaxed mb-6">
          Our client purchased within 2 days of our recommendation. Construction of  three units for triple tenancy was completed within 3 months.They  now return a combined $68,000 per annum in rent, on a total investment of $820K — a yield of 8.2% on cost with $170,000 in unrealised capital gain.
        </p>

        <p className="text-[0.92rem] opacity-65 leading-relaxed mb-10">
          <em className="italic text-gold-light">
            8.2% Rental return on a house with 720 sqm land - Remarkable for borrowing capacity and servicing the loan and the next Borrowing potential
          </em>
        </p>

        <Link
          href="#contact"
          className="inline-block bg-ink text-paper border border-white/20 font-mono text-[0.72rem] tracking-[0.18em] uppercase px-10 py-4 no-underline hover:bg-gold hover:text-ink hover:border-gold transition-colors duration-200 self-start"
        >
          View More Results
        </Link>
      </div>
    </section>
  );
}
