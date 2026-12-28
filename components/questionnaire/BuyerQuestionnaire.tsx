"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import ScrollReveal from "@/components/ScrollReveal";
import { track } from "@/lib/analytics";
import { LANDING_IMAGES } from "@/lib/landing-images";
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
  "w-full min-h-[48px] rounded-xl border border-border bg-ivory px-5 py-3 text-left text-[0.95rem] leading-snug text-ink transition-colors duration-200 " +
  "hover:border-gold hover:bg-cream focus-visible:border-gold focus-visible:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "aria-pressed:border-ink aria-pressed:bg-cream";
const PRIMARY = "btn-primary";
const TEXT_BTN =
  "min-h-[44px] px-1 font-sans font-semibold text-[0.66rem] uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:no-underline";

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
    <section id="buyer-brief" aria-labelledby="brief-heading" className="section relative isolate scroll-mt-16 border-t border-border bg-cream pb-52 sm:pb-64 lg:pb-64">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[max(300px,44vw)] max-h-full">
        <Image src={LANDING_IMAGES.questionnaire.src} alt={LANDING_IMAGES.questionnaire.alt} fill sizes="(min-width: 768px) 100vw, 700px" className="object-cover object-[30%_100%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-cream via-cream/40 to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-cream/80 via-cream/50 to-transparent lg:block" />
      </div>
      <div className="container-site grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <ScrollReveal>
            <p className="eyebrow mb-5">Your buyer brief</p>
            <h2 id="brief-heading" className="h-section mb-6">
              Seven quick questions. <em className="text-gold-deep">Then we talk.</em>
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

        <div className="overflow-hidden rounded-3xl border border-border bg-ivory shadow-card" role="region" aria-label="Buyer questionnaire">
          <div className="on-dark flex items-center justify-between bg-ink px-6 py-4 text-paper">
            <p className="font-display text-xl tracking-widest">
              Supra<span className="italic text-gold">Yield</span>
            </p>
            <p className="font-sans font-semibold text-[0.68rem] uppercase tracking-[0.18em] text-paper/80">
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
                    <p className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2 text-[0.85rem] leading-snug text-paper">
                      <span className="sr-only">Your previous answer: </span>
                      {prevLabel}
                    </p>
                  </div>
                )}
                <h3 ref={headingRef} tabIndex={-1} className="mb-2 font-display text-3xl leading-[1.15] text-ink outline-none sm:text-[2.1rem]">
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
                <h3 ref={headingRef} tabIndex={-1} className="mb-3 font-display text-3xl leading-[1.15] text-ink outline-none sm:text-[2.1rem]">
                  {complete ? COMPLETION_HEADLINE : "Here's your brief so far."}
                </h3>
                <p className="mb-6 text-[0.95rem] leading-relaxed text-muted">
                  {complete ? completionLine(answers) : "You can book now or keep answering. Only the questions you answered are shown."} {NO_OBLIGATION}
                </p>

                <dl className="mb-6 divide-y divide-border rounded-xl border border-border">
                  {lines.map((l) => (
                    <div key={l.key} className="flex items-start justify-between gap-4 px-4 py-3 text-[0.92rem]">
                      <dt className="w-28 flex-shrink-0 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.15em] text-muted sm:w-32">{l.label}</dt>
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
                  <button type="button" onClick={copy} className="btn-secondary">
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
