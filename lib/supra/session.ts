/** Chat session manager: holds back replies while "typing" and blocks duplicate submissions. Pure. */
import { back, edit, initialState, respond, topics } from "./engine";
import type { Chip, SlotKey, State } from "./types";

export type Session = { state: State; pending: boolean };

export type SessionAction =
  | { type: "send"; text: string; chip?: Chip }
  | { type: "reveal" }
  | { type: "back" }
  | { type: "restart" }
  | { type: "topics" }
  | { type: "edit"; key: SlotKey };

export const newSession = (): Session => ({ state: initialState(), pending: false });

export function session(s: Session, a: SessionAction): Session {
  switch (a.type) {
    case "send": {
      if (s.pending) return s; // a reply is still on its way: ignore double clicks and repeated Enter
      const next = respond(s.state, a.text, a.chip);
      if (next === s.state) return s;
      // Only a new exchange gets the typing pause; restart and "go back" apply immediately.
      const grew = next.history.length > 0 && next.messages.length > s.state.messages.length;
      return { state: next, pending: grew };
    }
    case "reveal": return s.pending ? { ...s, pending: false } : s;
    case "back": return { state: back(s.state), pending: false };
    case "restart": return newSession();
    case "topics": return s.pending ? s : { state: topics(s.state), pending: false };
    case "edit": return s.pending ? s : { state: edit(s.state, a.key), pending: false };
  }
}

/** Messages to show now: while pending, replies after the visitor's latest message are withheld. */
export function visibleMessages({ state, pending }: Session) {
  if (!pending) return state.messages;
  let i = state.messages.length - 1;
  while (i > 0 && state.messages[i].role !== "user") i--;
  return state.messages.slice(0, i + 1);
}
