/** Message normalisation: case, spacing, punctuation, contractions, slang and common misspellings. */

const PHRASES: [RegExp, string][] = [
  [/\bwanna\b/g, "want to"], [/\bgonna\b/g, "going to"], [/\bgotta\b/g, "have to"], [/\blookin\b/g, "looking"],
  [/\bi'?m\b/g, "i am"], [/\bi'?ve\b/g, "i have"], [/\bi'?d\b/g, "i would"], [/\bi'll\b/g, "i will"],
  [/\bcan'?t\b/g, "cannot"], [/\bwon'?t\b/g, "will not"], [/\b(do|does|did|is|are|was|have|has|should|would|could)n'?t\b/g, "$1 not"],
  [/\b(what|where|how|who|that|there|it)'s\b/g, "$1 is"], [/\by'?all\b/g, "you"],
  [/\b(look|looking|search|searching) 4\b/g, "$1 for"], [/\b(want|like|looking|need) 2\b/g, "$1 to"],
  [/\bu\b/g, "you"], [/\bur\b/g, "your"], [/\br u\b/g, "are you"], [/\b(pls|plz)\b/g, "please"], [/\b(thx|ty|cheers)\b/g, "thanks"],
  [/\bhalf a (million|mil)\b/g, "500k"], [/\bfhb\b/g, "first home buyer"], [/\bfirst[- ]time\b/g, "first"], [/\b(ip|invest prop)\b/g, "investment property"],
  [/\binv\b/g, "investment"], [/\bbrissie\b/g, "brisbane"], [/\bmelb\b/g, "melbourne"], [/\bsyd\b/g, "sydney"],
];

const SPELLING: Record<string, string> = {
  invesment: "investment", investement: "investment", investmant: "investment", invetment: "investment", ivestment: "investment",
  invset: "invest", inves: "invest", investmen: "investment", propery: "property", proprety: "property", propert: "property",
  porperty: "property", proeprty: "property", renovaton: "renovation", renovatoin: "renovation", renevation: "renovation",
  subdivison: "subdivision", subdivsion: "subdivision", subdevision: "subdivision", developement: "development",
  devlopment: "development", occupany: "occupancy", occupency: "occupancy", brisban: "brisbane", brisbain: "brisbane",
  melborne: "melbourne", melbourn: "melbourne", sydny: "sydney", adelide: "adelaide", queesland: "queensland",
  queenland: "queensland", buget: "budget", budjet: "budget", fianance: "finance", finanace: "finance",
  aproval: "approval", approvel: "approval", consulation: "consultation", consultaion: "consultation", morgage: "mortgage",
  famly: "family", familly: "family", hous: "house", bying: "buying", byuing: "buying",
};

/** Long, distinctive words that may be repaired when one letter off. */
const VOCAB = [
  "investment", "investor", "property", "renovation", "subdivision", "development", "occupancy", "consultation",
  "brisbane", "melbourne", "adelaide", "queensland", "approval", "finance", "apartment", "townhouse", "diligence",
];

/** True when a can become b with one insertion, deletion, substitution or adjacent swap. */
export function oneEditApart(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (x: number, y: number) => a.slice(x) === b.slice(y);
  return rest(i + 1, i + 1) || rest(i + 1, i) || rest(i, i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(i + 2, i + 2));
}

export function normalise(input: string): string {
  let s = input.normalize("NFKC").toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-");
  s = s.replace(/([!?.,])\1+/g, "$1").replace(/\s+/g, " ").trim();
  for (const [re, to] of PHRASES) s = s.replace(re, to);
  // Keep $, digits and the decimal points / thousands separators inside numbers.
  s = s.replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/[^a-z0-9$.\-/' ]+/g, " ").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
  return s
    .split(" ")
    .map((w) => {
      if (SPELLING[w]) return SPELLING[w];
      if (w.length >= 7 && /^[a-z]+$/.test(w) && !VOCAB.includes(w) && !VOCAB.includes(w.replace(/s$/, ""))) {
        const hit = VOCAB.find((v) => v.length >= 7 && oneEditApart(w, v));
        if (hit) return hit;
      }
      return w;
    })
    .join(" ");
}
