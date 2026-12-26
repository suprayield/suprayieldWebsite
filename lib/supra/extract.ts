/** Pulls facts (budget, location, timeframe and so on) out of a normalised message. Deterministic only. */
import type { SlotKey, Slots } from "./types";

const STATES: [RegExp, string][] = [
  [/\b(nsw|new south wales)\b/, "New South Wales"], [/\b(vic|victoria)\b/, "Victoria"], [/\b(qld|queensland)\b/, "Queensland"],
  [/\bwestern australia\b|\bin wa\b|^wa$/, "Western Australia"], [/\bsouth australia\b|\bin sa\b|^sa$/, "South Australia"],
  [/\b(tas|tasmania)\b/, "Tasmania"], [/\baustralian capital territory\b|\bin (the )?act\b|^act$/, "ACT"],
  [/\bnorthern territory\b|\bin (the )?nt\b|^nt$/, "Northern Territory"],
];

const PLACES = [
  "sydney", "melbourne", "brisbane", "perth", "adelaide", "hobart", "canberra", "darwin", "gold coast", "sunshine coast",
  "newcastle", "wollongong", "central coast", "geelong", "ballarat", "bendigo", "toowoomba", "townsville", "cairns",
  "mackay", "rockhampton", "launceston", "mandurah", "bunbury", "ipswich", "logan", "moreton bay", "parramatta",
  "western sydney", "regional australia", "regional nsw", "regional victoria", "regional queensland",
];

const title = (s: string) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase());

export function extractLocation(n: string): string | undefined {
  const found: string[] = [];
  // Longest names first so "western sydney" wins over "sydney".
  let rest = n.replace(new RegExp(`\\bnot (in )?(${PLACES.join("|")})\\b`, "g"), " ");
  for (const p of [...PLACES].sort((a, b) => b.length - a.length)) {
    const re = new RegExp(`\\b${p}\\b`);
    if (re.test(rest)) { found.push(title(p).replace("Nsw", "NSW")); rest = rest.replace(re, " "); }
  }
  for (const [re, name] of STATES) if (re.test(rest)) found.push(name);
  if (!found.length && /\b(anywhere|australia[- ]?wide|any state|open to (any|suggestions|recommendations))\b/.test(n)) {
    return "Anywhere in Australia";
  }
  return found.length ? found.slice(0, 3).join(", ") : undefined;
}

export function money(v: number): string {
  if (v >= 1_000_000) return `$${+(v / 1_000_000).toFixed(2)}m`;
  return `$${Math.round(v / 1000)}k`;
}

const NUM = String.raw`(\$)? ?(\d+(?:\.\d+)?) ?(k\b|m\b|mil\b|million\b|grand\b|thousand\b)?`;

function toAmount(cur: string | undefined, digits: string, unit: string | undefined, fallbackUnit: string | undefined, asked: boolean): number | undefined {
  let v = parseFloat(digits);
  const u = unit ?? fallbackUnit;
  if (u && /^(m|mil|million)$/.test(u)) v *= 1_000_000;
  else if (u) v *= 1000;
  else if (cur || asked) {
    if (v < 10) v *= 1_000_000;
    else if (v < 10_000) v *= 1000;
  } else if (digits.length < 5) return undefined;
  return v >= 50_000 && v <= 100_000_000 ? v : undefined;
}

/** `asked` = the assistant just asked for the budget, so a bare "800" is enough. */
export function extractBudget(n: string, asked = false): string | undefined {
  // Rent, income and deposit figures are not purchase budgets.
  if (/\b(per week|a week|pw|per month|per year|per annum|salary|i earn|income of|deposit|savings)\b|\/\s?(week|wk|month)/.test(n)) return undefined;
  const range = n.match(new RegExp(`${NUM} ?(?:-|to|and) ?${NUM}`));
  if (range) {
    const [, c1, d1, u1, c2, d2, u2] = range;
    const b = toAmount(c2, d2, u2, undefined, asked || !!c1);
    const a = toAmount(c1, d1, u1, u2, asked || !!c2);
    if (a && b && a < b) return `${money(a)}–${money(b)}`;
  }
  for (const m of n.matchAll(new RegExp(NUM, "g"))) {
    if (/^\s?(bed|bath|bedroom|month|week|year|day|car|%)/.test(n.slice(m.index! + m[0].length))) continue;
    const v = toAmount(m[1], m[2], m[3], undefined, asked);
    if (!v) continue;
    const before = n.slice(0, m.index);
    if (/\b(under|below|(?<!(no|not) )less than|up to|max|maximum|(no|not) (more|higher) than|(no|not) (over|above))\s?$/.test(before)) return `Up to ${money(v)}`;
    if (/\b(over|above|more than|at least|(no|not) less than)\s?$/.test(before)) return `Over ${money(v)}`;
    return money(v);
  }
  return undefined;
}

