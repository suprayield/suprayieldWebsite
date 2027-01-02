// Content-integrity checks. Run: node --import ./scripts/register-ts.mjs scripts/content-checks.mjs
// Guards the brand and honesty rules: no placeholder licences, invented stats/testimonials, old brand,
// Perth-only positioning, broken anchors, or FAQ drift.
import fs from "node:fs";
import path from "node:path";
import { FAQ_GROUPS, FAQ_ITEMS } from "../lib/faq.ts";

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error("FAIL:", m); } };
const root = path.resolve(import.meta.dirname, "..");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".vercel", "owner-review", "scripts"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|json|mjs|css)$/.test(e.name) && e.name !== "package-lock.json" && e.name !== "tsconfig.tsbuildinfo") out.push(p);
  }
  return out;
}
const files = ["app", "components", "lib", "content"].flatMap((d) => walk(path.join(root, d)));
const rel = (f) => path.relative(root, f).replaceAll("\\", "/");
const text = Object.fromEntries(files.map((f) => [rel(f), fs.readFileSync(f, "utf8")]));

// --- FAQ
ok(FAQ_GROUPS.length === 4, "four FAQ groups");
ok(FAQ_ITEMS.length === 18, "18 FAQ questions, got " + FAQ_ITEMS.length);
ok(new Set(FAQ_ITEMS.map((f) => f.id)).size === 18, "unique FAQ anchors");
ok(FAQ_ITEMS.every((f) => f.q.endsWith("?") && f.a.length > 40), "FAQ entries well formed");
ok(!FAQ_ITEMS.some((f) => /\$\s?\d|\d\s?%|guarantee(?!d|\s*(positive|growth))/i.test(f.a.replace(/not guaranteed|Neither objective is guaranteed|does not guarantee|are not guarantees/gi, ""))), "no fee figures or guarantees in FAQ");
for (const topic of ["cash-flow", "yield", "growth", "first-investment", "value-add", "renovation", "dual-income", "due-diligence", "interstate", "overseas", "buyers-agent", "fees", "pre-approval", "property-assessment", "book-a-consultation"])
  ok(FAQ_ITEMS.some((f) => f.id.includes(topic)), "FAQ topic present: " + topic);

// --- Banned claims / placeholders (anywhere in shipped source)
const banned = [
  [/Lic\.\s*\d/i, "placeholder licence number"], [/Pty\s*Ltd/i, "unverified company name"], [/fire\s?up/i, "old brand"],
  [/Michael R\.|Sarah L\.|James T\./, "fabricated testimonial names"], [/\$2\.4B|210\+|94%|500\+ Properties|12\+ Years|3 States Active/, "unverified statistics"],
  [/astronomical|manufacture growth/i, "unsupported growth claim"], [/\+\$340K|\$780K/, "unverified hero figure"], [/Supra Yield/, "inconsistent brand spelling (use SupraYield)"],
  [/No listing fee/i, "unsupported fee claim"], [/12345678/, "placeholder number"], [/Armadale/, "unverified case study"],
];
for (const [file, t] of Object.entries(text)) for (const [re, why] of banned) ok(!re.test(t), `${file}: ${why}`);

// --- National positioning: Perth/WA only as a legitimate state/city reference
// (a listing's own location under content/live-deals is a fact about the property, not positioning)
for (const [file, t] of Object.entries(text)) {
  if (file === "content/property-intelligence/articles.json") {
    const hits = [...t.matchAll(/.{30}Perth.{20}/g)].map((m) => m[0]);
    ok(hits.every((h) => /Sydney, Melbourne, Perth, Brisbane/.test(h)), "articles: Perth only in the list of home cities: " + hits.join(" | "));
    ok(!/\bWA licensing|\bin WA\b|Western Australia/.test(t), "articles: no WA-only positioning");
  } else if (!/lib\/questionnaire\/content|lib\/faq|lib\/supra\/|content\/live-deals\//.test(file)) {
    ok(!/Perth|Mandurah/.test(t), `${file}: Perth-specific wording`);
  }
}

