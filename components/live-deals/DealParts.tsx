import type { Deal, DealStatus } from "@/lib/live-deals-shared";
import { STATUS_LABEL } from "@/lib/live-deals-shared";

/** Small presentational pieces shared by the deal room and the opportunity pages. */
export function LiveDot({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex h-1.5 w-1.5 shrink-0 ${className}`}>
      <span className="absolute inset-0 rounded-full bg-[#ff4d4f] opacity-60 motion-safe:animate-ping" />
      <span className="relative h-1.5 w-1.5 rounded-full bg-[#ff4d4f] shadow-[0_0_8px_2px_rgba(255,77,79,.55)]" />
    </span>
  );
}

const STATUS_STYLE: Record<DealStatus, string> = {
  live: "border-[#ff4d4f]/60 text-[#ff9a9b]",
  eoi: "border-gold/60 text-gold-light",
  under_review: "border-white/30 text-paper/85",
  coming_soon: "border-gold/40 text-gold-light",
  closed: "border-white/20 text-paper/60",
};

export function StatusTag({ status }: { status: DealStatus }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border bg-black/70 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] backdrop-blur ${STATUS_STYLE[status]}`}>
      {status === "live" && <LiveDot />}
      {STATUS_LABEL[status]}
    </span>
  );
}

const ICONS = {
  bed: "M3 18V7m0 7h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z",
  bath: "M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Zm2 0V6a2 2 0 0 1 4 0M8 19l-1 2m9-2 1 2",
  car: "M5 11l1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11m-14 0h14a2 2 0 0 1 2 2v4H3v-4a2 2 0 0 1 2-2Zm2 6v2m10-2v2M7 14h.01M17 14h.01",
  land: "M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M8 12h8",
};

export function Specs({ deal, className = "" }: { deal: Deal; className?: string }) {
  const specs = [
    { icon: ICONS.bed, value: deal.bedrooms, label: "bedrooms" },
    { icon: ICONS.bath, value: deal.bathrooms, label: "bathrooms" },
    { icon: ICONS.car, value: deal.carSpaces, label: "car spaces" },
    { icon: ICONS.land, value: deal.landSqm && `${deal.landSqm} sqm`, label: "land (approximate)" },
  ].filter((s) => s.value);
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.85rem] text-paper/85 ${className}`}>
      {specs.map((s) => (
        <li key={s.label} className="flex items-center gap-2">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
            <path d={s.icon} />
          </svg>
          {s.value}
          <span className="sr-only"> {s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Reported rent if there is one, otherwise the appraisal, each named for what it is. */
export function RentLine({ deal }: { deal: Deal }) {
  const line = deal.rent ?? (deal.appraisal ? { label: "Source-supplied rental appraisal", value: deal.appraisal } : null);
  if (!line) return null;
  return (
    <p className="border-t border-white/10 pt-3">
      <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{line.label}</span>
      <span className="text-[0.95rem] text-paper">{line.value}</span>
    </p>
  );
}

export function ImageLabel() {
  return (
    <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-paper/85">
      Illustrative image
    </span>
  );
}
