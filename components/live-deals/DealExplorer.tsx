"use client";

import { useState } from "react";
import {
  ASSET_TYPES, NO_FILTERS, STATE_NAMES, STATUS_FILTERS, filterDeals, isOpenForEnquiries, isRecent, type Deal, type Filters, type Sort,
} from "@/lib/live-deals-shared";
import { DealCard, FeaturedCard } from "./DealCard";

const MAIN_STATES = ["WA", "QLD", "VIC", "TAS"];

const chip =
  "min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 text-[0.76rem] font-semibold transition-colors border-white/15 text-paper/75 hover:border-gold/60 hover:text-paper aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink";
const field =
  "min-h-[44px] w-full rounded-full border border-white/15 bg-[#151512] px-4 text-[0.82rem] text-paper placeholder:text-paper/50 hover:border-gold/60";

/** Card widths on the 12-column grid: pairs alternate wide/narrow, a lone last card spans the row. */
const span = (i: number, total: number) => {
  if (total % 2 === 1 && i === total - 1) return { li: "md:col-span-2 lg:col-span-12", wide: true };
  return { li: [0, 3].includes(i % 4) ? "lg:col-span-7" : "lg:col-span-5", wide: false };
};

export default function DealExplorer({ deals, recentSince }: { deals: Deal[]; recentSince: string }) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  /** Phones keep search, state and sort folded away so the deals start higher. */
  const [showSearch, setShowSearch] = useState(false);
  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const results = filterDeals(deals, filters, recentSince);
  const filtered = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);
  // The featured layout only makes sense in "latest" order; price order shows every deal as a card.
  const featured = filters.sort === "latest" ? results.find((d) => d.featured && d.status !== "under_review") : undefined;
  const rest = results.filter((d) => d !== featured);
  const states = [...new Set([...MAIN_STATES, ...deals.map((d) => d.state)])];

  const stats = [
    { label: "Active opportunities", value: deals.length },
    { label: "Open for enquiries", value: deals.filter(isOpenForEnquiries).length },
    { label: "Under review", value: deals.filter((d) => d.status === "under_review").length },
    { label: "Added in last 30 days", value: deals.filter((d) => isRecent(d, recentSince)).length },
  ];

  return (
    <>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-row-reverse items-center justify-end gap-2.5 bg-[#151512] px-3.5 py-2.5 sm:flex-col-reverse sm:items-start sm:gap-0 sm:px-5 sm:py-4">
            <dt className="text-[0.6rem] font-semibold uppercase leading-snug tracking-[0.1em] text-paper/65 sm:text-[0.64rem] sm:tracking-[0.16em]">{s.label}</dt>
            <dd className="font-display text-[1.7rem] leading-none text-gold-light sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div role="search" aria-label="Filter opportunities" className="mt-3 flex flex-col gap-2 border-b border-gold/20 pb-3 sm:mt-4 sm:gap-3 sm:pb-4">
        <div id="deal-search" className={`order-last grid-cols-2 gap-2 sm:order-none sm:grid lg:grid-cols-[1fr_220px_220px] ${showSearch ? "grid" : "hidden"}`}>
          <label className="col-span-2 lg:col-span-1">
            <span className="sr-only">Search by suburb, state or keyword</span>
            <input type="search" value={filters.query} onChange={(e) => set({ query: e.target.value })} placeholder="Search suburb, state or keyword" className={field} />
          </label>
          <label>
            <span className="sr-only">State</span>
            <select value={filters.state} onChange={(e) => set({ state: e.target.value })} className={field}>
              <option value="all">All states</option>
              {states.map((s) => <option key={s} value={s}>{STATE_NAMES[s] ?? s}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort by</span>
            <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as Sort })} className={field}>
              <option value="latest">Latest added</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>

        {[
          { name: "Status", items: STATUS_FILTERS, current: filters.status, pick: (v: string) => set({ status: v as Filters["status"] }) },
          { name: "Asset type", items: [{ value: "all", label: "All types" }, ...ASSET_TYPES], current: filters.type, pick: (v: string) => set({ type: v as Filters["type"] }) },
        ].map((group) => (
          <div key={group.name} role="group" aria-label={group.name} className="-mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
            {group.items.map((item) => (
              <button key={item.value} type="button" aria-pressed={group.current === item.value} onClick={() => group.pick(item.value)} className={chip}>
                {item.label}
              </button>
            ))}
          </div>
        ))}

        <div className="flex min-h-[40px] items-center justify-between gap-3">
          <p role="status" className="text-[0.78rem] text-paper/65">
            Showing {results.length} of {deals.length} {deals.length === 1 ? "opportunity" : "opportunities"}
          </p>
          <div className="flex items-center gap-3">
            {filtered && (
              <button type="button" onClick={() => setFilters(NO_FILTERS)} className="min-h-[40px] text-[0.78rem] font-semibold text-gold-light underline underline-offset-4">
                Clear filters
              </button>
            )}
            <button type="button" aria-expanded={showSearch} aria-controls="deal-search" onClick={() => setShowSearch((v) => !v)} className={`${chip} sm:hidden`}>
              Search &amp; sort
            </button>
          </div>
        </div>
      </div>

      {results.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 p-10 text-center">
          <p className="font-display text-2xl text-paper">No opportunities match these filters.</p>
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className="btn mt-5 border border-gold/50 text-paper hover:bg-gold hover:text-ink">
            Show all deals
          </button>
        </div>
      )}

      {featured && (
        <div className="mt-4 sm:mt-6">
          <FeaturedCard deal={featured} />
        </div>
      )}

      {rest.length > 0 && (
        <ul aria-label="Opportunities" className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {rest.map((deal, i) => {
            const layout = span(i, rest.length);
            return (
              <li key={deal.slug} className={layout.li}>
                <DealCard deal={deal} wide={layout.wide} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
