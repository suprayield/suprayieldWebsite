/**
 * Supra conversation engine: pure, deterministic functions. No network, storage, AI or randomness.
 * Visitor text is only ever matched against rules and shown back as plain text.
 */
import { extractAll } from "./extract";
import { ABUSE, DISTRESS, INJECTION, OUT_OF_SCOPE, PERSONAL, isQuestion, scoreIntents, type IntentId } from "./intents";
import { JOURNEYS, SLOT_LABELS, chipsFor, nextSlot, question } from "./journeys";
import { KNOWLEDGE, fallback } from "./knowledge/index";
import { normalise } from "./normalise";
import type { Chip, JourneyId, Message, Recognition, SlotKey, Slots, Snapshot, State, SummaryRow } from "./types";

export const MAX_INPUT = 500;
const MAX_HISTORY = 30;

export const OPENING =
  "Hello, I'm Supra. I can help you explore property opportunities, understand the buying process, and find the right next step.\n\nWhat brings you here today?";

export const STARTER_CHIPS: Chip[] = [
  { label: "I'm looking to invest." },
  { label: "I'm buying my first home." },
  { label: "I'm looking for a family home." },
  { label: "I want to understand property opportunities." },
  { label: "I already own property." },
  { label: "I have a question." },
];

const TOPIC_CHIPS: Chip[] = [
  { label: "How does buying work?" },
  { label: "What should I check before buying?" },
  { label: "How does a buyer's agent help?" },
  { label: "What are your fees?" },
];
const PURPOSE_CHIPS: Chip[] = [{ label: "I want to invest" }, { label: "A home to live in" }, { label: "Development potential" }];
const BOOK: Chip = { label: "Book a consultation", action: "book" };

export function initialState(): State {
  return {
    messages: [{ id: 0, role: "bot", text: OPENING }],
    journey: null, slots: {}, asked: null, intent: null, previousIntent: null,
    misses: 0, done: false, chips: STARTER_CHIPS, recognition: "recognised", history: [],
  };
}

export function back(state: State): State {
  const prev = state.history[state.history.length - 1];
  return prev ? { ...prev, history: state.history.slice(0, -1) } : state;
}

/** Removes characters that have no place in chat text and caps the length. */
export const clean = (text: string) => text.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_INPUT);

export function summaryRows(journey: JourneyId, slots: Slots): SummaryRow[] {
  const keys = new Set<SlotKey>([...JOURNEYS[journey].slots, ...(Object.keys(slots) as SlotKey[])]);
  return [...keys].filter((k) => slots[k]).map((k) => ({ key: k, label: SLOT_LABELS[k], value: slots[k]! }));
}

/** Which journey does this message point to? "clarify" when two conflict. */
function journeyFor(scores: Partial<Record<IntentId, number>>, ask: boolean, current: JourneyId | null): JourneyId | "clarify" | undefined {
  const has = (i: IntentId) => (scores[i] ?? 0) >= 3;
  // "Is there a first home owner grant?" is a question about grants, not the start of a journey.
  if (ask && has("grants")) return undefined;
  if (has("selling") || has("renting") || (ask && has("advice"))) return undefined;
  if (has("existingOwner")) return "existingOwner";
  const home = has("familyHome") ? "family" : has("firstHome") ? "firstHome" : has("ownerOccupier") ? "homeBuyer" : undefined;
  if (home && has("investment")) return "clarify";
  if (home) return home;
  const statedValueAdd = !ask && (has("renovation") || has("subdivision") || has("dualOccupancy") || has("development"));
  // An existing owner talking about investing is describing their objective, not starting over.
  if (has("investment")) return current === "existingOwner" ? undefined : "investor";
  // Adding value is part of an existing journey, not a reason to leave it.
  if (statedValueAdd && !current) return "valueAdd";
  return undefined;
}

