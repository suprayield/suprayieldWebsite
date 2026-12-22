"use client";

import { useBooking } from "@/components/booking/BookingProvider";

export default function CtaSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="contact"
      className="bg-ink text-paper px-6 sm:px-8 lg:px-16 py-32 lg:py-40 text-center relative overflow-hidden"
    >
      {/* Background watermark text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="font-cormorant font-light text-[20vw] text-white/[0.02] whitespace-nowrap leading-none tracking-tight">
          Yield
        </span>
      </div>

      <div className="relative z-10">
        <p className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold mb-8">
          Get Started
        </p>

        <h2 className="font-cormorant font-light text-5xl sm:text-6xl lg:text-7xl text-paper leading-[1.05] mb-8">
          Let&apos;s see if
          <br />
          we&apos;re a <em className="italic text-gold">good fit</em>.
        </h2>

        <p className="text-base text-white/70 max-w-lg mx-auto leading-relaxed mb-14">
          Bring your goals, budget and questions. I&apos;ll bring a property investor&apos;s perspective.
          An introductory call, with no obligation to proceed.
        </p>

        <button
          type="button"
          onClick={() => openBooking("cta_section")}
          className="bg-gold text-ink border-none px-10 py-4 font-mono text-[0.72rem] tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors duration-200"
        >
          Book an introductory call →
        </button>

        <p className="mt-6 font-mono text-[0.62rem] tracking-[0.1em] text-white/60">
          Your time is confirmed by Calendly by email. General information only.
        </p>
      </div>
    </section>
  );
}
