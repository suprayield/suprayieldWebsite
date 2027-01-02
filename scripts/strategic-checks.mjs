// Strategic Acquisitions inventory. Run: node --import ./scripts/register-ts.mjs scripts/strategic-checks.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const raw = read("content/strategic-acquisitions/pages.json");
const { pages, homepage, disclaimer } = JSON.parse(raw);

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error("FAIL:", m); } };
const unique = (list) => new Set(list).size === list.length;

const ROUTES = [
  "strategic-acquisitions", "high-cash-flow-property", "vendor-finance-property", "property-joint-ventures",
  "property-purchase-options", "acreage-buyers-agent", "farmland-investment", "vineyards-and-estates",
  "resort-and-hospitality-acquisitions", "accommodation-villages", "commercial-property-acquisitions",
  "energy-and-infrastructure-land", "data-centre-land-acquisition", "deal-lab", "founder-investment-experience",
];
const slugs = pages.map((p) => p.slug);
ok(slugs.join() === ROUTES.join(), "the 15 pages, in document order: " + slugs.join(", "));

// --- FAQ inventory: every ID from 1 to 42 exactly once
const faqs = pages.flatMap((p) => p.faqs.map((f) => ({ ...f, page: p.slug })));
ok(faqs.length === 42, "42 FAQs, got " + faqs.length);
for (let id = 1; id <= 42; id++) {
  const on = faqs.filter((f) => f.id === id).map((f) => f.page);
  ok(on.length === 1, `FAQ ${id} appears ${on.length} times (${on.join(", ")})`);
}
ok(unique(faqs.map((f) => f.q)), "no question is repeated");
ok(faqs.every((f) => f.q.endsWith("?") && f.a.length > 80), "questions and answers are complete");

// --- Every page is complete, with its own metadata and working internal links
for (const key of ["seoTitle", "description", "h1", "label"]) ok(unique(pages.map((p) => p[key])), "unique " + key);
for (const p of pages) {
  ok(p.h1 && p.intro.length && p.sections.length && p.faqs.length && p.cta && p.description, p.slug + ": complete");
  ok(p.related.length > 0 && p.related.every((r) => r !== p.slug && slugs.includes(r)), p.slug + ": related links resolve");
}
const strategic = read("lib/strategic.ts");
const groups = strategic.slice(strategic.indexOf("export const GROUPS"), strategic.indexOf("export const groupTitle"));
for (const slug of ROUTES.slice(1)) ok(groups.split(`"${slug}"`).length === 2, "hub directory lists " + slug + " once");
const visuals = strategic.slice(strategic.indexOf("export const VISUALS"), strategic.indexOf("export const RELATED_ARTICLES"));
for (const slug of ROUTES) ok(visuals.includes(`"${slug}":`), "picture for " + slug);
const pictures = [...visuals.matchAll(/^ {2}"[^"]+": (.+),$/gm)].map((m) => m[1]);
ok(pictures.length === 15 && unique(pictures), "no picture is used for two pages");
ok(read("app/sitemap.ts").includes("...PAGES.map"), "sitemap lists the strategic pages");
ok(homepage.cta.href === "/strategic-acquisitions" && homepage.secondary.href === "/deal-lab", "homepage links");
ok(homepage.services.length === 4, "four homepage services");

// --- Publication safety
ok(disclaimer.startsWith("General information only.") && disclaimer.endsWith("should assess relevant matters."), "shared disclaimer");
ok(!/editorial note|before publication|publish this case/i.test(raw), "no editorial notes in public copy");
const amounts = raw.match(/\$\s?[\d,.]+\d/g) ?? [];
ok(amounts.join() === "$400,$561,600", "the only dollar figures are the hypothetical village example: " + amounts.join(" "));
const village = pages.find((p) => p.slug === "accommodation-villages").sections[0].blocks[0].text;
ok(/illustrative/i.test(village) && /hypothetical/i.test(village), "village example is labelled hypothetical");
ok(!/AggregateRating|"Review"/.test(raw + read("components/strategic/PageParts.tsx")), "no review or rating markup");

console.log(`${checks} strategic checks, ${fails} failed`);
process.exitCode = fails ? 1 : 0;
