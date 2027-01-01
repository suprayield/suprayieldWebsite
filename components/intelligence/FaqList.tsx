import type { ReactNode } from "react";
import type { Faq } from "@/lib/pi-shared";

/** Native <details> accordion: no JavaScript, and every answer is present in the HTML. */
export default function FaqList({ faq }: { faq: (Faq & { anchor?: string; extra?: ReactNode })[] }) {
  return (
    <section id="faq" aria-labelledby="faq-h" className="mt-16 scroll-mt-28">
      <h2 id="faq-h" className="mb-8 font-display text-3xl leading-[1.15] text-ink lg:text-[2.35rem]">
        Frequently asked questions
      </h2>
      <div className="border-t border-border">
        {faq.map((f) => (
          <details key={f.q} id={f.anchor} className="group scroll-mt-28 border-b border-border">
            <summary className="flex list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-sans text-[1.05rem] font-semibold leading-snug text-ink">{f.q}</h3>
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center border border-border font-sans font-semibold text-sm text-gold-ink transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-[62ch] pb-7 pr-12 text-[1.02rem] leading-[1.75] text-ink/80">{f.a}{f.extra}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
