import Image from "next/image";
import Link from "next/link";
import type { Deal, DealStatus } from "@/lib/live-deals-shared";
import { STATUS_LABEL } from "@/lib/live-deals-shared";
import { ImageLabel, LiveDot, Specs } from "./DealParts";

/** Three light surfaces. Picked from the record's id, so a card keeps its colour when the list is filtered. */
const SURFACES = ["bg-ivory", "bg-[#eee7d6]", "bg-[#e8ebe1]"];
const surface = (deal: Deal) => SURFACES[(deal.id + Math.floor((deal.id - 1) / 3) - 1) % SURFACES.length];

/** Red is reserved for opportunities that really are live. */
function Status({ status }: { status: DealStatus }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-ivory/95 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] shadow-sm ${status === "live" ? "text-[#a8231c]" : "text-ink/80"}`}>
      {status === "live" && <LiveDot />}
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function DealCard({ deal, priority = false }: { deal: Deal; priority?: boolean }) {
  const rent = deal.rent ?? (deal.appraisal ? { label: "Rental appraisal (source-supplied)", value: deal.appraisal } : null);
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-gold motion-reduce:hover:translate-y-0 ${surface(deal)}`}>
      <div className="relative aspect-[16/9] overflow-hidden bg-cream">
        <Image
          src={deal.image.src}
          alt={deal.image.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          loading={priority ? "eager" : undefined}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
        <div className="absolute left-3 top-3">
          <Status status={deal.status} />
        </div>
        <ImageLabel />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h2 className="font-display text-[1.25rem] leading-[1.2] text-ink">{deal.title}</h2>
        <p className="mt-1 text-[0.78rem] text-muted">{deal.suburb}, {deal.state}</p>

        <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-[1.5rem] leading-tight text-ink">{deal.price.label}</span>
          <span className="text-[0.66rem] text-muted">{deal.price.basis}</span>
        </p>
        <Specs deal={deal} light className="mt-2.5 border-t border-ink/10 pt-2.5" />
        {rent && (
          <p className="mt-2.5 border-t border-ink/10 pt-2.5">
            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted">{rent.label}</span>
            <span className="text-[0.9rem] font-semibold text-ink">{rent.value}</span>
          </p>
        )}

        <div className="mt-auto pt-3.5">
          <Link
            href={`/live-deals/${deal.slug}`}
            className="btn !min-h-[40px] w-full border border-ink/20 !py-2 text-ink after:absolute after:inset-0 after:content-[''] group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
          >
            Explore Deal<span className="sr-only">: {deal.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
