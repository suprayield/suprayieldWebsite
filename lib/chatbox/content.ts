import type { ChatNode, ChatOption, ChatTree } from "./types";

/**
 * All wording and branching for the chatbox. To extend the conversation, add nodes here.
 * No LLM, no network: every reply below is fixed text.
 */

export const CALENDLY_FALLBACK_URL = "https://calendly.com/suprayield/suprayield-property-consultation";
export const PROPERTY_INFO_HREF = "/property-intelligence";

export const WELCOME =
  "Hi! Welcome to SupraYield. I can help you understand how we may assist with your property goals. What are you looking to do?";

// ---------------------------------------------------------------------------
// Reusable question builders. Each takes the id of the node that follows it, so
// the same question can sit on several paths without sharing a destination.
// ---------------------------------------------------------------------------

const opts = (items: [string, string][], next?: string): ChatOption[] =>
  items.map(([id, label]) => ({ id, label, ...(next ? { next } : {}) }));

const stateQ = (id: string, next: string, text = "Which Australian state or territory are you considering?"): ChatNode => ({
  id, kind: "question", text, summaryLabel: "Location", next,
  options: opts([
    ["nsw", "New South Wales (NSW)"], ["vic", "Victoria (VIC)"], ["qld", "Queensland (QLD)"],
    ["wa", "Western Australia (WA)"], ["sa", "South Australia (SA)"], ["tas", "Tasmania (TAS)"],
    ["act", "Australian Capital Territory (ACT)"], ["nt", "Northern Territory (NT)"],
    ["anywhere", "Anywhere in Australia"],
  ]),
});

const budgetQ = (id: string, next: string): ChatNode => ({
  id, kind: "question", text: "What is your approximate purchase budget? A rough range is fine.", summaryLabel: "Budget", next,
  options: opts([
    ["u500", "Under $500k"], ["500_750", "$500k–$750k"], ["750_1m", "$750k–$1m"],
    ["1m_1_5m", "$1m–$1.5m"], ["o1_5m", "Above $1.5m"], ["unsure", "Not sure yet"],
  ]),
});

const timingQ = (id: string, next: string): ChatNode => ({
  id, kind: "question", text: "When are you planning to buy?", summaryLabel: "Timing", next,
  options: opts([
    ["asap", "As soon as possible"], ["1_3", "Within 1–3 months"], ["3_6", "Within 3–6 months"],
    ["6plus", "In 6+ months"], ["exploring", "Just exploring"],
  ]),
});

// ---------------------------------------------------------------------------
// FAQ library (section 7 of the specification). Nothing here states a price,
// credential, guarantee or state-by-state licence. Scope and fees are confirmed
// by Supra in a consultation.
// ---------------------------------------------------------------------------

const FAQ_FOLLOWUP: ChatOption[] = [
  { id: "more", label: "Ask another question", next: "faq_menu" },
  { id: "book", label: "Book a consultation with Supra", action: "book" },
  { id: "start", label: "Start the guided questions", action: "restart" },
];

const faq = (id: string, question: string, text: string): ChatNode => ({
  id: `faq_${id}`, kind: "info", text, options: FAQ_FOLLOWUP, summaryLabel: undefined,
});

export const FAQ_ITEMS: { id: string; question: string; answer: string }[] = [
  {
    id: "what",
    question: "What does SupraYield do?",
    answer:
      "SupraYield is a property buying and investment-focused service led by Supra Mitra. It helps buyers look beyond the listing: understand the numbers, uncover value, such as renovation, dual-occupancy or subdivision potential where the numbers and approvals support it, and make a more informed decision.\n\nThis chat gives general information only. It is not financial, legal or tax advice, and property outcomes are never guaranteed.",
  },
  {
    id: "agent",
    question: "How does a buyer's agent help?",
    answer:
      "A buyer's agent works for the buyer, not the seller. That can include defining your brief, shortlisting properties, comparing sales and rental evidence, coordinating due diligence and supporting negotiation within an agreed scope. The final decision always stays with you.\n\nThe exact services SupraYield provides are discussed with Supra in a consultation.",
  },
  {
    id: "investment",
    question: "Does SupraYield help with investment properties?",
    answer:
      "Yes. Investment-led thinking is a core focus: separating rental yield from real cash flow, looking at growth and value-add potential, and testing the numbers before an offer. Strong yield does not guarantee positive cash flow, and no return or growth is guaranteed.",
  },
  {
    id: "interstate",
    question: "Can SupraYield help with interstate purchases?",
    answer:
      "SupraYield's search is Australia-wide and shaped by your goals rather than a set city. Remote buying can use inspections, local evidence and online communication.\n\nWhich states and territories Supra can act in depends on licensing and local arrangements, so please confirm your state on a consultation call.",
  },
  {
    id: "evaluate",
    question: "Can you evaluate a property I have already found?",
    answer:
      "That is something to raise with Supra. Bring the listing and your objectives to a consultation and discuss the proposed assessment: comparable sales, rental evidence, improvement opportunities and due diligence needs.",
  },
  {
    id: "consult",
    question: "How does the consultation work?",
    answer:
      "You choose a time in Calendly and have an introductory call with Supra to talk through your goals, budget, timing and whether SupraYield is a good fit. There is no obligation to proceed.\n\nA booking is only confirmed once Calendly confirms it by email.",
  },
  {
    id: "fees",
    question: "What are the service fees?",
    answer:
      "Fees depend on the scope of work, from assessing a property you have already found through to full acquisition support. I can't quote a price here. Fees are discussed with Supra and agreed before any work begins.",
  },
];

