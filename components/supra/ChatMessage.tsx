import Link from "next/link";
import { CALENDLY_URL } from "@/lib/calendly";
import type { Message, SlotKey } from "@/lib/supra/types";

/** Messages are rendered as React text nodes only, so visitor input can never become markup. */
export default function ChatMessage({ message, onBook, onEdit, onNavigate }: {
  message: Message; onBook: () => void; onEdit?: (key: SlotKey) => void; onNavigate?: () => void;
}) {
  if (message.role === "user") {
    return (
      <div data-role="user" className="flex justify-end motion-safe:animate-rise">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-gold px-4 py-2.5 text-[0.9rem] font-medium leading-relaxed text-ink [overflow-wrap:anywhere]">
          <span className="sr-only">You: </span>
          {message.text}
        </p>
      </div>
    );
  }
  return (
    <div data-role="bot" data-summary={message.summary ? "" : undefined} className="max-w-[92%] motion-safe:animate-rise">
      <div className="rounded-2xl rounded-bl-md border border-white/[0.06] bg-charcoal px-4 py-3 text-[0.9rem] leading-relaxed text-paper/95">
        <p className="whitespace-pre-line">
          <span className="sr-only">Supra: </span>
          {message.text}
        </p>
        {message.link && (
          <Link href={message.link.href} onClick={onNavigate} className="mt-2 inline-block text-[0.82rem] font-semibold text-gold-light underline underline-offset-4">
            {message.link.label}
          </Link>
        )}
        {message.summary && (
          <dl className="mt-3 divide-y divide-white/10 rounded-xl border border-gold/30">
            {message.summary.map((row) => (
              <div key={row.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2">
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-paper/60">{row.label}</dt>
                {onEdit && (
                  <dd className="row-span-2">
                    <button type="button" onClick={() => onEdit(row.key)} aria-label={`Edit ${row.label}`} className="min-h-[36px] px-1 text-[0.72rem] font-semibold text-gold-light underline-offset-4 hover:underline">
                      Edit
                    </button>
                  </dd>
                )}
                <dd className="mt-0.5 text-[0.85rem] [overflow-wrap:anywhere]">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {message.cta && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <button type="button" onClick={onBook} className="btn-gold !min-h-[44px] !px-5">Book a consultation</button>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-[0.76rem] text-paper/70 underline underline-offset-4 hover:text-paper">
            Open Calendly in a new tab
          </a>
        </div>
      )}
    </div>
  );
}
