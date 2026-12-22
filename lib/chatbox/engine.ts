import type { ChatAction, ChatNode, ChatState, ChatTree, SummaryLine } from "./types";

/**
 * Deterministic conversation engine. Pure functions only, so it can be tested without React.
 * It never touches the network and stores nothing outside the state object it is given.
 */

export function initialState(tree: ChatTree): ChatState {
  return { trail: [], current: tree.startId };
}

/** Returns the node, falling back to the start node if the id is unknown (invalid state). */
export function getNode(tree: ChatTree, id: string): ChatNode {
  return tree.nodes[id] ?? tree.nodes[tree.startId];
}

export function reduce(tree: ChatTree, state: ChatState, action: ChatAction): ChatState {
  // Repair an invalid current node before doing anything else.
  const safe: ChatState = tree.nodes[state.current] ? state : initialState(tree);

  switch (action.type) {
    case "restart":
      return initialState(tree);

    case "back": {
      if (safe.trail.length === 0) return safe;
      const last = safe.trail[safe.trail.length - 1];
      return { trail: safe.trail.slice(0, -1), current: tree.nodes[last.from] ? last.from : tree.startId };
    }

    case "openFaq": {
      if (safe.current === tree.faqMenuId) return safe;
      return {
        trail: [...safe.trail, { from: safe.current, optionId: "__faq", label: "Common questions", to: tree.faqMenuId }],
        current: tree.faqMenuId,
      };
    }

    case "answer": {
      const node = tree.nodes[safe.current];
      const option = node.options.find((o) => o.id === action.optionId);
      if (!option) return safe; // unknown option: ignore
      if (option.action === "restart") return initialState(tree);
      if (option.action === "book" || option.href) return safe; // handled by the UI, no state change
      const to = option.next ?? node.next;
      if (!to || !tree.nodes[to]) return safe; // dangling target: ignore rather than crash
      return {
        trail: [...safe.trail, { from: node.id, optionId: option.id, label: option.label, to }],
        current: to,
      };
    }
  }
}

/** Summary of answered questions. If a label repeats (e.g. after a re-route), the latest answer wins. */
export function buildSummary(tree: ChatTree, state: ChatState): SummaryLine[] {
  const map = new Map<string, string>();
  for (const e of state.trail) {
    const label = tree.nodes[e.from]?.summaryLabel;
    if (label) {
      map.delete(label); // keep order of most recent answers
      map.set(label, e.label);
    }
  }
  return [...map].map(([label, value]) => ({ label, value }));
}

/** Developer check: every reference resolves and every node is reachable. Returns a list of problems. */
export function validateTree(tree: ChatTree): string[] {
  const problems: string[] = [];
  const ids = Object.keys(tree.nodes);
  if (!tree.nodes[tree.startId]) problems.push(`missing start node ${tree.startId}`);
  if (!tree.nodes[tree.faqMenuId]) problems.push(`missing FAQ menu node ${tree.faqMenuId}`);
  const reach = new Set<string>([tree.startId, tree.faqMenuId]);
  const queue = [tree.startId, tree.faqMenuId];
  while (queue.length) {
    const node = tree.nodes[queue.pop() as string];
    if (!node) continue;
    for (const o of node.options) {
      const to = o.action || o.href ? undefined : o.next ?? node.next;
      if (!o.action && !o.href && !to) problems.push(`${node.id}/${o.id} has no destination`);
      if (to) {
        if (!tree.nodes[to]) problems.push(`${node.id}/${o.id} -> unknown node ${to}`);
        else if (!reach.has(to)) { reach.add(to); queue.push(to); }
      }
    }
    if (node.options.length === 0) problems.push(`${node.id} has no options`);
  }
  for (const id of ids) if (!reach.has(id)) problems.push(`unreachable node ${id}`);
  return problems;
}