/** Informational topics, most specific first. */
const TOPICS: IntentId[] = [
  "identity", "privacy", "noGuarantee", "saleMethod", "licensing", "obligation", "fees", "coverage", "aftercare", "auctionPrep", "auction", "shortlist", "compare", "search", "negotiation", "booking", "selling", "renting", "timeline", "grants", "returns", "marketData", "listings", "evaluation", "overseas", "fees", "contact",
  "advice", "dueDiligence", "buyingCosts", "subdivision", "dualOccupancy", "rezoning", "offMarket", "development", "renovation",
  "interstate", "finance", "about", "advocacy", "consultation", "process", "research", "location", "budget", "goals", "services",
];

const YES = /^(yes|yep|yeah|yup|sure|correct|it is|definitely|i am|ok|okay)\b/;
const JUST_YES = /^(yes|yep|yeah|yup|sure|ok|okay|i do|there are)$/;
const NO = /^(no|nope|nah|not yet|not really|not for now|not a priority)\b/;
const UNSURE = /^(not sure( yet)?|unsure|no idea|i do not know|dunno|idk|skip( this)?|pass|prefer (not to say|to discuss)|either|any|anything|whatever|maybe( later)?|flexible|no preference)$/;
const WHY = /^(why( do you (need|want|ask)( to know)?( that)?)?|what do you mean( by that)?|no idea what you mean|i do not (understand|get it)|huh|meaning)$/;
const FREE_TEXT: SlotKey[] = ["household", "priorities", "concerns", "reason", "objective"];

/** Interprets a reply to the question currently on screen. */
function answerFor(slot: SlotKey, raw: string, n: string, found: Slots, question_: boolean, known: boolean): string | undefined {
  if (UNSURE.test(n)) return /discuss/.test(n) ? "Prefer to discuss" : "Not sure yet";
  if (slot === "firstHome") return YES.test(n) ? "Yes" : NO.test(n) ? "No" : found.firstHome;
  if (slot === "valueAdd") return found.valueAdd ?? (YES.test(n) ? "Open to value-add ideas" : NO.test(n) ? "Not a priority" : undefined);
  if (slot === "finance") return found.finance ?? (/\bcash\b/.test(n) && !question_ ? "Cash buyer" : /^(yes|yep)\b/.test(n) ? "Pre-approved" : NO.test(n) ? "Not started yet" : undefined);
  if (slot === "goal") return found.goal;
  if (slot === "objective" && !question_) {
    if (/\binvest/.test(n)) return "Investment";
    if (/\b(lifestyle|live in|upsize|downsize)\b/.test(n)) return "Lifestyle";
  }
  if (FREE_TEXT.includes(slot)) {
    // Keep the visitor's own words, unless they asked something or said something unrelated.
    const text = !question_ && !known && /[a-z]{2}/.test(n) && !OUT_OF_SCOPE.test(n) ? raw.slice(0, 120) : undefined;
    return text ?? (slot === "household" ? found.household : undefined);
  }
  return found[slot];
}

const existingOwnerObjective = (journey: JourneyId | null, scores: Partial<Record<IntentId, number>>) =>
  journey === "existingOwner" && !!scores.investment;

type Reply = Omit<Message, "id" | "role">;

