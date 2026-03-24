import Link from "next/link";

const metrics = [
  { val: "$530K", label: "Total Value Created" },
  { val: "28mo", label: "From Purchase to Yield" },
  { val: "$68K", label: "Gross Annual Rent" },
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
          Reservoir,
          <br />
          Melbourne
        </h2>
        <p className="font-mono text-[0.78rem] tracking-[0.05em] opacity-50 mb-10">
          Dual Occupancy · 2024
        </p>

        {/* Before / After */}
        <div className="grid grid-cols-2 gap-px bg-white/10 relative mb-8">
          <div className="bg-black/30 p-6">
            <p className="font-mono text-[0.58rem] tracking-[0.2em] uppercase opacity-50 mb-4">
              Purchase Price
            </p>
            <p className="font-cormorant text-4xl text-gold-light">$820K</p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Single dwelling — 685m² lot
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
            <p className="font-cormorant text-4xl text-gold-light">$1.35M</p>
            <p className="text-[0.78rem] opacity-50 mt-1">
              Dual occ constructed &amp; rented
            </p>
          </div>
        </div>

        <p className="text-[0.82rem] opacity-50 leading-relaxed italic">
          &ldquo;Zoning permitted dual occ as of right. The seller had lived
          there 22 years and never investigated. We spotted it in the listing
          data.&rdquo;
        </p>
      </div>

      {/* Content right */}
      <div className="px-8 lg:px-16 py-24 flex flex-col justify-center">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 p-6 bg-white/[0.04] border border-white/[0.08] mb-10">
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
          The property was listed as a three-bedroom home in need of updating.
          At $820,000 it appeared unremarkable. Our analysis identified a 685m²
          lot in a General Residential Zone with no overlays restricting a
          second dwelling. Council&apos;s as-of-right provisions meant no
          planning permit was required.
        </p>
        <p className="text-[0.92rem] opacity-65 leading-relaxed mb-10">
          Our client purchased within 12 days of our recommendation.
          Construction of a three-bedroom second dwelling at the rear was
          completed within 14 months. Both dwellings now return a combined
          $68,000 per annum in rent, on a total investment of $1.18M — a yield
          of 5.8% on cost with $170,000 in unrealised capital gain.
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
