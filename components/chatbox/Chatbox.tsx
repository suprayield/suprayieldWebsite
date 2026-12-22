"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { track } from "@/lib/analytics";
import { CHAT_TREE, CALENDLY_FALLBACK_URL, FAQ_MENU_LABEL, SUMMARY_NOTES } from "@/lib/chatbox/content";
import { buildSummary, getNode, initialState, reduce } from "@/lib/chatbox/engine";
import type { ChatAction, ChatOption, ChatState } from "@/lib/chatbox/types";

/**
 * Rule-based chatbox. No AI, no network calls, no data collection: answers live only in this
 * component's memory and disappear on refresh. "Book" hands off to the site's existing booking flow.
 * Styled with the site's own tokens (paper / cream / ink / gold, square corners, mono labels).
 */

const reducer = (s: ChatState, a: ChatAction) => reduce(CHAT_TREE, s, a);

const OPTION =
  "block w-full min-h-[46px] border border-border bg-paper px-4 py-2.5 text-left text-[0.98rem] leading-snug text-ink " +
  "motion-safe:transition-colors hover:border-gold hover:bg-cream focus-visible:border-gold focus-visible:bg-cream";
const OPTION_PRIMARY =
  "block w-full min-h-[46px] bg-ink px-4 py-3 text-left font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper no-underline " +
  "motion-safe:transition-colors hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink";
const FOOT_BTN =
  "min-h-[44px] px-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted underline-offset-4 hover:text-ink hover:underline disabled:cursor-not-allowed disabled:opacity-40 disabled:no-underline";

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split("\n\n").map((p, i) => (
        <p key={i} className={i ? "mt-2" : ""}>{p}</p>
      ))}
    </>
  );
}

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <span aria-hidden className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center bg-ink font-cormorant text-[1.05rem] italic text-gold">S</span>
      <div className="max-w-[88%] border border-border bg-cream px-4 py-3 text-[0.98rem] leading-relaxed text-ink">{children}</div>
    </div>
  );
}

function UserBubble({ label }: { label: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[88%] bg-ink px-4 py-2.5 text-[0.95rem] leading-snug text-paper">
        <span className="sr-only">You chose: </span>{label}
      </div>
    </div>
  );
}

export default function Chatbox() {
  const [open, setOpen] = useState(false);
  const [state, dispatch] = useReducer(reducer, CHAT_TREE, initialState);
  const { openBooking } = useBooking();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const currentId = state.current;
  const node = getNode(CHAT_TREE, currentId);
  const summary = useMemo(() => (node.kind === "summary" ? buildSummary(CHAT_TREE, state) : []), [node.kind, state]);
  const close = useCallback(() => setOpen(false), []);

  // Escape closes the chat; focus returns to the launcher.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (wasOpen.current && !open) launcherRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // After each step: scroll the new message into view and move focus to the first option.
  useEffect(() => {
    if (!open) return;
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    optionsRef.current?.querySelector<HTMLElement>("button, a")?.focus({ preventScroll: true });
  }, [open, currentId, state.trail.length]);

  const choose = (o: ChatOption) => {
    if (o.action === "book") {
      track("chatbox_book_click"); // event name only: answers are never sent
      setOpen(false);
      openBooking("chatbox");
      return;
    }
    dispatch({ type: "answer", optionId: o.id });
  };

  const toggle = () => {
    setOpen((v) => {
      if (!v) track("chatbox_open");
      return !v;
    });
  };

  const started = state.trail.length > 0;

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={toggle}
          aria-label="Open chat: ask a question or get guided"
          aria-expanded={false}
          aria-controls="supra-chatbox"
          style={{ bottom: "max(1rem, env(safe-area-inset-bottom))", right: "max(1rem, env(safe-area-inset-right))" }}
          className="chatbox fixed z-[1500] flex h-12 items-center gap-2.5 bg-ink px-3.5 text-paper shadow-lg motion-safe:transition-colors hover:bg-gold hover:text-ink sm:px-5"
        >
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold [button:hover_&]:text-ink">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          </svg>
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.15em] sm:inline">Ask a question</span>
        </button>
      )}

      {open && (
        <section
          id="supra-chatbox"
          role="dialog"
          aria-label="SupraYield guided chat"
          style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          className="chatbox fixed inset-x-3 top-3 z-[1500] flex flex-col overflow-hidden border border-border bg-paper shadow-2xl sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px]"
        >
          <header className="flex items-center justify-between gap-3 bg-ink px-5 py-3.5 text-paper">
            <div>
              <h2 className="font-cormorant text-2xl font-light leading-none tracking-widest">
                Supra<span className="italic text-gold">Yield</span>
              </h2>
              <p className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-paper/75">Automated guide · not a live person</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-paper hover:bg-white/10"
            >
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>

          <div ref={logRef} role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 py-4">
            <p className="px-2 text-center font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.12em] text-muted">
              Automated chat with fixed answers. Your answers stay in your browser.
            </p>

            {state.trail.map((e, i) => (
              <div key={i} className="space-y-3">
                <BotBubble><Paragraphs text={getNode(CHAT_TREE, e.from).text} /></BotBubble>
                <UserBubble label={e.label} />
              </div>
            ))}

            <BotBubble>
              <Paragraphs text={node.text} />
              {node.kind === "summary" && (
                <>
                  <dl className="mt-3 divide-y divide-border border border-border bg-paper text-[0.92rem]">
                    {summary.map((l) => (
                      <div key={l.label} className="flex justify-between gap-3 px-3 py-2">
                        <dt className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">{l.label}</dt>
                        <dd className="text-right text-ink">{l.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-3 space-y-1 text-[0.85rem] text-muted">
                    {SUMMARY_NOTES.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </>
              )}
            </BotBubble>

            <div ref={optionsRef} role="group" aria-label="Choose an answer" className="space-y-2 pl-9">
              {node.options.map((o) =>
                o.href ? (
                  <Link key={o.id} href={o.href} onClick={close} className={`${OPTION} no-underline`}>{o.label}</Link>
                ) : (
                  <button key={o.id} type="button" onClick={() => choose(o)} className={o.action === "book" ? OPTION_PRIMARY : OPTION}>
                    {o.label}
                  </button>
                ),
              )}
              {node.options.some((o) => o.action === "book") && (
                <p className="px-0.5 pt-1 text-[0.85rem] text-muted">
                  Booking page not loading?{" "}
                  <a href={CALENDLY_FALLBACK_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2 decoration-gold">Open Calendly in a new tab</a>.
                </p>
              )}
            </div>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-x-2 border-t border-border bg-cream px-3">
            <div className="flex items-center">
              <button type="button" className={FOOT_BTN} disabled={!started} onClick={() => dispatch({ type: "back" })}>← Back</button>
              <button type="button" className={FOOT_BTN} disabled={!started} onClick={() => dispatch({ type: "restart" })}>Restart conversation</button>
            </div>
            {currentId !== CHAT_TREE.faqMenuId && (
              <button type="button" className={FOOT_BTN} onClick={() => dispatch({ type: "openFaq" })}>{FAQ_MENU_LABEL}</button>
            )}
          </footer>
        </section>
      )}
    </>
  );
}
