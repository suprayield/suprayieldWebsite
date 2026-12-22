export type QKey = "purpose" | "budget" | "location" | "goal" | "finance" | "timing" | "support";
export type Answers = Partial<Record<QKey, string>>;
export type QOption = { code: string; label: string };

export type QuestionDef = {
  key: QKey;
  /** Conversational prompt shown above the options. */
  prompt: string;
  /** Optional helper line. */
  hint?: string;
  /** Label used in the buyer brief. */
  briefLabel: string;
  /** Use a two-column grid (state/territory). */
  grid?: boolean;
};

export type QState = {
  /** Index 0..6 of the question being shown (or last shown, when viewing the brief). */
  step: number;
  answers: Answers;
  view: "question" | "brief";
  /** True when a question is being edited from the brief: answering returns to the brief. */
  returnToBrief: boolean;
};

export type QAction =
  | { type: "answer"; code: string }
  | { type: "back" }
  | { type: "reset" }
  | { type: "edit"; key: QKey }
  | { type: "viewBrief" }
  | { type: "resume" };
