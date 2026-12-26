"use client";

import { useEffect, useId, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { track } from "@/lib/analytics";
import { visibleMessages } from "@/lib/supra/session";
import type { Chip } from "@/lib/supra/types";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import SuggestedReplies from "./SuggestedReplies";
import TypingIndicator from "./TypingIndicator";
import { useSupra } from "./SupraProvider";

/** The Supra conversation panel, used in the homepage hero and in the floating window elsewhere. */
export default function SupraChat({ className = "", onClose }: { className?: string; onClose?: () => void }) {
  const { chat, dispatch } = useSupra();
  const { openBooking } = useBooking();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const started = useRef(false);
  const uid = useId();

  const { state, pending } = chat;
  const messages = visibleMessages(chat);

  // Keep the latest exchange in view by scrolling the chat only, never the page.
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    // Start at the visitor's latest message; for a summary, start at the summary so its button shows too.
    const anchors = log.querySelectorAll<HTMLElement>("[data-role='user'], [data-summary]");
    const top = anchors.length ? anchors[anchors.length - 1].offsetTop - 12 : 0;
    log.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [messages.length, pending]);

  // Keyboard and mouse users return to the input; touch users are not forced to open the keyboard.
  const refocus = () => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    (fine ? inputRef.current : logRef.current)?.focus({ preventScroll: true });
  };

  const send = (text: string, chip?: Chip) => {
    if (!started.current) { started.current = true; track("chatbox_open"); } // event name only, never content
    dispatch({ type: "send", text, chip });
  };

  const book = () => {
    track("chatbox_book_click");
    onClose?.();
    openBooking("supra");
  };

  const choose = (chip: Chip) => {
    if (chip.action === "book") return book();
    if (chip.action) dispatch({ type: chip.action });
    else send(chip.label, chip);
    refocus();
  };

  return (
    <section aria-labelledby={`${uid}-title`} className={`on-dark flex flex-col overflow-hidden rounded-3xl border border-gold/40 bg-ink text-paper shadow-concierge ${className}`}>
      <ChatHeader
        titleId={`${uid}-title`}
        canBack={state.history.length > 0}
        onBack={() => { dispatch({ type: "back" }); refocus(); }}
        onRestart={() => { dispatch({ type: "restart" }); refocus(); }}
        onClose={onClose}
      />

      <div ref={logRef} tabIndex={-1} role="log" aria-live="polite" aria-label="Conversation with Supra" className="relative min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {messages.map((m, i) => (
          <ChatMessage
            key={m.id}
            message={m}
            onBook={book}
            onNavigate={onClose}
            // Only the latest summary can be edited.
            onEdit={i === messages.length - 1 ? (key) => { dispatch({ type: "edit", key }); refocus(); } : undefined}
          />
        ))}
        {pending ? <TypingIndicator /> : <SuggestedReplies chips={state.chips} onChoose={choose} />}
      </div>

      <div className="border-t border-white/10 px-3 pb-2.5 pt-3 sm:px-4">
        <ChatInput id={`${uid}-input`} ref={inputRef} busy={pending} onSend={(text) => send(text)} />
        <div className="mt-1.5 flex items-center justify-between gap-3 px-1 [@media(max-height:560px)]:hidden">
          <p className="text-[0.68rem] leading-snug text-paper/55">Automated, not a person. Please don&apos;t share personal details.</p>
          <button type="button" onClick={() => { dispatch({ type: "topics" }); refocus(); }} className="min-h-[32px] shrink-0 text-[0.7rem] font-semibold text-gold-light underline-offset-4 hover:underline">
            Topics
          </button>
        </div>
      </div>
    </section>
  );
}
