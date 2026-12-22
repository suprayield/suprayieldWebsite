// Seven-question questionnaire engine tests. Run: node scripts/questionnaire-test.mjs
import { initialState, reduce, optionsFor, briefLines, briefText, isComplete, answeredCount, progressPercent, completionLine, labelFor } from "../lib/questionnaire/engine.ts";
import { QUESTIONS, PURPOSE, BUDGET, LOCATION, GOAL_HOME, GOAL_OTHER, FINANCE, TIMING, SUPPORT } from "../lib/questionnaire/content.ts";

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error("FAIL:", m); } };
const ans = (s, code) => reduce(s, { type: "answer", code });

// --- Structure
ok(QUESTIONS.length === 7, "seven questions");
ok(QUESTIONS.map((q) => q.key).join() === "purpose,budget,location,goal,finance,timing,support", "question order");
ok(PURPOSE.length === 4 && BUDGET.length === 6 && LOCATION.length === 9 && GOAL_HOME.length === 4 && GOAL_OTHER.length === 5 && FINANCE.length === 5 && TIMING.length === 5 && SUPPORT.length === 5, "option counts");
const states = ["nsw", "vic", "qld", "wa", "sa", "tas", "act", "nt", "anywhere"];
ok(states.every((c, i) => LOCATION[i].code === c), "8 states/territories + anywhere");
ok(LOCATION.slice(0, 8).every((o) => /\([A-Z]{2,3}\)$/.test(o.label)), "state labels carry abbreviations");
for (const set of [PURPOSE, BUDGET, LOCATION, GOAL_HOME, GOAL_OTHER, FINANCE, TIMING, SUPPORT]) ok(new Set(set.map((o) => o.code)).size === set.length, "unique codes");

// --- Every option of every question is accepted and advances (full path enumeration for single answers)
for (const purpose of PURPOSE) {
  let s = ans(initialState(), purpose.code);
  ok(s.step === 1, "purpose advances");
  for (const b of BUDGET) { const s2 = ans(s, b.code); ok(s2.step === 2, "budget advances " + b.code); }
  s = ans(s, "750k_1m");
  for (const l of LOCATION) { const s3 = ans(s, l.code); ok(s3.step === 3 && s3.answers.location === l.code, "location " + l.code); }
  s = ans(s, "qld");
  const goals = optionsFor("goal", s.answers).map((o) => o.code);
  const expected = (purpose.code === "home" ? GOAL_HOME : GOAL_OTHER).map((o) => o.code);
  ok(goals.join() === expected.join(), `goal options for ${purpose.code}`);
  for (const g of goals) ok(ans(s, g).step === 4, "goal advances " + g);
  s = ans(s, goals[0]);
  for (const f of FINANCE) ok(ans(s, f.code).step === 5, "finance " + f.code);
  s = ans(s, "pre_approved");
  for (const t of TIMING) ok(ans(s, t.code).step === 6, "timing " + t.code);
  s = ans(s, "asap");
  for (const su of SUPPORT) { const done = ans(s, su.code); ok(done.view === "brief" && isComplete(done.answers) && progressPercent(done) === 100, "support completes " + su.code); }
}

// --- Invalid input is ignored
{
  const s = initialState();
  ok(ans(s, "nonsense") === s, "invalid code ignored");
  let g = ans(ans(ans(s, "home"), "500k_750k"), "vic");
  ok(ans(g, "rental_income") === g, "investor goal rejected for a home buyer");
  ok(reduce(s, { type: "back" }) === s, "back at step 0 no-op");
  ok(reduce(s, { type: "viewBrief" }) === s, "no brief with no answers");
  ok(reduce(s, { type: "edit", key: "nope" }) === s, "unknown edit key ignored");
}

