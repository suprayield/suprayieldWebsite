/**
 * Chatbox data model. Pure types: no imports, no runtime code.
 * Content lives in content.ts, the state machine in engine.ts, the UI in components/chatbox.
 */

export type ChatOption = {
  id: string;
  label: string;
  /** Node to go to. Omit when `action` or `href` is used. */
  next?: string;
  /** "book" opens the existing booking flow; "restart" clears the conversation. */
  action?: "book" | "restart";
  /** Internal link (opens in the same tab). */
  href?: string;
};

export type ChatNode = {
  id: string;
  /** question: pick an option. info: an answer plus follow-up options. summary: end of a path. */
  kind: "question" | "info" | "summary";
  /** Bot message. Blank lines (\n\n) separate paragraphs. */
  text: string;
  options: ChatOption[];
  /** If set, the visitor's answer to this node appears in the final summary under this label. */
  summaryLabel?: string;
  /** Default destination for every option that has no `next` of its own. */
  next?: string;
};

export type ChatTree = {
  startId: string;
  faqMenuId: string;
  nodes: Record<string, ChatNode>;
};

/** One answered step. `label` is stored so the transcript never depends on later content edits. */
export type TrailEntry = { from: string; optionId: string; label: string; to: string };

export type ChatState = { trail: TrailEntry[]; current: string };

export type ChatAction =
  | { type: "answer"; optionId: string }
  | { type: "back" }
  | { type: "restart" }
  | { type: "openFaq" };

export type SummaryLine = { label: string; value: string };
