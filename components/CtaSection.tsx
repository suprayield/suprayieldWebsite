"use client";

import { useBooking } from "@/components/booking/BookingProvider";

export default function CtaSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="contact"
      className="bg-ink text-paper px-8 lg:px-16 py-40 text-center relative overflow-hidden"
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
          The right property is
          <br />
          out there, <em className="italic text-gold">unlisted</em>.
        </h2>

        <p className="text-base text-white/45 max-w-lg mx-auto leading-relaxed mb-14">
          Tell us your brief and we&apos;ll begin the search. No obligation. No
          listing fee. Just specialist intelligence working for you.
        </p>

        <button
          type="button"
          onClick={() => openBooking("cta_section")}
          className="bg-gold text-ink border-none px-10 py-4 font-mono text-[0.72rem] tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors duration-200"
        >
          Book a Call →
        </button>

        <p className="mt-6 font-mono text-[0.6rem] tracking-[0.1em] text-white/20">
          No spam. Conversations are confidential.
        </p>
      </div>
    </section>
  );
}
