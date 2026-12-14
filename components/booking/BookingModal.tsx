"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

/**
 * Booking flow: email → Calendly inline embed (real availability, Google Calendar
 * conflict checks, double-booking protection all handled by Calendly) → success.
 *
 * Required env var (public, it is just the event-type URL):
 *   NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/<your-user>/<event-type>
 */
const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || "";
const WIDGET_SRC = "https://assets.calendly.com/assets/external/widget.js";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Step = "email" | "calendar" | "success";

type Details = { start: string; end: string; minutes: number } | null;

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: {
        url: string;
        parentElement: HTMLElement;
        prefill?: { email?: string };
        utm?: Record<string, string>;
      }) => void;
    };
  }
}

function loadCalendly(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Calendly) return resolve();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SRC}"]`);
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", () => resolve());
    script.addEventListener("error", () => reject(new Error("load failed")));
    if (!existing) {
      script.src = WIDGET_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

function buildEmbedUrl(base: string) {
  const u = new URL(base);
  u.searchParams.set("embed_domain", window.location.hostname);
  u.searchParams.set("embed_type", "Inline");
  u.searchParams.set("hide_gdpr_banner", "1");
  // Brand colours (applied by Calendly on plans that support custom colours)
  u.searchParams.set("background_color", "f5f1ea");
  u.searchParams.set("text_color", "0f0e0c");
  u.searchParams.set("primary_color", "b8923a");
  return u.toString();
}

export default function BookingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loadState, setLoadState] = useState<"loading" | "ready" | "failed">("loading");
  const [details, setDetails] = useState<Details>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const bookedRef = useRef(false);
  const emailRef = useRef("");

  // Scroll lock, Escape, initial focus
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    emailInputRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const fetchDetails = useCallback(async (eventUri: string) => {
    try {
      const res = await fetch(`/api/calendly/event?uri=${encodeURIComponent(eventUri)}`);
      if (!res.ok) return;
      setDetails(await res.json());
    } catch {
      /* details are optional; booking is already confirmed by Calendly */
    }
  }, []);

  // Calendly postMessage events (only trust messages from Calendly's origin)
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const data = e.data as { event?: string; payload?: { event?: { uri?: string } } };
      if (!data || typeof data.event !== "string" || !data.event.startsWith("calendly.")) return;
      switch (data.event) {
        case "calendly.event_type_viewed":
          setLoadState("ready");
          track("booking_calendar_opened");
          break;
        case "calendly.date_and_time_selected":
          track("booking_time_selected");
          break;
        case "calendly.event_scheduled":
          // Calendly itself confirmed the booking — only now do we show success.
          if (bookedRef.current) break;
          bookedRef.current = true;
          track("booking_confirmed");
          setStep("success");
          if (data.payload?.event?.uri) void fetchDetails(data.payload.event.uri);
          break;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [fetchDetails]);

  // Mount the Calendly inline widget when entering the calendar step
  useEffect(() => {
    if (step !== "calendar" || !CALENDLY_URL || !embedRef.current) return;
    let cancelled = false;
    const el = embedRef.current;
    setLoadState("loading");
    loadCalendly()
      .then(() => {
        if (cancelled || !window.Calendly) return;
        el.innerHTML = "";
        window.Calendly.initInlineWidget({
          url: buildEmbedUrl(CALENDLY_URL),
          parentElement: el,
          prefill: { email: emailRef.current },
          utm: { utmSource: "suprayield_site", utmMedium: "book_a_call" },
        });
      })
      .catch(() => !cancelled && setLoadState("failed"));
    return () => {
      cancelled = true;
      el.innerHTML = "";
    };
  }, [step]);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return setError("Please enter your email address.");
    if (!EMAIL_RE.test(value)) return setError("Please enter a valid email address.");
    setError("");
    emailRef.current = value;
    track("booking_email_submitted");
    setStep("calendar");
  };

  // Calendly shows times in the visitor's browser timezone, so the summary does too.
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-AU", { timeZone: tz, ...opts }).format(new Date(iso));

  return (
    <div
      className="booking-modal fixed inset-0 z-[2000] flex items-end sm:items-center justify-center bg-ink/70 backdrop-blur-sm sm:p-6 animate-[bookingFade_0.2s_ease]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Book a call with SupraYield"
        className={`relative w-full bg-paper text-ink shadow-2xl max-h-[100dvh] sm:max-h-[92vh] overflow-y-auto overflow-x-hidden transition-[max-width] duration-300 ${
          step === "calendar" ? "sm:max-w-[1000px]" : "sm:max-w-[520px]"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center font-mono text-xl text-ink/50 transition-colors hover:text-gold"
        >
          ×
        </button>

        {!CALENDLY_URL ? (
          <div className="px-8 py-16 text-center sm:px-14">
            <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.25em] text-gold">Booking unavailable</p>
            <h2 className="mb-4 font-cormorant text-3xl font-light">Online booking isn&apos;t connected yet</h2>
            <p className="text-sm leading-relaxed text-muted">
              The scheduling calendar hasn&apos;t been configured. Please check back shortly.
            </p>
          </div>
        ) : step === "email" ? (
          <form onSubmit={submitEmail} noValidate className="px-6 py-14 text-center sm:px-14 sm:py-16">
            <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.25em] text-gold">Book a Call</p>
            <h2 className="mb-4 font-cormorant text-4xl font-light leading-[1.1]">
              Let&apos;s Schedule a <em className="italic text-gold">Conversation</em>
            </h2>
            <p className="mx-auto mb-9 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              Enter your email address to see available consultation times and book a call with SupraYield.
            </p>
            <label htmlFor="booking-email" className="sr-only">
              Your email address
            </label>
            <input
              id="booking-email"
              ref={emailInputRef}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Your email address"
              aria-invalid={!!error}
              aria-describedby={error ? "booking-email-error" : undefined}
              className={`mb-3 w-full border bg-white/60 px-5 py-4 font-mono text-[0.8rem] tracking-[0.05em] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold ${
                error ? "border-rust" : "border-border"
              }`}
            />
            <p id="booking-email-error" role="alert" className="mb-3 min-h-[1.25rem] text-left font-mono text-[0.68rem] text-rust">
              {error}
            </p>
            <button
              type="submit"
              className="w-full bg-ink px-8 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink"
            >
              Continue to Available Times →
            </button>
            <p className="mt-6 font-mono text-[0.6rem] tracking-[0.1em] text-ink/35">
              No spam. Conversations are confidential.
            </p>
          </form>
        ) : step === "calendar" ? (
          <div>
            <div className="flex items-center justify-between border-b border-border px-5 py-3 pr-16">
              <button
                onClick={() => setStep("email")}
                className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-gold"
              >
                ← Change email
              </button>
              <span className="hidden font-mono text-[0.62rem] tracking-[0.08em] text-ink/40 sm:block">{emailRef.current}</span>
            </div>
            <div className="relative min-h-[640px]">
              {loadState === "loading" && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-paper" aria-live="polite">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted animate-pulse">
                    Loading available times…
                  </span>
                </div>
              )}
              {loadState === "failed" && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-paper px-8 text-center">
                  <p className="text-sm text-muted">We couldn&apos;t load available times. Please check your connection and try again.</p>
                  <button
                    onClick={() => {
                      setStep("email");
                      setTimeout(() => setStep("calendar"), 0);
                    }}
                    className="bg-ink px-8 py-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper hover:bg-gold hover:text-ink transition-colors"
                  >
                    Try again
                  </button>
                </div>
              )}
              <div ref={embedRef} className="h-[640px] w-full min-w-0 sm:h-[700px]" />
            </div>
          </div>
        ) : (
          <div className="px-6 py-16 text-center sm:px-14">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold">✓</div>
            <h2 className="mb-4 font-cormorant text-4xl font-light">
              Your Call Is <em className="italic text-gold">Booked!</em>
            </h2>
            <p className="mx-auto mb-8 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              Thank you for scheduling a conversation with SupraYield. Your appointment has been successfully confirmed. A
              confirmation email and calendar invitation will be sent to your email address.
            </p>
            {details && (
              <dl className="mx-auto mb-8 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-2 border border-border bg-white/50 p-5 text-left font-mono text-[0.72rem]">
                <dt className="text-muted">Date</dt>
                <dd>{fmt(details.start, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</dd>
                <dt className="text-muted">Time</dt>
                <dd>{fmt(details.start, { hour: "numeric", minute: "2-digit" })}</dd>
                <dt className="text-muted">Timezone</dt>
                <dd>{tz}</dd>
                <dt className="text-muted">Duration</dt>
                <dd>{details.minutes} minutes</dd>
              </dl>
            )}
            <button
              onClick={onClose}
              className="bg-ink px-9 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink"
            >
              Back to SupraYield
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
