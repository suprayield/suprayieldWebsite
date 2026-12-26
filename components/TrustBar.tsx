const points = [
  { title: "Investment-led thinking", text: "Yield, cash flow and growth kept separate" },
  { title: "Australia-wide search", text: "Shaped by your goals, not a set city" },
  { title: "One-to-one approach", text: "You deal with the person who leads SupraYield" },
];
const COVERAGE = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"];

export default function TrustBar() {
  return (
    <div className="border-y border-border bg-ivory">
      <ul className="container-site grid grid-cols-1 gap-y-6 py-9 sm:grid-cols-3 sm:gap-x-8">
        {points.map((p) => (
          <li key={p.title} className="sm:border-l sm:border-border sm:pl-6 sm:first:border-0 sm:first:pl-0">
            <span className="block font-display text-[1.65rem] leading-tight text-ink">{p.title}</span>
            <span className="mt-1 block text-[0.82rem] text-muted">{p.text}</span>
          </li>
        ))}
      </ul>
      <div className="container-site flex flex-col gap-3 border-t border-border py-4 text-[0.75rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <ul aria-label="States and territories in the search" className="flex flex-wrap gap-x-4 gap-y-1 font-semibold tracking-[0.1em] text-ink/80">
          {COVERAGE.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p>Representation depends on local licensing and service arrangements.</p>
      </div>
    </div>
  );
}
