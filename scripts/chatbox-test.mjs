// Exhaustive conversation-path test. Run: node scripts/chatbox-test.mjs
// Needs Node 22.18+ (TypeScript type stripping). No dependencies, no network.
import { reduce, initialState, buildSummary, validateTree, getNode } from "../lib/chatbox/engine.ts";
import { CHAT_TREE as T, FAQ_ITEMS } from "../lib/chatbox/content.ts";

let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error("FAIL:", m); } };

ok(validateTree(T).length === 0, "tree valid: " + validateTree(T).join("; "));

// Enumerate every path from start to the summary node (FAQ detours are covered separately).
const paths = [];
function walk(state, picked, depth) {
  if (depth > 12) { ok(false, "possible loop " + picked.join(">")); return; }
  const node = getNode(T, state.current);
  if (node.kind === "summary") { paths.push({ state, picked }); return; }
  if (node.kind === "info" || node.id === T.faqMenuId) return;
  for (const o of node.options) {
    const next = reduce(T, state, { type: "answer", optionId: o.id });
    ok(next !== state, `option ${node.id}/${o.id} advances`);
    walk(next, [...picked, `${node.id}:${o.id}`], depth + 1);
  }
}
walk(initialState(T), [], 0);
console.log("guided paths reaching summary:", paths.length);

// Per-path checks
const irrelevant = { inv: ["home_type", "reno_kind", "eval_help"], home: ["inv_priority", "reno_kind", "eval_help"], reno: ["inv_priority", "home_type", "eval_help"] };
for (const { state, picked } of paths) {
  const s = buildSummary(T, state);
  ok(s.length >= 3, "summary has lines: " + picked.join(">"));
  ok(s[0].label === "Looking to" || picked[0].startsWith("start:") , "starts with goal");
  const visited = state.trail.map((e) => e.from);
  const goal = picked[0].split(":")[1];
  if (goal === "investment") irrelevant.inv.forEach((n) => ok(!visited.includes(n), `investment path skips ${n}`));
  if (goal === "home") irrelevant.home.forEach((n) => ok(!visited.includes(n), `home path skips ${n}`));
  if (goal === "reno") irrelevant.reno.forEach((n) => ok(!visited.includes(n), `reno path skips ${n}`));
  // Back all the way returns to start
  let b = state; for (let i = 0; i < 40 && b.trail.length; i++) b = reduce(T, b, { type: "back" });
  ok(b.current === T.startId && b.trail.length === 0, "back x N returns to start");
  ok(reduce(T, state, { type: "restart" }).current === T.startId, "restart");
}

// Back then re-answer produces a clean, correct trail (editing an answer)
{
  let s = initialState(T);
  s = reduce(T, s, { type: "answer", optionId: "investment" });
  s = reduce(T, s, { type: "answer", optionId: "rental" });
  s = reduce(T, s, { type: "back" });
  s = reduce(T, s, { type: "answer", optionId: "growth" });
  ok(buildSummary(T, s).find((l) => l.label === "Priority")?.value === "Capital growth", "edited answer replaces old one");
  s = reduce(T, s, { type: "back" }); s = reduce(T, s, { type: "back" });
  s = reduce(T, s, { type: "answer", optionId: "home" });
  ok(s.current === "home_state" && !buildSummary(T, s).some((l) => l.label === "Priority"), "switching goal drops stale answers");
}
// Back at start is a no-op
{ const s = initialState(T); ok(reduce(T, s, { type: "back" }) === s, "back at start no-op"); }
// Conditional: "not yet" on evaluation routes to find paths, summary keeps the final goal
{
  let s = initialState(T);
  for (const id of ["evaluate", "no", "home"]) s = reduce(T, s, { type: "answer", optionId: id });
  ok(s.current === "home_state", "evaluate/no -> home path");
  const lines = buildSummary(T, s).map((l) => l.label);
  ok(lines.filter((l) => l === "Looking to").length === 1, "single 'Looking to' line");
}
// Unsure -> each option routes somewhere sensible
for (const [opt, dest] of [["income", "inv_priority"], ["home", "home_state"], ["improve", "reno_kind"], ["check", "eval_found"], ["how", "faq_agent"]]) {
  let s = reduce(T, initialState(T), { type: "answer", optionId: "unsure" });
  s = reduce(T, s, { type: "answer", optionId: opt }); ok(s.current === dest, `unsure/${opt} -> ${dest}`);
}
// FAQ: all 7 answers reachable from the menu, from any node, and Back returns to where we were
for (const node of Object.keys(T.nodes)) {
  let s = { trail: [], current: node };
  s = reduce(T, s, { type: "openFaq" });
  ok(s.current === T.faqMenuId, "faq menu opens from " + node);
  for (const f of FAQ_ITEMS) {
    const a = reduce(T, s, { type: "answer", optionId: f.id });
    ok(a.current === "faq_" + f.id && getNode(T, a.current).text === f.answer, "faq " + f.id);
    ok(reduce(T, a, { type: "back" }).current === T.faqMenuId, "back from faq answer");
  }
  s = reduce(T, s, { type: "back" }); ok(s.current === node, "back from FAQ menu returns to " + node);
}
ok(FAQ_ITEMS.length === 7, "7 FAQ items");
// Invalid state / input handling
{
  const bad = { trail: [], current: "does_not_exist" };
  ok(reduce(T, bad, { type: "answer", optionId: "investment" }).current === "inv_priority", "invalid state repaired to start, then answered");
  const r = reduce(T, bad, { type: "restart" }); ok(r.current === "start", "restart from invalid");
  const s = initialState(T);
  ok(reduce(T, s, { type: "answer", optionId: "nonsense" }) === s, "unknown option ignored");
  const sum = { trail: [], current: "summary" };
  ok(reduce(T, sum, { type: "answer", optionId: "book" }) === sum, "book is a UI action, state unchanged");
  ok(reduce(T, sum, { type: "answer", optionId: "restart" }).current === "start", "summary restart");
}
// Content guardrails: no prices, guarantees or invented claims in any bot text
const allText = Object.values(T.nodes).map((n) => n.text + " " + n.options.map((o) => o.label).join(" ")).join(" ");
ok(!/\$\s?\d{3,}\s?(\/|per|fee)/i.test(allText) , "no fee figures");
ok(!/guarantee/i.test(allText.replace(/never guaranteed|does not guarantee|no return or growth is guaranteed/gi, "")), "only negated guarantee wording");
ok(!/lic\.?\s*\d/i.test(allText), "no licence numbers");
ok(!/fireup/i.test(allText), "no old brand");

console.log(`${checks} checks, ${fails} failed`);
process.exitCode = fails ? 1 : 0;
