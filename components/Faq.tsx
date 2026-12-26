"use client";

import { useEffect, useRef } from "react";
import { FAQ_GROUPS } from "@/lib/faq";
import { track } from "@/lib/analytics";
import { useBooking } from "@/components/booking/BookingProvider";
import SectionHeading from "./SectionHeading";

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
    <section ref={root} id="faq" aria-labelledby="faq-heading" className="section scroll-mt-16 border-t border-border">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <SectionHeading eyebrow="FAQs" id="faq-heading" title={<>Questions buyers <em className="text-gold-deep">ask first</em></>}>
            General information only. It is not financial, legal or tax advice, and property outcomes are not guaranteed.
          </SectionHeading>
          <p className="mt-3 text-[0.82rem] text-muted">No obligation to proceed after an initial consultation.</p>
          <button type="button" onClick={() => openBooking("faq")} className="btn-primary mt-8">Book an introductory call</button>
        </div>

        <div>
          {FAQ_GROUPS.map((g) => (
            <div key={g.id} className="mb-10 last:mb-0">
              <h3 className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-ink">{g.title}</h3>
              <div className="border-t border-border">
                {g.items.map((f) => (
                  <details
                    key={f.id}
                    id={f.id}
                    className="group scroll-mt-28 border-b border-border"
                    onToggle={(e) => {
                      if (e.currentTarget.open) track("faq_open", { slug: f.id });
                    }}
                  >
                    <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="text-[1rem] font-semibold leading-snug text-ink">{f.q}</span>
                      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-lg text-gold-ink transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-6 pr-8 text-[0.98rem] leading-[1.75] text-ink/80">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
