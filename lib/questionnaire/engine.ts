import { BUDGET, FINANCE, GOAL_HOME, GOAL_OTHER, LOCATION, PURPOSE, QUESTIONS, SUPPORT, TIMING, BRIEF_TITLE, COMPLETION_LINES } from "./content";
import type { Answers, QAction, QKey, QOption, QState } from "./types";

/**
 * Deterministic questionnaire engine (pure functions). It only records what the visitor chose.
 * It never scores, qualifies or makes eligibility, credit or investment decisions.
 */

export const TOTAL = QUESTIONS.length; // 7

export const initialState = (): QState => ({ step: 0, answers: {}, view: "question", returnToBrief: false });

const SIMPLE: Partial<Record<QKey, QOption[]>> = {
  purpose: PURPOSE, budget: BUDGET, location: LOCATION, finance: FINANCE, timing: TIMING, support: SUPPORT,
};

/** Q4 branch: home buyers see home priorities; everyone else (including "not answered yet") sees investor-style priorities. */
export const goalBranch = (purpose?: string): "home" | "other" => (purpose === "home" ? "home" : "other");

export function optionsFor(key: QKey, answers: Answers): QOption[] {
  if (key === "goal") return goalBranch(answers.purpose) === "home" ? GOAL_HOME : GOAL_OTHER;
  return SIMPLE[key] ?? [];
}

const isValid = (key: QKey, code: string, answers: Answers) => optionsFor(key, answers).some((o) => o.code === code);

export function labelFor(key: QKey, code: string | undefined, answers: Answers): string | undefined {
  if (!code) return undefined;
  return optionsFor(key, answers).find((o) => o.code === code)?.label;
}

export const answeredCount = (a: Answers) => QUESTIONS.filter((q) => a[q.key] !== undefined).length;
export const isComplete = (a: Answers) => answeredCount(a) === TOTAL;
export const firstUnanswered = (a: Answers) => {
  const i = QUESTIONS.findIndex((q) => a[q.key] === undefined);
  return i === -1 ? TOTAL - 1 : i;
};

/** 0 to 100. Reaches 100 only when every question has an answer. */
export const progressPercent = (s: QState) => Math.round((answeredCount(s.answers) / TOTAL) * 100);

export function reduce(state: QState, action: QAction): QState {
  switch (action.type) {
    case "reset":
      return initialState();

    case "answer": {
      if (state.view !== "question") return state;
      const q = QUESTIONS[state.step];
      if (!q || !isValid(q.key, action.code, state.answers)) return state; // invalid option: ignore
      const answers: Answers = { ...state.answers, [q.key]: action.code };
      // Changing the purpose can change the Q4 option set: drop an incompatible Q4 answer.
      if (q.key === "purpose" && answers.goal && !isValid("goal", answers.goal, answers)) delete answers.goal;
      if (state.returnToBrief || state.step === TOTAL - 1) return { ...state, answers, view: "brief", returnToBrief: false };
      return { ...state, answers, step: state.step + 1 };
    }

    case "back": {
      if (state.view === "brief") return { ...state, view: "question", returnToBrief: false };
      if (state.returnToBrief) return { ...state, view: "brief", returnToBrief: false };
      return state.step > 0 ? { ...state, step: state.step - 1 } : state;
    }

    case "edit": {
      const i = QUESTIONS.findIndex((q) => q.key === action.key);
      return i === -1 ? state : { ...state, step: i, view: "question", returnToBrief: true };
    }

    case "viewBrief":
      return answeredCount(state.answers) === 0 ? state : { ...state, view: "brief", returnToBrief: false };

    case "resume":
      return { ...state, view: "question", step: firstUnanswered(state.answers), returnToBrief: false };
  }
}

export type BriefLine = { key: QKey; label: string; value: string };

/** Answered items only, in question order. */
export function briefLines(answers: Answers): BriefLine[] {
  const out: BriefLine[] = [];
  for (const q of QUESTIONS) {
    const value = labelFor(q.key, answers[q.key], answers);
    if (value) out.push({ key: q.key, label: q.briefLabel, value });
  }
  return out;
}

/** Plain text for "Copy my buyer brief": labels and the visitor's selected answers only. */
export function briefText(answers: Answers): string {
  const lines = briefLines(answers);
  if (!lines.length) return "";
  return [BRIEF_TITLE, ...lines.map((l) => `${l.label}: ${l.value}`)].join("\n");
}

export function completionLine(answers: Answers): string {
  if (answers.purpose === "investment") return COMPLETION_LINES.investment;
  if (answers.purpose === "home") return COMPLETION_LINES.home;
  return COMPLETION_LINES.other;
}