// --- Naming and unconfirmed self-descriptions (specification OV-03, OV-04)
for (const [file, t] of Object.entries(text)) {
  if (!/supra/i.test(file)) ok(!/(with|ask|contact|call) Supra(?!\s?Mitra|Yield|Chat|Provider|Dock)\b/.test(t), `${file}: "Supra" alone means the assistant, not the person`);
  ok(!/property investor(?!s)[^"]{0,3}(&apos;|')s perspective|buyer(&apos;|')s agent &amp; property investor/.test(t), `${file}: unconfirmed credential`);
}
ok(/Buyer's Agent/.test(text["app/layout.tsx"]), "site title describes the confirmed buyer's agency");
ok(!/label: "Results"|\["Results"/.test(text["components/Navbar.tsx"] + text["components/Footer.tsx"]), "scenarios are not labelled as results");

ok(!fs.existsSync("content/owner-review/removed-unverified-content.md"), "owner-review notes are not in the public repository");

// --- Confirmed facts stay consistent; licensing stays unclaimed
for (const [file, t] of Object.entries(text)) {
  ok(!/\b(we are|SupraYield is|I am|I'm)\s+(a\s+)?(fully\s+)?(licensed|registered|accredited)\b|\bLic\.? ?(No\.?)? ?\d{4,}|licen[cs]e (number|no\.)\s*:?\s*\d|\blicensed buyer(&apos;|')?s agen(t|cy)\b/i.test(t), `${file}: unverified licensing claim`);
  ok(!/Fees are not published|fees? (is|are) fixed|\bfree consultation\b/i.test(t), `${file}: fee wording conflicts with "depends on scope"`);
}

// --- The one supplied licence, stated accurately and only that one
{
  const all = Object.values(text).join("\n");
  ok((all.match(/\bRA\d{4,}/g) ?? []).every((n) => n === "RA86738"), "only the supplied licence number appears");
  ok(!/Australia-wide (real estate )?(agent )?licen[cs]e|licen[cs]ed Australia-wide|SupraYield('s)? (company )?licen[cs]e (number|RA)|SupraYield (is|holds) (a )?licen[cs]/i.test(all), "licence is not presented as company or national");
  ok(text["lib/business.ts"].includes('holder: "Supratik (Supra) Mitra"'), "licence holder shown with legal and professional name");
  ok(new Date() <= new Date("2029-03-11T23:59:59+08:00"), "published licence is past its expiry date: update or remove it");
}

ok(!/process\.env\.NEXT_PUBLIC_CALENDLY/.test(Object.values(text).join("")), "booking address is not read from the environment");

ok(!Object.entries(text).some(([f, t]) => /^(components|lib)\//.test(f) && /API_TOKEN/.test(t)), "no API token is referenced in browser code");

// --- Domain
for (const [file, t] of Object.entries(text)) ok(!/localhost:3000|fireup/i.test(t), `${file}: stray localhost/old domain`);
const site = text["lib/site.ts"];
ok(site.includes("https://www.suprayield.com.au"), "canonical domain is www.suprayield.com.au");

// --- Articles
const articles = JSON.parse(text["content/property-intelligence/articles.json"]);
const pi = text["lib/property-intelligence.ts"];
const slugs = [...pi.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
ok(articles.length === 10 && slugs.length === 10 && new Set(slugs).size === 10, "10 articles with unique slugs");
ok(slugs.every((s) => /^[a-z0-9-]+$/.test(s) && !/perth/.test(s)), "slugs are clean and national");
const cfg = fs.readFileSync(path.join(root, "next.config.mjs"), "utf8");
for (const old of ["negotiation-only-buyers-agent-perth", "how-much-does-a-buyers-agent-cost-in-perth", "how-to-compare-buyers-agents-in-perth", "buying-perth-investment-property-interstate-or-overseas"]) {
  ok(cfg.includes(old) && !slugs.includes(old), "redirect exists for old slug " + old);
}
ok(/permanent: true/.test(cfg), "redirects are permanent");
for (const [i, a] of articles.entries()) {
  const words = JSON.stringify(a).split(/\s+/).length;
  ok(words > 350, `article ${i + 1} is not thin (${words} words)`);
  ok(a.faq.length >= 3, `article ${i + 1} has FAQs`);
  ok(new Set(a.faq.map((f) => f.q)).size === a.faq.length, `article ${i + 1} FAQ questions unique`);
}
ok(new Set(articles.map((a) => a.title)).size === articles.length, "unique article titles");

// --- Anchors: every in-page link target exists
const ids = new Set(FAQ_ITEMS.map((f) => f.id));
for (const t of Object.values(text)) for (const m of t.matchAll(/\bid="([A-Za-z0-9_-]+)"/g)) ids.add(m[1]);
const internal = [];
for (const [file, t] of Object.entries(text)) {
  if (!/\.tsx$/.test(file)) continue;
  for (const m of t.matchAll(/(?:href|primaryHref|secondaryHref)=["'{`]+\/?#([A-Za-z0-9_-]+)/g)) internal.push([file, m[1]]);
  for (const m of t.matchAll(/\["[^"]+",\s*"\/?#([A-Za-z0-9_-]+)"\]/g)) internal.push([file, m[1]]);
}
for (const [file, id] of internal) ok(ids.has(id), `${file}: anchor #${id} has a target`);
ok(internal.length >= 10, "anchor scan found links (" + internal.length + ")");

// --- Privacy: nothing in analytics calls carries answers; no secrets in source
for (const [file, t] of Object.entries(text)) {
  for (const m of t.matchAll(/track\(\s*"([a-z_]+)"\s*(?:,\s*\{([^}]*)\})?/g)) {
    const payload = m[2] || "";
    ok(!/answer|email|budget|name|brief|label|code/i.test(payload.replace(/step:\s*[^,}]+/, "")), `${file}: track(${m[1]}) payload looks sensitive: ${payload}`);
  }
  ok(!/(sk_live|AKIA[0-9A-Z]{12,}|eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}|calendly_api_token\s*=\s*["'][^"']+)/i.test(t), `${file}: secret-like string`);
}
ok(!/NEXT_PUBLIC_[A-Z_]*(TOKEN|SECRET|KEY)/.test(Object.values(text).join("\n")), "no secret in NEXT_PUBLIC_ variable");

// --- Supra assistant: independent of the questionnaire, local only, no AI or external services
const supra = Object.entries(text).filter(([f]) => /^(lib|components)\/supra\//.test(f));
const supraText = supra.map(([, t]) => t).join("\n");
const quiz = text["components/questionnaire/BuyerQuestionnaire.tsx"] + text["lib/questionnaire/engine.ts"] + text["lib/questionnaire/content.ts"];
ok(supra.length >= 15, "assistant source found (" + supra.length + " files)");
ok(!/questionnaire\//i.test(supraText), "assistant does not depend on the questionnaire");
ok(!/supra\//i.test(quiz), "questionnaire does not depend on the assistant");
ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(supraText + quiz), "assistant and questionnaire make no network requests");
ok(!/localStorage|sessionStorage|indexedDB|document\.cookie/.test(supraText + quiz), "no browser storage of answers");
ok(!/dangerouslySetInnerHTML|innerHTML|eval\(|new Function/.test(supraText), "visitor text is never treated as markup or code");
const pkg = fs.readFileSync(path.join(root, "package.json"), "utf8");
ok(!/openai|anthropic|@google\/gen|langchain|"ai"|botpress|dialogflow|intercom/i.test(pkg + supraText), "no AI or chatbot service");

console.log(`${checks} checks, ${fails} failed`);
process.exitCode = fails ? 1 : 0;
