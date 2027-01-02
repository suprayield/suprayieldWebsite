import Image from "next/image";
import Link from "next/link";
import { formatDate, type Deal } from "@/lib/live-deals-shared";
import { ImageLabel, RentLine, Specs, StatusTag } from "./DealParts";

const shell = "group relative flex h-full overflow-hidden rounded-2xl border bg-[#151512] shadow-[0_30px_60px_-40px_rgba(0,0,0,.9)] transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";
const edge = (deal: Deal) =>
  deal.status === "live"
    ? "border-white/10 hover:border-[#ff4d4f]/60 hover:shadow-[0_0_0_1px_rgba(255,77,79,.25),0_30px_70px_-40px_rgba(255,77,79,.45)]"
    : "border-white/10 hover:border-gold/60";

function Explore({ deal }: { deal: Deal }) {
  return (
    <Link
      href={`/live-deals/${deal.slug}`}
      className="btn mt-1 w-full border border-gold/50 text-paper after:absolute after:inset-0 after:content-[''] group-hover:bg-gold group-hover:text-ink"
    >
      Explore Opportunity<span className="sr-only">: {deal.title}</span>
    </Link>
  );
}

function Photo({ deal, sizes, priority = false, className }: { deal: Deal; sizes: string; priority?: boolean; className: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={deal.image.src}
        alt={deal.image.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />
      <ImageLabel />
    </div>
  );
}

export function FeaturedCard({ deal }: { deal: Deal }) {
  const live = deal.status === "live";
  return (
    <article className={`group relative grid overflow-hidden rounded-3xl border bg-[#151512] lg:grid-cols-[1.35fr_1fr] ${
      live ? "border-[#ff4d4f]/45 shadow-[0_0_0_1px_rgba(255,77,79,.12),0_40px_90px_-50px_rgba(255,77,79,.55)]" : "border-gold/35"
    }`}>
      <div className="relative">
        <Photo deal={deal} sizes="(min-width: 1024px) 760px, 100vw" priority className="aspect-[16/10] h-full lg:aspect-auto lg:min-h-[460px]" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <StatusTag status={deal.status} />
          <span className="rounded-full bg-gold px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink">Featured</span>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <p className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-gold-light">{deal.category}</p>
        <h2 className="font-display text-3xl leading-[1.1] text-paper sm:text-[2.4rem]">{deal.title}</h2>
        <p className="text-[0.85rem] text-paper/65">{deal.suburb}, {deal.state}</p>
        <p className="border-y border-gold/25 py-4">
          <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{deal.price.basis}</span>
          <span className="font-display text-4xl text-gold-light">{deal.price.label}</span>
        </p>
        <Specs deal={deal} />
        <RentLine deal={deal} />
        <p className="text-[0.9rem] leading-relaxed text-paper/70">{deal.summary}</p>
        <div className="mt-auto pt-2">
          <p className="mb-2 text-[0.7rem] text-paper/55">Updated {formatDate(deal.updated)} · Subject to availability and confirmation</p>
          <Explore deal={deal} />
        </div>
      </div>
    </article>
  );
}

export function DealCard({ deal, wide = false }: { deal: Deal; wide?: boolean }) {
  return (
    <article className={`${shell} ${edge(deal)} flex-col ${wide ? "md:flex-row" : ""}`}>
      <div className={`relative ${wide ? "md:w-1/2" : ""}`}>
        <Photo deal={deal} sizes="(min-width: 1024px) 700px, (min-width: 768px) 50vw, 100vw" className={`aspect-[16/10] ${wide ? "md:aspect-auto md:h-full" : "lg:aspect-auto lg:h-64"}`} />
        <div className="absolute left-3 top-3">
          <StatusTag status={deal.status} />
        </div>
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-5 sm:p-6 ${wide ? "md:w-1/2" : ""}`}>
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold-light">{deal.category}</p>
        <h3 className="font-display text-[1.7rem] leading-[1.15] text-paper">{deal.title}</h3>
        <p className="text-[0.82rem] text-paper/65">{deal.suburb}, {deal.state}</p>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-[1.9rem] text-gold-light">{deal.price.label}</span>
          <span className="text-[0.68rem] text-paper/55">{deal.price.basis}</span>
        </p>
        <Specs deal={deal} />
        <RentLine deal={deal} />
        <p className="text-[0.86rem] leading-relaxed text-paper/70">{deal.summary}</p>
        <div className="mt-auto pt-2">
          <p className="mb-2 text-[0.68rem] text-paper/55">Updated {formatDate(deal.updated)}</p>
          <Explore deal={deal} />
        </div>
      </div>
    </article>
  );
}
