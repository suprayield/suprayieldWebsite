import Link from "next/link";
import type { Deal, DealStatus } from "@/lib/live-deals-shared";
import { STATUS_LABEL } from "@/lib/live-deals-shared";
import { LiveDot } from "./DealParts";

/** Three light surfaces. Picked from the record's id, so a card keeps its colour when the list is filtered. */
const SURFACES = ["bg-ivory", "bg-[#eee7d6]", "bg-[#e8ebe1]"];
const surface = (deal: Deal) => SURFACES[(deal.id + Math.floor((deal.id - 1) / 3) - 1) % SURFACES.length];

/** What the status means for someone who wants to enquire. */
const STATUS_NOTE: Record<DealStatus, string> = {
  live: "Open for enquiries",
  eoi: "Open for enquiries",
  under_review: "Details being confirmed",
  coming_soon: "Not yet available",
  closed: "No longer available",
};

const ICONS = {
  pin: "M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0c0 5.6-6.5 11-6.5 11Zm0-8.6a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z",
  bed: "M3 18V7m0 7h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z",
  bath: "M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Zm2 0V6a2 2 0 0 1 4 0M8 19l-1 2m9-2 1 2",
  car: "M5 11l1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11m-14 0h14a2 2 0 0 1 2 2v4H3v-4a2 2 0 0 1 2-2Zm2 6v2m10-2v2M7 14h.01M17 14h.01",
  land: "M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M8 12h8",
};

function Icon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-gold-deep">
      <path d={path} />
    </svg>
  );
}

/** Four equal compartments, so figures line up from card to card. A dash means it was not supplied. */
function Facts({ deal }: { deal: Deal }) {
  const facts = [
    { label: "Beds", icon: ICONS.bed, value: deal.bedrooms },
    { label: "Baths", icon: ICONS.bath, value: deal.bathrooms },
    { label: "Parking", icon: ICONS.car, value: deal.carSpaces },
    { label: "Land m²", icon: ICONS.land, value: deal.landSqm },
  ];
  return (
    <dl className="grid grid-cols-4 divide-x divide-ink/10 rounded-xl border border-ink/10 bg-white/45">
      {facts.map((f) => (
        <div key={f.label} className="flex min-w-0 flex-col items-center px-0.5 py-2">
          <Icon path={f.icon} />
          <dt className="order-last text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-muted">{f.label}</dt>
          <dd className="mt-1 text-[0.82rem] font-semibold leading-tight text-ink">
            {f.value ?? (
              <>
                <span aria-hidden="true">—</span>
                <span className="sr-only">Not supplied</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Reported rent and appraisal are different things, so each is shown under its own name. */
function Rents({ deal }: { deal: Deal }) {
  const rows = [
    deal.rent,
    deal.appraisal ? { label: "Rental appraisal (source-supplied)", value: deal.appraisal } : null,
  ].filter((r) => r !== null);
  if (!rows.length) return <p className="text-[0.74rem] text-muted">No rent figure supplied.</p>;
  return (
    <dl className="space-y-1.5">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-3">
          <dt className="text-[0.72rem] leading-snug text-muted">{r.label}</dt>
          <dd className="max-w-[60%] text-right text-[0.82rem] font-semibold text-ink">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DealCard({ deal }: { deal: Deal }) {
  const live = deal.status === "live";
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/35 p-4 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-concierge motion-reduce:hover:translate-y-0 sm:p-5 ${surface(deal)}`}>
      {/* A fine gold rule across the top, which widens on hover. */}
      <span aria-hidden="true" className="absolute inset-x-5 top-0 h-[3px] origin-left rounded-b bg-gradient-to-r from-gold via-gold-light to-transparent transition-all duration-300 group-hover:inset-x-0" />

      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className={`inline-flex items-center gap-2 rounded-full border bg-ivory px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] ${live ? "border-[#a8231c]/25 text-[#a8231c]" : "border-ink/15 text-ink/80"}`}>
          {/* Red is reserved for opportunities that really are live. */}
          {live && <LiveDot />}
          {STATUS_LABEL[deal.status]}
        </span>
        <span className="text-[0.68rem] font-semibold text-muted">{STATUS_NOTE[deal.status]}</span>
      </p>

      <h2 className="mt-3 font-display text-[1.35rem] leading-[1.18] text-ink">{deal.title}</h2>
      <p className="mt-1.5 flex items-center gap-1.5 text-[0.78rem] text-muted">
        <Icon path={ICONS.pin} />
        {deal.suburb}, {deal.state}
      </p>

      <p className="mt-3 border-l-2 border-gold pl-3">
        <span className="block font-display text-[1.6rem] leading-tight text-ink">{deal.price.label}</span>
        <span className="block text-[0.66rem] text-muted">{deal.price.basis}</span>
      </p>

      <div className="mt-3">
        <Facts deal={deal} />
      </div>
      <div className="mt-3">
        <Rents deal={deal} />
      </div>
      <p className="mt-3 border-t border-ink/10 pt-3 text-[0.8rem] leading-relaxed text-ink/75">{deal.summary}</p>

      <div className="mt-auto pt-3.5">
        <Link
          href={`/live-deals/${deal.slug}`}
          className="btn !min-h-[40px] w-full border border-ink/20 !py-2 text-ink after:absolute after:inset-0 after:content-[''] group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
        >
          Explore Deal<span className="sr-only">: {deal.title}</span>
        </Link>
      </div>
    </article>
  );
}
