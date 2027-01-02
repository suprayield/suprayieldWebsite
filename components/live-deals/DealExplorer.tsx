"use client";

import { useState } from "react";
import {
  ASSET_TYPES, NO_FILTERS, STATE_NAMES, STATUS_FILTERS, filterDeals, type Deal, type Filters, type Sort,
} from "@/lib/live-deals-shared";
import DealCard from "./DealCard";

const MAIN_STATES = ["WA", "QLD", "VIC", "TAS"];

const chip =
  "min-h-[40px] shrink-0 whitespace-nowrap rounded-full border border-border bg-ivory px-3.5 text-[0.75rem] font-semibold text-ink/75 transition-colors hover:border-gold hover:text-ink aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink sm:min-h-[34px]";
const field =
  "min-h-[42px] w-full rounded-full border border-border bg-ivory px-4 text-[0.82rem] text-ink placeholder:text-muted hover:border-gold";

export default function DealExplorer({ deals, recentSince }: { deals: Deal[]; recentSince: string }) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  /** Phones keep search, state and sort folded away so the deals start higher. */
  const [showSearch, setShowSearch] = useState(false);
  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const results = filterDeals(deals, filters, recentSince);
  const filtered = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);
  const states = [...new Set([...MAIN_STATES, ...deals.map((d) => d.state)])];

  return (
    <>
      <div role="search" aria-label="Filter opportunities" className="flex flex-col gap-2 border-y border-border py-3 sm:gap-2.5 sm:py-4">
        <div id="deal-search" className={`order-last grid-cols-2 gap-2 sm:order-none sm:grid lg:grid-cols-[1fr_200px_200px] ${showSearch ? "grid" : "hidden"}`}>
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
          <div key={group.name} role="group" aria-label={group.name} className="-mx-5 flex gap-1.5 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
            {group.items.map((item) => (
              <button key={item.value} type="button" aria-pressed={group.current === item.value} onClick={() => group.pick(item.value)} className={chip}>
                {item.label}
              </button>
            ))}
          </div>
        ))}

        <div className="flex min-h-[40px] items-center justify-between gap-3 sm:min-h-[24px]">
          <p role="status" className="text-[0.76rem] text-muted">
            Showing {results.length} of {deals.length} {deals.length === 1 ? "opportunity" : "opportunities"}
          </p>
          <div className="flex items-center gap-3">
            {filtered && (
              <button type="button" onClick={() => setFilters(NO_FILTERS)} className="text-[0.76rem] font-semibold text-gold-ink underline underline-offset-4">
                Clear filters
              </button>
            )}
            <button type="button" aria-expanded={showSearch} aria-controls="deal-search" onClick={() => setShowSearch((v) => !v)} className={`${chip} sm:hidden`}>
              Search &amp; sort
            </button>
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gold/50 bg-ivory p-10 text-center">
          <p className="font-display text-2xl text-ink">No opportunities match these filters.</p>
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className="btn-secondary mt-5">
            Show all deals
          </button>
        </div>
      ) : (
        <ul aria-label="Opportunities" className="mt-5 grid grid-cols-1 gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {results.map((deal, i) => (
            <li key={deal.slug}>
              <DealCard deal={deal} priority={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