export function extractTiming(n: string, asked = false): string | undefined {
  if (/\b(asap|as soon as possible|immediately|right away|urgent(ly)?|ready to buy now)\b/.test(n)) return "As soon as possible";
  if (asked && /^(now|soon|right now)$/.test(n)) return "As soon as possible";
  const m = n.match(/\b(\d{1,2}) ?(?:(?:-|to) ?(\d{1,2}) ?)?(month|week|year)s?\b/);
  if (m && (asked || /\b(in|within|next|over the|timeframe|buy)\b/.test(n))) {
    const unit = `${m[3]}${(m[2] ?? m[1]) === "1" ? "" : "s"}`;
    return m[2] ? `${m[1]}–${m[2]} ${unit}` : `Within ${m[1]} ${unit}`;
  }
  if (/\b(next few months|couple of months|few months)\b/.test(n)) return "Within a few months";
  if (/\bnext month\b/.test(n)) return "Next month";
  if (/\bthis year\b/.test(n)) return "This year";
  if (/\bnext year\b/.test(n)) return "Next year";
  if (/\b(just (exploring|looking|researching|browsing)|no rush|not in a hurry|no (set )?timeframe)\b/.test(n)) return "Just exploring";
  return undefined;
}

export function extractFinance(n: string): string | undefined {
  if (/\b(not|no|yet to get|without)\b[a-z ]{0,12}\bpre[- ]?approv/.test(n)) return "Not pre-approved yet";
  if (/^(with )?cash$|\bcash (buyer|purchase)\b|\bbuying (with|in) cash\b|\bpaying cash\b/.test(n)) return "Cash buyer";
  if (/\bpre[- ]?approv/.test(n) && !/\b(what|how|why|do i|need|should|can i|is it|does)\b/.test(n)) return "Pre-approved";
  if (/\b(speaking|talking|working|meeting)\b[a-z ]{0,15}\b(broker|bank|lender)\b|\bhave a (mortgage )?broker\b/.test(n)) return "Speaking with a broker or bank";
  if (/\b(not started|have not started|no finance yet|not looked into finance)\b/.test(n)) return "Not started yet";
  return undefined;
}

export function extractGoal(n: string): string | undefined {
  const growth = /\b(capital growth|long[- ]term( growth)?|growth|appreciation)\b/.test(n);
  const income = /\b(rental income|rental return|cash[- ]?flow|yield|passive income|generates? income|income)\b/.test(n);
  if ((growth && income) || /\b(both|balance(d)?|combination|mix of)\b/.test(n)) return "Growth and rental income";
  if (growth) return "Long-term growth";
  if (income) return "Rental income";
  return undefined;
}

export function extractPropertyType(n: string): string | undefined {
  if (/\btown ?house\b/.test(n)) return "Townhouse";
  if (/\b(apartment|unit|flat)\b/.test(n) && !/\bgranny flat\b/.test(n)) return "Apartment or unit";
  if (/\bvilla\b/.test(n)) return "Villa";
  if (/\b(vacant land|block of land|land)\b/.test(n)) return "Land";
  if (/\b(house|freestanding)\b/.test(n)) return "House";
  return undefined;
}

export function extractValueAdd(n: string): string | undefined {
  const out: string[] = [];
  if (/\brenovat|\bfixer|\brefurb|\bdo(er)?[- ]?up\b/.test(n)) out.push("Renovation");
  if (/\bsub[- ]?divi/.test(n)) out.push("Subdivision");
  if (/\bdual[- ]?(occ|income|key|living)|\bgranny flat|\bduplex|\bsecond dwelling/.test(n)) out.push("Dual occupancy");
  if (/\bdevelop(ment|ing|er)?\b|\btownhouse site|\bknock ?down/.test(n)) out.push("Development potential");
  if (/\b(under[- ]?utilised|under[- ]?utilized|hidden potential)\b/.test(n)) out.push("Identifying untapped potential");
  if (/\bimprove (my|an|the) (existing )?(property|house|home)\b/.test(n)) out.push("Improving an existing property");
  return out.length ? out.join(", ") : undefined;
}

export function extractHousehold(n: string): string | undefined {
  const bits: string[] = [];
  const beds = n.match(/\b(\d) ?\+? ?(bed|bedroom)s?\b/);
  if (beds) bits.push(`${beds[1]} bedrooms`);
  const kids = n.match(/\b(\d|one|two|three|four|five) (kid|child|children)s?\b/);
  if (kids) bits.push(kids[0]);
  if (/\bschools?\b/.test(n)) bits.push("near schools");
  if (/\b(back ?yard|garden)\b/.test(n)) bits.push("outdoor space");
  return bits.length ? bits.join(", ") : undefined;
}

/** Facts that can be picked up from any message, whether or not they were asked for. */
export function extractAll(n: string, asked: SlotKey | null): Slots {
  const out: Slots = {};
  const put = (k: SlotKey, v: string | undefined) => { if (v) out[k] = v; };
  put("location", extractLocation(n) ?? (asked === "location" ? n.match(/^(?:in|near|around) ([a-z][a-z ]{2,30})$/)?.[1]?.replace(/\b[a-z]/g, (c) => c.toUpperCase()) : undefined));
  put("budget", extractBudget(n, asked === "budget"));
  put("timing", extractTiming(n, asked === "timing"));
  put("finance", extractFinance(n));
  put("goal", extractGoal(n));
  put("propertyType", extractPropertyType(n));
  put("valueAdd", extractValueAdd(n));
  put("household", extractHousehold(n));
  if (/\b(my )?first (home|house|property) buyer\b|\bbuying my first (home|house)\b/.test(n)) out.firstHome = "Yes";
  return out;
}