// --- Conditional logic: changing purpose clears an incompatible goal, keeps a compatible one
{
  let s = initialState();
  for (const c of ["investment", "500k_750k", "nsw", "rental_income"]) s = ans(s, c);
  ok(s.answers.goal === "rental_income", "investor goal stored");
  s = reduce(s, { type: "edit", key: "purpose" }); s = ans(s, "home");
  ok(s.view === "brief" && s.answers.goal === undefined, "goal cleared when purpose switches to home");
  ok(!briefText(s.answers).includes("Priority"), "no stale priority in the brief");
  s = reduce(s, { type: "edit", key: "goal" }); ok(optionsFor("goal", s.answers).length === 4, "home goal options offered");
  s = ans(s, "right_home");
  s = reduce(s, { type: "edit", key: "purpose" }); s = ans(s, "investment");
  ok(s.answers.goal === undefined, "goal cleared when purpose switches back to investor");
  // compatible switch keeps the goal
  let t = initialState(); for (const c of ["investment", "under_500k", "sa", "long_term_growth"]) t = ans(t, c);
  t = reduce(t, { type: "edit", key: "purpose" }); t = ans(t, "renovation_development");
  ok(t.answers.goal === "long_term_growth", "goal kept between non-home purposes");
}

// --- Back, edit, reset, resume, partial brief
{
  let s = initialState();
  s = ans(ans(ans(s, "investment"), "1m_1_5m"), "tas");
  ok(s.step === 3, "at Q4");
  s = reduce(s, { type: "back" }); ok(s.step === 2 && s.answers.location === "tas", "back keeps previous answer");
  s = ans(s, "wa"); ok(s.answers.location === "wa" && s.step === 3, "answer edited via back");
  // partial brief shows only answered items
  s = reduce(s, { type: "viewBrief" });
  ok(s.view === "brief" && briefLines(s.answers).length === 3, "partial brief shows 3 answered items");
  ok(briefText(s.answers) === "SupraYield buyer brief\nPurpose: An investment property\nBudget: $1m–$1.5m\nLocation: Western Australia (WA)", "partial brief text");
  ok(!isComplete(s.answers) && progressPercent(s) === 43, "progress for 3/7");
  ok(reduce(s, { type: "back" }).view === "question", "back from brief returns to question");
  const resumed = reduce(s, { type: "resume" }); ok(resumed.view === "question" && resumed.step === 3, "resume at first unanswered");
  // edit from brief returns to brief
  let e = reduce(s, { type: "edit", key: "budget" }); ok(e.step === 1 && e.returnToBrief, "edit opens question");
  e = ans(e, "under_500k"); ok(e.view === "brief" && e.answers.budget === "under_500k" && !e.returnToBrief, "edit returns to brief");
  // back out of an edit returns to the brief unchanged
  let e2 = reduce(s, { type: "edit", key: "budget" }); e2 = reduce(e2, { type: "back" }); ok(e2.view === "brief" && e2.answers.budget === "1m_1_5m", "cancel edit via back");
  // reset
  const r = reduce(s, { type: "reset" }); ok(r.step === 0 && answeredCount(r.answers) === 0 && r.view === "question", "reset");
}

// --- Complete journey, brief text and tailored completion lines
{
  let s = initialState();
  for (const c of ["home", "750k_1m", "vic", "lifestyle_location", "cash_buyer", "3_6_months", "full_process"]) s = ans(s, c);
  ok(isComplete(s.answers) && s.view === "brief" && progressPercent(s) === 100, "complete");
  ok(briefText(s.answers).split("\n").length === 8, "8 lines (title + 7)");
  ok(completionLine(s.answers).includes("ideal home"), "home completion line");
  ok(completionLine({ purpose: "investment" }).includes("investment goals"), "investor completion line");
  ok(completionLine({ purpose: "first_property" }).includes("next steps") && completionLine({}).includes("next steps"), "other completion line");
  ok(labelFor("goal", "lifestyle_location", s.answers) === "Lifestyle and location", "goal label");
  ok(/@|\d{8,}/.test(briefText(s.answers)) === false, "brief contains no contact details or long numbers");
}
// --- The engine is pure: input state is never mutated
{
  const s = initialState(); const frozen = JSON.stringify(s); ans(s, "home"); ok(JSON.stringify(s) === frozen, "no mutation");
}
console.log(`${checks} checks, ${fails} failed`);
process.exitCode = fails ? 1 : 0;
