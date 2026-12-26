import { CALENDLY_URL } from "@/lib/calendly";
import BookCallButton from "./BookCallButton";

export default function CtaSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark relative overflow-hidden rounded-[2rem] border border-gold/30 bg-ink px-6 py-24 text-center text-paper sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(185,154,82,.28),transparent)]" />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-light">Get started</p>
          <h2 id="contact-heading" className="mt-6 font-display text-5xl leading-[1.04] sm:text-7xl">
            Let&apos;s see if we&apos;re a <em className="text-gold-light">good fit</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-paper/75">
            Bring your goals, budget and questions. I&apos;ll bring a property investor&apos;s perspective. An introductory
            call, with no obligation to proceed.
          </p>
          <BookCallButton source="cta_section" className="btn-gold mt-10">Book a Property Consultation</BookCallButton>
          <p className="mt-5 text-[0.78rem] text-paper/60">
            Your time is confirmed by Calendly by email.{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-paper">
              Open Calendly in a new tab
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
