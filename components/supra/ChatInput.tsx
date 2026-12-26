"use client";

import { forwardRef, useState } from "react";
import { MAX_INPUT } from "@/lib/supra/engine";

/** Enter sends, Shift + Enter adds a line. Empty messages and sends while a reply is pending are blocked. */
const ChatInput = forwardRef<HTMLTextAreaElement, { id: string; busy: boolean; onSend: (text: string) => void }>(
  function ChatInput({ id, busy, onSend }, ref) {
    const [text, setText] = useState("");
    const ready = text.trim().length > 0 && !busy;

    const submit = () => {
      if (!ready) return;
      onSend(text);
      setText("");
    };

    return (
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex items-end gap-2 rounded-3xl border border-white/15 bg-charcoal py-1.5 pl-4 pr-1.5 focus-within:border-gold">
        <label htmlFor={id} className="sr-only">Ask Supra a question about buying property</label>
        <textarea
          id={id}
          ref={ref}
          value={text}
          rows={1}
          maxLength={MAX_INPUT}
          enterKeyHint="send"
          placeholder="Ask me anything about buying property..."
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          // 16px on phones stops iOS zooming in on focus.
          className="max-h-24 min-h-[40px] flex-1 resize-none self-center bg-transparent py-2.5 text-base leading-tight text-paper outline-none [field-sizing:content] placeholder:truncate placeholder:text-[0.85rem] placeholder:text-paper/55 focus-visible:outline-none sm:text-[0.88rem]"
        />
        <button
          type="submit"
          disabled={!ready}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-light disabled:bg-white/10 disabled:text-paper/40"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </form>
    );
  },
);

export default ChatInput;
