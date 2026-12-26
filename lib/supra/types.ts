/** Supra data model. Pure types, no runtime code. */

export type JourneyId = "investor" | "firstHome" | "family" | "homeBuyer" | "valueAdd" | "existingOwner";

export type SlotKey =
  | "goal" | "location" | "budget" | "finance" | "timing" | "propertyType"
  | "valueAdd" | "household" | "priorities" | "concerns" | "firstHome" | "reason" | "objective";

export type Slots = Partial<Record<SlotKey, string>>;

export type Chip = {
  label: string;
  /** UI actions that are not typed messages. */
  action?: "book" | "restart" | "back";
  /** Set a slot directly (skips free-text parsing). */
  slot?: SlotKey;
  value?: string;
};

export type SummaryRow = { key: SlotKey; label: string; value: string };

export type Message = {
  id: number;
  role: "bot" | "user";
  text: string;
  summary?: SummaryRow[];
  /** Show the consultation call-to-action under this message. */
  cta?: boolean;
  link?: { label: string; href: string };
};

/** recognised: matched; partial: matched plus something unsupported; ambiguous: asked to clarify. */
export type Recognition = "recognised" | "partial" | "ambiguous" | "unsupported";

export type Snapshot = {
  messages: Message[];
  journey: JourneyId | null;
  slots: Slots;
  /** Slot the assistant is currently waiting on. */
  asked: SlotKey | null;
  intent: string | null;
  previousIntent: string | null;
  /** Consecutive messages that could not be answered. */
  misses: number;
  /** A summary has been shown for the current journey. */
  done: boolean;
  chips: Chip[];
  recognition: Recognition;
};

export type State = Snapshot & { history: Snapshot[] };