export function respond(state: State, input: string, forced?: Pick<Chip, "slot" | "value">): State {
  const raw = clean(input);
  if (!raw) return state;
  const n = normalise(raw);

  if (/^(start (again|over)|restart|reset|clear( (chat|conversation))?)$/.test(n)) return initialState();
  if (/^(go back|back|undo|previous( question)?)$/.test(n)) return back(state);

  const { history, ...snapshot } = state;
  let { journey, slots, asked, misses, done } = state;
  slots = { ...slots };
  const replies: Reply[] = [];
  let chips: Chip[] | undefined;
  let recognition: Recognition = "recognised";
  let intent: string | null = state.intent;

  const commit = (): State => {
    let id = state.messages[state.messages.length - 1].id;
    const messages: Message[] = [
      ...state.messages,
      { id: ++id, role: "user", text: raw },
      ...replies.map((r) => ({ id: ++id, role: "bot" as const, ...r })),
    ];
    return {
      messages, journey, slots, asked, intent,
      previousIntent: intent === state.intent ? state.previousIntent : state.intent,
      misses, done, recognition,
      chips: chips ?? (asked ? chipsFor(asked) : done ? [BOOK, { label: "What happens on the call?" }, { label: "Start again", action: "restart" }] : journey ? TOPIC_CHIPS : STARTER_CHIPS),
      history: [...history, snapshot as Snapshot].slice(-MAX_HISTORY),
    };
  };
  const special = (text: string, extra: Partial<Reply> = {}) => {
    replies.push({ text, ...extra });
    if (asked) replies.push({ text: `When you're ready: ${question(asked, journey!)}` });
    return commit();
  };

  // 1. Messages that are handled on their own and never stored as answers.
  if (DISTRESS.test(n)) { intent = "distress"; asked = null; chips = []; return special(fallback.distress); }
  if (INJECTION.test(raw) || INJECTION.test(n)) { intent = "injection"; recognition = "unsupported"; return special(fallback.injection); }
  if (PERSONAL.test(raw)) { intent = "personal"; recognition = "partial"; return special(fallback.personal, { cta: true }); }
  if (ABUSE.test(n)) { intent = "abuse"; recognition = "unsupported"; return special(fallback.abuse, { cta: true }); }

  if (asked && WHY.test(n)) { intent = "explain"; misses = 0; replies.push({ text: `${fallback.whyAsk} ${question(asked, journey!)}` }); return commit(); }
  if (/^(stop|no more questions|enough|never ?mind|cancel)$/.test(n)) {
    intent = "stop"; asked = null; misses = 0; chips = TOPIC_CHIPS;
    replies.push({ text: fallback.stopped });
    return commit();
  }
  if (!asked && JUST_YES.test(n)) { intent = "acknowledge"; misses = 0; replies.push({ text: fallback.acknowledge }); return commit(); }

  // 2. Read the message.
  const scores = forced?.slot ? {} : scoreIntents(n);
  const ask = isQuestion(raw, n);
  const found: Slots = forced?.slot ? { [forced.slot]: forced.value } : extractAll(n, asked);
  const correcting = /\b(actually|instead|i meant|make (it|that)|change|correction|rather|not .{1,20} but)\b/.test(n);
  const offTopic = !forced?.slot && OUT_OF_SCOPE.test(n);
  const top = (Object.keys(scores) as IntentId[]).sort((a, b) => scores[b]! - scores[a]!)[0];

  // 3. Off-topic with nothing property-related in it.
  const smalltalk = ["greeting", "thanks", "goodbye", "help"].includes(top ?? "");
  const propertyIntent = top !== undefined && !smalltalk;
  const propertyWords = /\b(property|properties|house|home|invest\w*|buy\w*|apartment|unit|suburb|rent\w*|mortgage)\b/.test(n);
  if (offTopic && (!propertyIntent || ["location", "process", "research"].includes(top!)) && !propertyWords) {
    misses += 1;
    intent = "outOfScope";
    recognition = "unsupported";
    replies.push({ text: fallback.outOfScope, cta: misses > 1 });
    if (asked) replies.push({ text: `When you're ready: ${question(asked, journey!)}` });
    else chips = [{ label: "Tell me about investment properties" }, { label: "I'm buying a home" }, { label: "How does SupraYield work?" }];
    return commit();
  }

  // 4. Choose or switch journey.
  // While an owner is explaining why they're buying, "upsize" or "invest" is the answer, not a new journey.
  const explaining = journey === "existingOwner" && (asked === "reason" || asked === "objective");
  const target = forced?.slot || explaining ? undefined : journeyFor(scores, ask, journey);
  const fillsAsked = asked ? (forced?.slot === asked ? forced.value : answerFor(asked, raw, n, found, ask, !!target || TOPICS.some((t) => (scores[t] ?? 0) >= 3))) : undefined;
  // A reply that answers the current question stays in this journey ("investment" as an objective, say).
  const switching = !!target && target !== "clarify" && target !== journey && !(asked && fillsAsked && !correcting && !/\bi (want|am|would)\b/.test(n));

  if (target === "clarify" && !journey) {
    intent = "clarify"; recognition = "ambiguous"; misses = 0;
    for (const [k, v] of Object.entries(found)) if (k !== "goal") slots[k as SlotKey] = v;
    chips = [{ label: "I want to invest" }, { label: "A home to live in" }];
    replies.push({ text: fallback.clarifyMixed });
    return commit();
  }

  // 5. Store what we learned.
  const updated: string[] = [];
  const store = (k: SlotKey, v: string) => {
    if (slots[k] && slots[k] !== v) updated.push(`${SLOT_LABELS[k].toLowerCase()} to ${v}`);
    slots[k] = v;
  };
  let answered = false;
  if (asked && fillsAsked && !switching) { store(asked, fillsAsked); answered = true; asked = null; }
  if (forced?.slot && forced.value) { if (!answered) { store(forced.slot, forced.value); answered = true; if (asked === forced.slot) asked = null; } }
  else {
    for (const [k, v] of Object.entries(found) as [SlotKey, string][]) {
      if (answered && slots[k] !== undefined) continue;
      // A question such as "what about Perth?" is not a change of answer.
      if (slots[k] !== undefined && ask && !correcting) continue;
      store(k, v);
    }
  }

  if (switching) {
    const next = target as JourneyId;
    journey = next;
    done = false;
    asked = null;
    if (next === "firstHome") slots.firstHome ??= "Yes";
    if (next !== "investor" && next !== "valueAdd") delete slots.goal;
  }

  // 6. Informational answer, if the message asks for one.
  const topic = TOPICS.find((t) => (scores[t] ?? 0) >= 3 && KNOWLEDGE[t]);
  const statedValueAdd = !ask && (switching || answered) && topic && ["renovation", "subdivision", "dualOccupancy", "development"].includes(topic);
  const statedFact = !ask && (answered || Object.keys(found).length > 0) && topic && ["finance", "budget", "location", "goals", "process", "interstate"].includes(topic);
  const statedIntent = !ask && switching && topic && ["goals", "location", "budget", "finance", "services", "process"].includes(topic);
  let informed = false;
  if (topic && !statedValueAdd && !statedFact && !statedIntent) {
    const e = KNOWLEDGE[topic];
    const known = e.recap ? [slots.location, slots.budget, slots.propertyType].filter(Boolean).join(", ") : "";
    replies.push({ text: known ? `${e.text}\n\nFrom what you've told me so far: ${known}.` : e.text, cta: e.cta, link: e.link });
    if (e.chips) chips = e.chips;
    intent = topic;
    informed = true;
  }

  const isUnclearOpportunity = !journey && !informed && (scores.opportunities ?? 0) > 0;
  if (isUnclearOpportunity) {
    intent = "opportunities"; recognition = "ambiguous"; misses = 0;
    replies.push({ text: fallback.clarifyOpportunities, link: { label: "See opportunity ideas", href: "/#opportunities" } });
    chips = PURPOSE_CHIPS;
    return commit();
  }
  if (!journey && !informed && (scores.buyUnclear ?? 0) > 0) {
    intent = "clarify"; recognition = "ambiguous"; misses = 0;
    replies.push({ text: fallback.clarifyPurpose });
    chips = PURPOSE_CHIPS;
    return commit();
  }

  if (existingOwnerObjective(journey, scores)) slots.objective ??= "Investment";

  // "Yes" to an open question: ask for the detail instead of saying we did not understand.
  if (asked && !answered && !informed && !switching && JUST_YES.test(n)) {
    misses = 0;
    replies.push({ text: `Great. Which would you pick, or how would you describe it? ${question(asked, journey!)}` });
    return commit();
  }

  // 7. Nothing matched at all.
  const learned = Object.keys(found).length > 0;
  if (!informed && !switching && !answered && !learned) {
    if (smalltalk) {
      misses = 0;
      intent = top!;
      const text = top === "greeting" ? "Hello. Tell me what you're hoping to buy, or ask me a property question."
        : top === "thanks" ? "You're welcome. Is there anything else about buying property I can help with?"
        : top === "goodbye" ? "All the best with your property plans. You can book a call whenever you're ready."
        : "Of course. Ask me about investing, buying a home, value-add ideas, due diligence, fees or booking.";
      replies.push({ text, cta: top === "goodbye" });
      if (asked) replies.push({ text: question(asked, journey!) });
      else chips = top === "greeting" ? STARTER_CHIPS : TOPIC_CHIPS;
      return commit();
    }
    misses += 1;
    intent = "unknown";
    recognition = "unsupported";
    replies.push(misses === 1 ? { text: fallback.unknownFirst } : { text: fallback.unknownAgain, cta: true });
    if (asked && misses === 1) replies.push({ text: `Or answer this: ${question(asked, journey!)} You can also say "skip".` });
    else chips = asked ? [...chipsFor(asked), BOOK] : TOPIC_CHIPS;
    return commit();
  }

  misses = 0;
  if (offTopic) { recognition = "partial"; replies.push({ text: fallback.mixedNote }); }

  // 8. Move the journey on.
  if (journey) {
    if (switching) intent = journey;
    const slot = nextSlot(journey, slots);
    const lead: string[] = [];
    if (switching) lead.push(JOURNEYS[journey].intro);
    else if (updated.length) lead.push(`Updated: ${updated.join(", ")}.`);
    else if (answered || (!informed && learned)) lead.push(answered ? "Understood." : "Thanks, noted.");

    const sideQuestion = informed && !switching && !answered && !updated.length;
    if (slot && !done && sideQuestion && state.messages.some((m) => m.text === `Back to your plans: ${question(slot, journey!)}`)) {
      asked = slot;
      chips = chipsFor(slot);
    } else if (slot && !done) {
      asked = slot;
      const prefix = informed && !switching && !answered ? "Back to your plans: " : lead.length ? `${lead.join(" ")} ` : "";
      replies.push({ text: prefix + question(slot, journey) });
      chips = undefined;
    } else if (!done || updated.length) {
      asked = null;
      done = true;
      replies.push({
        text: `${updated.length ? `Updated: ${updated.join(", ")}. ` : ""}Here's what you've told me. You can edit any line, and nothing is sent anywhere.`,
        summary: summaryRows(journey, slots),
        cta: true,
      });
      chips = undefined;
    } else if (!informed) {
      replies.push({ text: lead.join(" ") || "Thanks, noted.", cta: true });
    }
  } else if (!informed) {
    recognition = "ambiguous";
    replies.push({ text: `Thanks, I've noted that. ${fallback.clarifyPurpose}` });
    chips = PURPOSE_CHIPS;
  }

  return commit();
}

/** Returns to the starting suggestions without losing anything the visitor has told us. */
export function topics(state: State): State {
  const { history, ...snapshot } = state;
  const id = state.messages[state.messages.length - 1].id;
  return {
    ...state, asked: null, misses: 0, chips: STARTER_CHIPS,
    messages: [...state.messages, { id: id + 1, role: "bot", text: "Here are the main topics. Pick one, or type your own question." }],
    history: [...history, snapshot as Snapshot].slice(-MAX_HISTORY),
  };
}

/** Re-opens one answer from the summary. */
export function edit(state: State, key: SlotKey): State {
  if (!state.journey || !state.slots[key]) return state;
  const { history, ...snapshot } = state;
  const slots = { ...state.slots };
  delete slots[key];
  const id = state.messages[state.messages.length - 1].id;
  return {
    ...state, slots, asked: key, done: false, misses: 0, chips: chipsFor(key),
    messages: [...state.messages, { id: id + 1, role: "bot", text: `Sure, let's update that. ${question(key, state.journey)}` }],
    history: [...history, snapshot as Snapshot].slice(-MAX_HISTORY),
  };
}
