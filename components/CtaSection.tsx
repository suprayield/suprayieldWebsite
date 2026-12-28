import Image from "next/image";
import { CALENDLY_URL } from "@/lib/calendly";
import { LANDING_IMAGES } from "@/lib/landing-images";
import BookCallButton from "./BookCallButton";

export default function CtaSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark relative isolate overflow-hidden rounded-[2rem] border border-gold/30 bg-ink px-6 pb-48 pt-24 text-center text-paper sm:pb-72 sm:pt-28">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/5 sm:h-full">
          <Image src={LANDING_IMAGES.cta.src} alt={LANDING_IMAGES.cta.alt} fill sizes="(min-width: 640px) 150vw, 1300px" className="object-cover object-[72%_100%] sm:object-[85%_100%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink/20" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(185,154,82,.28),transparent)]" />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-light">Get started</p>
          <h2 id="contact-heading" className="mt-6 font-display text-5xl leading-[1.04] sm:text-7xl">
            Let&apos;s see if we&apos;re a <em className="text-gold-light">good fit</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-paper/75">
            Bring your goals, budget and questions. An introductory
            call, with no obligation to proceed. Fees depend on the scope of work.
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
