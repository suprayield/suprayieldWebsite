"use client";

import { useState } from "react";

export default function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email) setSubmitted(true);
  };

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

        {submitted ? (
          <div className="inline-flex items-center gap-3 border border-gold/40 px-8 py-4 text-gold font-mono text-[0.8rem] tracking-[0.1em]">
            ✓ &nbsp; We&apos;ll be in touch shortly
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-white/[0.06] border border-white/15 sm:border-r-0 text-white placeholder:text-white/35 px-6 py-4 font-mono text-[0.8rem] tracking-[0.05em] outline-none focus:border-gold transition-colors duration-200"
            />
            <button
              onClick={handleSubmit}
              className="bg-gold text-ink border-none px-8 py-4 font-mono text-[0.7rem] tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors duration-200"
            >
              Book a Call →
            </button>
          </div>
        )}

        <p className="mt-6 font-mono text-[0.6rem] tracking-[0.1em] text-white/20">
          No spam. Conversations are confidential.
        </p>
      </div>
    </section>
  );
}
