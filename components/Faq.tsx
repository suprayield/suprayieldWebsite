"use client";

import { useEffect, useRef } from "react";
import { FAQ_GROUPS } from "@/lib/faq";
import { track } from "@/lib/analytics";
import { useBooking } from "@/components/booking/BookingProvider";
import ScrollReveal from "./ScrollReveal";

/**
 * Homepage FAQ. Native <details>/<summary>: keyboard accessible (Enter/Space), and every answer is in the
 * server-rendered HTML. Each item has an anchor id; visiting /#fees (etc.) scrolls to and opens that item.
 */
export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement && root.current?.contains(el)) {
        el.open = true;
        el.scrollIntoView({ block: "center" });
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section ref={root} id="faq" aria-labelledby="faq-heading" className="bg-cream px-6 py-28 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-gold-ink after:block after:h-px after:w-14 after:bg-gold/50 after:content-['']">
            FAQs
          </p>
          <h2 id="faq-heading" className="mb-4 font-cormorant text-4xl font-light leading-[1.1] text-ink lg:text-5xl">
            Questions buyers <em className="italic text-gold-deep">ask first</em>
          </h2>
          <p className="mb-14 max-w-xl text-base leading-relaxed text-muted">
            General information only. It is not financial, legal or tax advice, and property outcomes are not guaranteed.
          </p>
        </ScrollReveal>

        {FAQ_GROUPS.map((g) => (
          <div key={g.id} className="mb-12">
            <h3 className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink">{g.title}</h3>
            <div className="border-t border-border">
              {g.items.map((f) => (
                <details
                  key={f.id}
                  id={f.id}
                  className="group scroll-mt-28 border-b border-border"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", { slug: f.id });
                  }}
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                    <span className="font-archivo text-[1.02rem] font-semibold leading-snug text-ink">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center border border-border font-mono text-sm text-gold-ink transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-6 pr-10 text-[1rem] leading-[1.75] text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => openBooking("faq")}
            className="bg-ink px-9 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink"
          >
            Book an introductory call
          </button>
          <p className="text-sm text-muted">No obligation to proceed.</p>
        </div>
      </div>
    </section>
  );
}
