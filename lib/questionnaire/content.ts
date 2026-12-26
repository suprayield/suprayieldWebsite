import { FEES_LINE, OBLIGATION_LINE } from "../business";
import type { QOption, QuestionDef } from "./types";

/** Question wording and allowed values (specification section 5.1). Codes are stored; labels are display only. */

export const QUESTIONS: QuestionDef[] = [
  { key: "purpose", prompt: "Welcome! What are you looking to buy?", briefLabel: "Purpose" },
  { key: "budget", prompt: "What purchase price range are you considering?", hint: "A rough range is fine. All amounts are in AUD.", briefLabel: "Budget" },
  { key: "location", prompt: "Which Australian state or territory are you considering?", briefLabel: "Location", grid: true },
  { key: "goal", prompt: "What outcome matters most to you?", briefLabel: "Priority" },
  { key: "finance", prompt: "How are you feeling about finance?", hint: "No documents or account details are needed.", briefLabel: "Finance" },
  { key: "timing", prompt: "When would you ideally like to buy?", briefLabel: "Timing" },
  { key: "support", prompt: "What would you most like me to help with?", briefLabel: "Help needed" },
];

export const PURPOSE: QOption[] = [
  { code: "investment", label: "An investment property" },
  { code: "home", label: "A home to live in" },
  { code: "first_property", label: "My first property, still deciding" },
  { code: "renovation_development", label: "A renovation or development opportunity" },
];

export const BUDGET: QOption[] = [
  { code: "under_500k", label: "Under $500k" },
  { code: "500k_750k", label: "$500k–$750k" },
  { code: "750k_1m", label: "$750k–$1m" },
  { code: "1m_1_5m", label: "$1m–$1.5m" },
  { code: "above_1_5m", label: "Above $1.5m" },
  { code: "not_sure", label: "Not sure yet" },
];

export const LOCATION: QOption[] = [
  { code: "nsw", label: "New South Wales (NSW)" },
  { code: "vic", label: "Victoria (VIC)" },
  { code: "qld", label: "Queensland (QLD)" },
  { code: "wa", label: "Western Australia (WA)" },
  { code: "sa", label: "South Australia (SA)" },
  { code: "tas", label: "Tasmania (TAS)" },
  { code: "act", label: "Australian Capital Territory (ACT)" },
  { code: "nt", label: "Northern Territory (NT)" },
  { code: "anywhere", label: "Anywhere in Australia / open to recommendations" },
];

/** Q4 differs for home buyers (purpose = home) and everyone else. */
export const GOAL_HOME: QOption[] = [
  { code: "lifestyle_location", label: "Lifestyle and location" },
  { code: "right_home", label: "Finding the right home" },
  { code: "best_price", label: "Best purchase price" },
  { code: "future_potential", label: "A home with future potential" },
];
export const GOAL_OTHER: QOption[] = [
  { code: "rental_income", label: "Strong rental income" },
  { code: "long_term_growth", label: "Long-term growth" },
  { code: "value_add", label: "Value-add or renovation potential" },
  { code: "cashflow_growth_balance", label: "A balance of cash flow and growth" },
  { code: "help_me_work_out", label: "Help me work it out" },
];

export const FINANCE: QOption[] = [
  { code: "pre_approved", label: "Pre-approved" },
  { code: "cash_buyer", label: "Cash buyer" },
  { code: "speaking_broker_bank", label: "Speaking with a broker or bank" },
  { code: "not_started", label: "Haven't started yet" },
  { code: "discuss_on_call", label: "Prefer to discuss on the call" },
];

export const TIMING: QOption[] = [
  { code: "asap", label: "As soon as possible" },
  { code: "1_3_months", label: "Within 1–3 months" },
  { code: "3_6_months", label: "Within 3–6 months" },
  { code: "6_plus_months", label: "In 6+ months" },
  { code: "just_exploring", label: "Just exploring" },
];

export const SUPPORT: QOption[] = [
  { code: "find_property", label: "Finding the right property" },
  { code: "evaluate_found", label: "Evaluating a property I've found" },
  { code: "due_diligence_negotiation", label: "Due diligence and negotiation" },
  { code: "full_process", label: "The full buying process" },
  { code: "understand_options", label: "Understanding my options first" },
];

export const COMPLETION_HEADLINE = "Let's book a call with Supra Mitra.";
export const COMPLETION_LINES = {
  investment: "We can talk through your investment goals, budget and possible opportunities.",
  home: "We can talk through your ideal home and what to look for.",
  other: "We can talk through your goals and the best next steps.",
};
export const NO_OBLIGATION = `${OBLIGATION_LINE} ${FEES_LINE}`;
export const BRIEF_TITLE = "SupraYield buyer brief";
