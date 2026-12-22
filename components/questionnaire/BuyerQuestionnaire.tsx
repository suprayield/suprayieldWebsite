"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import ScrollReveal from "@/components/ScrollReveal";
import { track } from "@/lib/analytics";
import { COMPLETION_HEADLINE, NO_OBLIGATION, QUESTIONS } from "@/lib/questionnaire/content";
import {
  TOTAL, answeredCount, briefLines, briefText, completionLine, initialState, isComplete, labelFor, optionsFor, progressPercent, reduce,
} from "@/lib/questionnaire/engine";
import type { QAction, QState } from "@/lib/questionnaire/types";

/**
 * Seven-question guided buyer questionnaire (separate from the chatbox).
 * Answers live only in this component's memory. Nothing is stored, sent or placed in a URL.
 * Analytics events carry the step number only, never an answer.
 */

const OPTION =
  "w-full min-h-[48px] border border-border bg-paper px-5 py-3 text-left text-[0.95rem] leading-snug text-ink transition-colors duration-200 " +
  "hover:border-gold hover:bg-cream focus-visible:border-gold focus-visible:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "aria-pressed:border-ink aria-pressed:bg-cream";
const PRIMARY =
  "bg-ink px-8 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const TEXT_BTN =
  "min-h-[44px] px-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:no-underline";

const reducer = (s: QState, a: QAction) => reduce(s, a);

