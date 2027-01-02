// Live Deals data and filtering. Run: node --import ./scripts/register-ts.mjs scripts/live-deals-checks.mjs
import fs from "node:fs";
import path from "node:path";
import { NO_FILTERS, filterDeals } from "../lib/live-deals-shared.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const raw = read("content/live-deals/deals.json");
const { deals } = JSON.parse(raw);

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error("FAIL:", m); } };
const unique = (list) => new Set(list).size === list.length;

// --- Records are complete and distinct
ok(unique(deals.map((d) => d.id)) && unique(deals.map((d) => d.slug)) && unique(deals.map((d) => d.title)), "ids, slugs and titles are unique");
for (const d of deals) {
  ok(/^[a-z]+(-[a-z]+)*$/.test(d.slug), d.slug + ": slug has no numbers or spaces");
  ok(["live", "eoi", "under_review", "coming_soon", "closed"].includes(d.status), d.slug + ": known status");
  ok(["published", "unpublished"].includes(d.publication), d.slug + ": known publication state");
  ok(/^\d{4}-\d\d-\d\d$/.test(d.added) && d.updated >= d.added && d.history.length > 0, d.slug + ": dates and history");
  ok(!d.image || (fs.existsSync(path.join(root, "public", d.image.src)) && d.image.alt.length > 10), d.slug + ": a picture, if there is one, exists and is described");
  ok(!d.image || !d.image.src.startsWith("/images/landing/") || d.image.alt.startsWith("Illustrative image"), d.slug + ": site artwork says it is illustrative");
  ok(d.title && d.suburb && d.state && d.summary && d.features.length && d.diligence.length && d.price.label && d.price.basis, d.slug + ": complete");
}

// --- Confidentiality: this repository and site are public
const address = /\b\d+[A-Za-z]?\s+(?:[A-Z][a-z]+\s+){1,3}(?:Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Parade|Pde|Crescent|Cres|Mews|Court|Ct|Place|Way|Lane|Close|Terrace|Boulevard|Circuit)\b/;
const tracked = raw + read("docs/LIVE-DEALS-UPDATE-GUIDE.md");
ok(!address.test(tracked), "no street address");
ok(!/[\w.+-]+@[\w-]+\.\w+|(?:\+61|\b0)[23478](?:[ -]?\d){8}\b/.test(tracked), "no email address or phone number");

// --- Claims that must not appear
ok(!/yield\s*(of|:)?\s*\d|\d(\.\d+)?\s?%/i.test(raw), "no yield or percentage is published");
ok(!/no fee/i.test(raw), '"NO FEE" is not published');
ok(!/subdivision (is |has been )?approved|\bguaranteed\b(?! )/i.test(raw), "no approval or guarantee claim");
for (const d of deals) for (const p of d.potential) ok(/may|possib/i.test(p) && /planning|approv/i.test(p), d.slug + ": potential is qualified");

// --- The initial inventory
// The two Wendouree messages supplied on 2 January 2027 must stay one record until they are matched.
ok(deals.filter((d) => /wendouree/i.test(d.suburb) && d.added === "2027-01-02").length <= 1, "one Wendouree record, not two");
const wendouree = deals.find((d) => d.slug === "wendouree-residential");
if (wendouree?.status === "under_review") ok(wendouree.price.aud === null && wendouree.landSqm === null, "unmatched Wendouree price and land size are withheld");

// --- Filters, search and sorting
const active = deals.filter((d) => d.publication === "published" && d.status !== "closed");
const run = (patch) => filterDeals(active, { ...NO_FILTERS, ...patch }, "2000-01-01");
ok(run({}).length === active.length, "no filters shows every active deal");
for (const state of ["WA", "QLD", "VIC", "TAS"]) ok(run({ state }).length === active.filter((d) => d.state === state).length, "state filter " + state);
ok(run({ type: "dual-occupancy" }).every((d) => d.assetTypes.includes("dual-occupancy")), "asset type filter");
ok(run({ status: "under_review" }).every((d) => d.status === "under_review"), "status filter");
ok(run({ status: "open" }).every((d) => d.status === "live" || d.status === "eoi"), "open for enquiries filter");
ok(run({ query: "andergrove" }).length === active.filter((d) => d.suburb === "Andergrove").length, "search by suburb");
ok(run({ query: "queensland" }).every((d) => d.state === "QLD"), "search by state name");
ok(run({ query: "zzzz" }).length === 0, "search with no match");
for (const [sort, dir] of [["price-asc", 1], ["price-desc", -1]]) {
  const prices = run({ sort }).map((d) => d.price.aud);
  const known = prices.filter((p) => p !== null);
  ok(known.every((p, i) => i === 0 || (p - known[i - 1]) * dir >= 0), sort + " order");
  ok(prices.slice(known.length).every((p) => p === null), sort + ": unconfirmed prices go last");
}
ok(filterDeals(active, { ...NO_FILTERS, status: "recent" }, "2999-01-01").length === 0, "recently added respects the date");

console.log(`${checks} live deal checks, ${fails} failed`);
process.exitCode = fails ? 1 : 0;