// ---------------------------------------------------------------------------
// The decision tree
// ---------------------------------------------------------------------------

const nodeList: ChatNode[] = [
  {
    id: "start", kind: "question", text: WELCOME, summaryLabel: "Looking to",
    options: [
      { id: "investment", label: "Buy an investment property", next: "inv_priority" },
      { id: "home", label: "Buy a home to live in", next: "home_state" },
      { id: "reno", label: "Find a property with renovation or value-add potential", next: "reno_kind" },
      { id: "evaluate", label: "I already found a property and need help evaluating it", next: "eval_found" },
      { id: "unsure", label: "I'm not sure yet. I need guidance", next: "unsure_interest" },
    ],
  },

  // --- Investment -----------------------------------------------------------
  {
    id: "inv_priority", kind: "question", text: "What matters most to you in an investment property?", summaryLabel: "Priority", next: "inv_state",
    options: opts([["rental", "Rental income"], ["growth", "Capital growth"], ["balance", "A balance of both"], ["help", "Help me work it out"]]),
  },
  stateQ("inv_state", "inv_budget"),
  budgetQ("inv_budget", "inv_timing"),
  timingQ("inv_timing", "summary"),

  // --- Home buyer -----------------------------------------------------------
  stateQ("home_state", "home_type"),
  {
    id: "home_type", kind: "question", text: "What type of home are you looking for?", summaryLabel: "Home type", next: "home_budget",
    options: opts([["house", "House"], ["unit", "Apartment or unit"], ["townhouse", "Townhouse"], ["unsure", "Not sure yet"]]),
  },
  budgetQ("home_budget", "home_timing"),
  timingQ("home_timing", "summary"),

  // --- Renovation / value-add ----------------------------------------------
  {
    id: "reno_kind", kind: "question", text: "What are you looking for?", summaryLabel: "Looking for", next: "reno_state",
    options: opts([["project", "A renovation project"], ["potential", "An existing property with improvement potential"], ["unsure", "Not sure yet"]]),
  },
  stateQ("reno_state", "reno_budget"),
  budgetQ("reno_budget", "reno_timing"),
  timingQ("reno_timing", "summary"),

  // --- Property evaluation --------------------------------------------------
  {
    id: "eval_found", kind: "question", text: "Have you already identified a property?", summaryLabel: "Property identified",
    options: [
      { id: "yes", label: "Yes, I have a specific property", next: "eval_state" },
      { id: "few", label: "I have a few shortlisted", next: "eval_state" },
      { id: "no", label: "Not yet, I'm still looking", next: "eval_notyet" },
    ],
  },
  {
    // Conditional branch: no property yet, so route into the matching "find" path.
    id: "eval_notyet", kind: "question", text: "No problem. Which best describes what you want to find?",
    options: [
      { id: "investment", label: "An investment property", next: "inv_priority" },
      { id: "home", label: "A home to live in", next: "home_state" },
      { id: "reno", label: "A renovation or value-add property", next: "reno_kind" },
    ],
  },
  stateQ("eval_state", "eval_help", "Which state or territory is the property in?"),
  {
    id: "eval_help", kind: "question", text: "What kind of evaluation or assistance do you need?", summaryLabel: "Help needed", next: "summary",
    options: opts([
      ["price", "Is the price reasonable? Comparable sales"],
      ["rent", "Rental income and cash-flow potential"],
      ["improve", "Renovation or value-add potential"],
      ["dd", "Due diligence and negotiation"],
      ["full", "Help with the full buying process"],
      ["discuss", "I'd prefer to discuss it on a call"],
    ]),
  },

  // --- Unsure ----------------------------------------------------------------
  {
    id: "unsure_interest", kind: "question", text: "No worries. What are you most interested in?",
    options: [
      { id: "income", label: "Building rental income or long-term wealth", next: "inv_priority" },
      { id: "home", label: "Finding a home to live in", next: "home_state" },
      { id: "improve", label: "Finding a property I can improve", next: "reno_kind" },
      { id: "check", label: "Getting a property I've found checked", next: "eval_found" },
      { id: "how", label: "Understanding how a buyer's agent helps", next: "faq_agent" },
    ],
  },

  // --- FAQ ------------------------------------------------------------------
  {
    id: "faq_menu", kind: "question", text: "Which question can I answer?",
    options: [
      ...FAQ_ITEMS.map((f) => ({ id: f.id, label: f.question, next: `faq_${f.id}` })),
    ],
  },
  ...FAQ_ITEMS.map((f) => faq(f.id, f.question, f.answer)),

  // --- End of every guided path -------------------------------------------
  {
    id: "summary", kind: "summary",
    text: "Thanks, that's everything I need. Here's a summary of what you told me:",
    options: [
      { id: "book", label: "Book a consultation with Supra", action: "book" },
      { id: "explore", label: "Explore property information", href: PROPERTY_INFO_HREF },
      { id: "restart", label: "Start again", action: "restart" },
    ],
  },
];

export const CHAT_TREE: ChatTree = {
  startId: "start",
  faqMenuId: "faq_menu",
  nodes: Object.fromEntries(nodeList.map((n) => [n.id, n])),
};

/** Fixed notes shown with the summary. */
export const SUMMARY_NOTES = [
  "This summary stays in your browser. It isn't sent anywhere.",
  "Nothing is booked until Calendly confirms your time by email.",
];

export const FAQ_MENU_LABEL = "Common questions";
