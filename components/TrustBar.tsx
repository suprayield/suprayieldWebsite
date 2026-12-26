import { STATES } from "@/lib/business";
const points = [
  { title: "Purchase support", text: "Due diligence coordinated, negotiations assisted" },
  { title: "Australia-wide support", text: "All eight states and territories" },
  { title: "Founder-led", text: "SupraYield is led by Supra Mitra" },
];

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
        <ul aria-label="States and territories covered" className="flex flex-wrap gap-x-4 gap-y-1 font-semibold tracking-[0.1em] text-ink/80">
          {STATES.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p>Fees depend on the scope of work.</p>
      </div>
    </div>
  );
}