export default function BuyerQuestionnaire() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const { openBooking } = useBooking();
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [confirmReset, setConfirmReset] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const completed = useRef(false);
  const mounted = useRef(false);

  const { step, answers, view } = state;
  const q = QUESTIONS[step];
  const count = answeredCount(answers);
  const complete = isComplete(answers);
  const lines = briefLines(answers);
  const prev = step > 0 ? QUESTIONS[step - 1] : null;
  const prevLabel = prev ? labelFor(prev.key, answers[prev.key], answers) : undefined;

  // Move focus to the new question/brief heading after the first interaction (screen-reader friendly).
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, view]);

  const answer = (code: string) => {
    if (!started.current) { started.current = true; track("intake_start"); }
    track("question_answered", { step: step + 1 }); // step number only, never the answer
    dispatch({ type: "answer", code });
    const willComplete = isComplete({ ...answers, [q.key]: code });
    if (willComplete && !completed.current) { completed.current = true; track("intake_complete"); }
  };

  const reset = () => {
    // Two-step inline confirmation (no native dialog) when there is something to lose.
    if (count > 0 && !confirmReset) { setConfirmReset(true); return; }
    setConfirmReset(false);
    started.current = false; completed.current = false; setCopied("");
    dispatch({ type: "reset" });
  };

  const skip = () => {
    track("skip_to_booking", { step: view === "brief" ? TOTAL : step + 1 });
    openBooking("questionnaire_skip");
  };

  const copy = async () => {
    const text = briefText(answers);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
      track("brief_copied");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied(""), 3000);
  };

  return (
    <section id="buyer-brief" aria-labelledby="brief-heading" className="bg-cream px-6 py-28 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <ScrollReveal>
            <p className="mb-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-gold-ink after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']">
              Your buyer brief
            </p>
            <h2 id="brief-heading" className="mb-6 font-cormorant text-4xl font-light leading-[1.1] text-ink lg:text-5xl">
              Seven quick questions. <em className="italic text-gold-deep">Then we talk.</em>
            </h2>
            <p className="mb-5 max-w-md text-base leading-relaxed text-muted">
              Tell me what you are looking for and I&apos;ll have a clearer picture before we speak. A few quick questions first. Then we can talk one to one.
            </p>
            <ul className="max-w-md space-y-2 text-[0.9rem] leading-relaxed text-ink/75">
              <li>Takes about a minute. Skip ahead to booking at any time.</li>
              <li>Your answers stay in your browser. They are not sent or saved anywhere.</li>
              <li>This is not a loan, eligibility or investment assessment, and it is not advice.</li>
            </ul>
          </ScrollReveal>
        </div>

        <div className="border border-border bg-paper shadow-sm" role="region" aria-label="Buyer questionnaire">
          <div className="flex items-center justify-between bg-ink px-6 py-4 text-paper">
            <p className="font-cormorant text-xl font-light tracking-widest">
              Supra<span className="italic text-gold">Yield</span>
            </p>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-paper/80">
              {view === "brief" ? (complete ? "Your brief" : "Brief so far") : `Question ${step + 1} of ${TOTAL}`}
            </p>
          </div>
          <div
            className="h-1 bg-border"
            role="progressbar"
            aria-label="Questionnaire progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent(state)}
            aria-valuetext={`${count} of ${TOTAL} questions answered`}
          >
            <div className="h-full bg-gold transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${progressPercent(state)}%` }} />
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {view === "question" ? (
              <>
                {prevLabel && (
                  <div className="mb-5 flex justify-end">
                    <p className="max-w-[85%] bg-ink px-4 py-2 text-[0.85rem] leading-snug text-paper">
                      <span className="sr-only">Your previous answer: </span>
                      {prevLabel}
                    </p>
                  </div>
                )}
                <h3 ref={headingRef} tabIndex={-1} className="mb-2 font-cormorant text-3xl font-light leading-[1.15] text-ink outline-none sm:text-[2.1rem]">
                  {q.prompt}
                </h3>
                {q.hint && <p className="mb-6 text-[0.88rem] text-muted">{q.hint}</p>}
                {!q.hint && <div className="mb-6" />}
                <div role="group" aria-label={q.prompt} className={q.grid ? "grid grid-cols-1 gap-2 sm:grid-cols-2" : "grid grid-cols-1 gap-2"}>
                  {optionsFor(q.key, answers).map((o) => (
                    <button
                      key={o.code}
                      type="button"
                      aria-pressed={answers[q.key] === o.code}
                      onClick={() => answer(o.code)}
                      className={`${OPTION} ${q.grid && o.code === "anywhere" ? "sm:col-span-2" : ""}`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 ref={headingRef} tabIndex={-1} className="mb-3 font-cormorant text-3xl font-light leading-[1.15] text-ink outline-none sm:text-[2.1rem]">
                  {complete ? COMPLETION_HEADLINE : "Here's your brief so far."}
                </h3>
                <p className="mb-6 text-[0.95rem] leading-relaxed text-muted">
                  {complete ? completionLine(answers) : "You can book now or keep answering. Only the questions you answered are shown."} {NO_OBLIGATION}
                </p>

                <dl className="mb-6 divide-y divide-border border border-border">
                  {lines.map((l) => (
                    <div key={l.key} className="flex items-start justify-between gap-4 px-4 py-3 text-[0.92rem]">
                      <dt className="w-28 flex-shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-muted sm:w-32">{l.label}</dt>
                      <dd className="flex-1 text-ink">{l.value}</dd>
                      <dd>
                        <button type="button" className={TEXT_BTN} onClick={() => dispatch({ type: "edit", key: l.key })} aria-label={`Edit ${l.label}`}>
                          Edit
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button type="button" className={PRIMARY} onClick={() => openBooking("questionnaire")}>
                    Choose a time on Calendly
                  </button>
                  <button type="button" onClick={copy} className="border border-ink px-8 py-[0.95rem] font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    Copy my buyer brief
                  </button>
                </div>
                <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-[0.85rem] text-muted">
                  {copied === "ok" && "Copied. You can paste it into the optional question when you book."}
                  {copied === "fail" && "Couldn't copy automatically. Please select the text above and copy it."}
                </p>
                <p className="text-[0.82rem] text-muted">
                  Booking is only confirmed once Calendly confirms your time by email.
                </p>
                {!complete && (
                  <button type="button" className={`${TEXT_BTN} mt-3`} onClick={() => dispatch({ type: "resume" })}>
                    Continue answering
                  </button>
                )}
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-border bg-cream/60 px-4 py-1 sm:px-8">
            <div className="flex items-center gap-2">
              <button type="button" className={TEXT_BTN} disabled={view === "question" && step === 0 && !state.returnToBrief} onClick={() => dispatch({ type: "back" })}>
                ← Back
              </button>
              <button type="button" className={TEXT_BTN} disabled={count === 0 && step === 0} onClick={reset} onBlur={() => setConfirmReset(false)}>
                {confirmReset ? "Confirm: clear answers" : "Reset"}
              </button>
              {view === "question" && count > 0 && (
                <button type="button" className={TEXT_BTN} onClick={() => dispatch({ type: "viewBrief" })}>
                  See my brief so far
                </button>
              )}
            </div>
            <button type="button" className={TEXT_BTN} onClick={skip}>
              Skip to booking →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
