"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { CALENDLY_URL, buildEmbedUrl, loadCalendlyScript } from "@/lib/calendly";

/**
 * Booking flow: email -> Calendly inline embed (real availability, Google Calendar
 * conflict checks, double-booking protection all handled by Calendly) -> success.
 *
 * Speed: the Calendly script and iframe start loading as soon as the modal opens (not on
 * "Continue"). The iframe lives in ONE persistent container that is only shown/hidden, so it is
 * never destroyed between steps. Because Calendly can only prefill the email when the iframe is
 * created, it is re-created (once) when a valid email has settled; if that email is unchanged on
 * Continue, the already-loading calendar is reused.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Step = "email" | "calendar" | "success";
type Details = { start: string; end: string; minutes: number } | null;

export default function BookingModal({ onClose, origin = "", about = "" }: { onClose: () => void; origin?: string; about?: string }) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loadState, setLoadState] = useState<"loading" | "ready" | "failed">("loading");
  const [slow, setSlow] = useState(false);
  const [details, setDetails] = useState<Details>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const bookedRef = useRef(false);
  const genRef = useRef(0);
  const mountedFor = useRef<string | null>(null);
  const emailRef = useRef("");

  // Scroll lock, Escape, initial focus, focus trap, and focus restore on close
  useEffect(() => {
    const prev = document.body.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null && el.closest("[aria-hidden='true']") === null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    emailInputRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [onClose]);

  const fetchDetails = useCallback(async (eventUri: string) => {
    try {
      const res = await fetch(`/api/calendly/event?uri=${encodeURIComponent(eventUri)}`);
      if (!res.ok) return;
      setDetails(await res.json());
      // Server-side check against Calendly's API says the event is active: only now is it "confirmed".
      track("booking_confirmed");
    } catch {
      /* details are optional; without them the success screen stays neutral (unverified) */
    }
  }, []);

  // Create (or re-create) the Calendly iframe. Stale async results are ignored via `gen`.
  const mountEmbed = useCallback((prefillEmail: string) => {
    const el = embedRef.current;
    if (!el || !CALENDLY_URL) return;
    const myGen = ++genRef.current;
    mountedFor.current = prefillEmail;
    el.innerHTML = "";
    setLoadState("loading");
    loadCalendlyScript()
      .then(() => {
        if (myGen !== genRef.current || !window.Calendly) return;
        window.Calendly.initInlineWidget({
          url: buildEmbedUrl(CALENDLY_URL, prefillEmail),
          parentElement: el,
          utm: { utmSource: "suprayield_site", utmMedium: "book_a_call", ...(origin && { utmContent: origin }) },
        });
      })
      .catch(() => {
        if (myGen === genRef.current) setLoadState("failed");
      });
  }, [origin]);

  // 1) Start loading Calendly the moment the modal opens (email screen is already interactive).
  useEffect(() => {
    mountEmbed("");
    const container = embedRef.current;
    const gen = genRef;
    const mounted = mountedFor;
    return () => {
      gen.current++; // invalidate any in-flight script load for this mount
      mounted.current = null;
      if (container) container.innerHTML = "";
    };
  }, [mountEmbed]);

  // 2) Once a valid email has settled, load the prefilled calendar in the background.
  useEffect(() => {
    const value = email.trim();
    if (step !== "email" || !EMAIL_RE.test(value) || mountedFor.current === value) return;
    const id = setTimeout(() => mountEmbed(value), 700);
    return () => clearTimeout(id);
  }, [email, step, mountEmbed]);

  // Slow-network notice (the calendar itself is Calendly's own page; we never fake it)
  useEffect(() => {
    if (step !== "calendar" || loadState !== "loading") return;
    const id = setTimeout(() => setSlow(true), 10000);
    return () => {
      clearTimeout(id);
      setSlow(false);
    };
  }, [step, loadState]);

  // Calendly postMessage events (only trusted from Calendly's origin AND our current iframe)
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const frame = embedRef.current?.querySelector("iframe");
      if (!frame || e.source !== frame.contentWindow) return;
      const data = e.data as { event?: string; payload?: { event?: { uri?: string } } };
      if (!data || typeof data.event !== "string" || !data.event.startsWith("calendly.")) return;
      switch (data.event) {
        case "calendly.event_type_viewed":
          setLoadState("ready");
          break;
        case "calendly.date_and_time_selected":
          track("booking_time_selected");
          break;
        case "calendly.event_scheduled":
          // Calendly's widget reports a scheduled time. That is a client-side message, so we show neutral
          // wording until the server-side lookup (fetchDetails) verifies the event.
          if (bookedRef.current) break;
          bookedRef.current = true;
          track("booking_submitted");
          setStep("success");
          if (data.payload?.event?.uri) void fetchDetails(data.payload.event.uri);
          break;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [fetchDetails]);

  // Fire "calendar opened" once per entry to the calendar step, when it is genuinely ready
  useEffect(() => {
    if (step === "calendar" && loadState === "ready") track("booking_calendar_opened");
  }, [step, loadState]);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return setError("Please enter your email address.");
    if (!EMAIL_RE.test(value)) return setError("Please enter a valid email address.");
    setError("");
    emailRef.current = value;
    track("booking_email_submitted");
    // Reuse the calendar that is already loading for this email; otherwise (re)load with prefill.
    if (mountedFor.current !== value) mountEmbed(value);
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
        className={`relative w-full bg-paper text-ink shadow-2xl sm:rounded-3xl max-h-[100dvh] sm:max-h-[92vh] overflow-y-auto overflow-x-hidden transition-[max-width] duration-300 ${
          step === "calendar" ? "sm:max-w-[1000px]" : "sm:max-w-[520px]"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center font-sans font-semibold text-xl text-ink/65 transition-colors hover:text-gold"
        >
          ×
        </button>

        {!CALENDLY_URL ? (
          <div className="px-8 py-16 text-center sm:px-14">
            <p className="mb-4 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.25em] text-gold-ink">Booking unavailable</p>
            <h2 className="mb-4 font-display text-3xl">Online booking isn&apos;t connected yet</h2>
            <p className="text-sm leading-relaxed text-muted">
              The scheduling calendar hasn&apos;t been configured. Please check back shortly.
            </p>
          </div>
        ) : step === "email" ? (
          <form onSubmit={submitEmail} noValidate className="px-6 py-14 text-center sm:px-14 sm:py-16">
            <p className="mb-5 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.25em] text-gold-ink">Book a Call</p>
            <h2 className="mb-4 font-display text-4xl leading-[1.1]">
              Let&apos;s Schedule a <em className="italic text-gold-deep">Conversation</em>
            </h2>
            <p className="mx-auto mb-9 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              Enter your email address to see available consultation times and book a call with SupraYield.
            </p>
            {about && (
              <p className="mx-auto -mt-5 mb-7 max-w-sm rounded-2xl border border-gold/50 px-4 py-3 text-[0.85rem] leading-relaxed">
                Enquiring about: <strong>{about}</strong>. Please mention it when you book.
              </p>
            )}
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
              className={`mb-3 w-full rounded-full border bg-white/60 px-5 py-4 font-sans font-semibold text-[0.8rem] tracking-[0.05em] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold ${
                error ? "border-rust" : "border-border"
              }`}
            />
            <p id="booking-email-error" role="alert" className="mb-3 min-h-[1.25rem] text-left font-sans font-semibold text-[0.68rem] text-rust">
              {error}
            </p>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-8 py-4 font-sans font-semibold text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink"
            >
              Continue to Available Times →
            </button>
            <p className="mt-6 text-[0.85rem] text-muted">
              Prefer to go straight to Calendly?{" "}
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2 decoration-gold">
                Open the booking page in a new tab
              </a>
              .
            </p>
            <p className="mt-3 font-sans font-semibold text-[0.68rem] tracking-[0.1em] text-muted">
              Your time is only booked once Calendly confirms it by email.
            </p>
          </form>
        ) : step === "calendar" ? (
          <div className="flex items-center justify-between border-b border-border px-5 py-3 pr-16">
            <button
              onClick={() => setStep("email")}
              className="font-sans font-semibold text-[0.68rem] uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-gold"
            >
              ← Change email
            </button>
            <span className="hidden font-sans font-semibold text-[0.68rem] tracking-[0.08em] text-ink/60 sm:block">{email.trim()}</span>
          </div>
        ) : (
          <div className="px-6 py-16 text-center sm:px-14">
            <div aria-hidden="true" className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold-deep">{details ? "✓" : "…"}</div>
            <h2 className="mb-4 font-display text-4xl" role="status">
              {details ? (
                <>
                  Your Call Is <em className="italic text-gold-deep">Booked</em>
                </>
              ) : (
                <>
                  Your Time Has Been <em className="italic text-gold-deep">Submitted</em>
                </>
              )}
            </h2>
            <p className="mx-auto mb-8 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              {details
                ? "Calendly has confirmed your appointment. A confirmation email and calendar invitation will be sent to your email address."
                : "Calendly has received your selected time. Your booking is confirmed once you receive Calendly's confirmation email, so please check your inbox (and spam folder)."}
            </p>
            {details && (
              <dl className="mx-auto mb-8 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-2 border border-border bg-white/50 p-5 text-left font-sans font-semibold text-[0.72rem]">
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
              className="rounded-full bg-ink px-9 py-4 font-sans font-semibold text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-gold hover:text-ink"
            >
              Back to SupraYield
            </button>
          </div>
        )}

        {/* ONE persistent Calendly container: only shown/hidden, so the iframe is never destroyed
            between steps. Transparent and behind the modal (NOT display:none / visibility:hidden, which make Chrome throttle a cross-origin iframe) until the calendar step. */}
        {CALENDLY_URL && (
          <div
            aria-hidden={step !== "calendar"}
            className={
              step === "calendar"
                ? "relative min-h-[640px]"
                : "pointer-events-none fixed left-0 top-0 -z-10 h-[700px] w-[min(1000px,100vw)] opacity-0"
            }
          >
            <div ref={embedRef} className="h-[640px] w-full min-w-0 sm:h-[700px]" />
            {step === "calendar" && loadState === "loading" && (
              <div
                className="absolute inset-0 z-10 flex flex-col items-center bg-paper px-6 pt-16 sm:pt-20"
                role="status"
                aria-live="polite"
              >
                {/* Neutral placeholder shapes only — no dates or time slots are ever shown before Calendly is ready */}
                <div className="mb-8 w-full max-w-md animate-pulse space-y-3" aria-hidden="true">
                  <div className="mx-auto h-3 w-40 rounded bg-border/70" />
                  <div className="mx-auto h-5 w-64 rounded bg-border/70" />
                  <div className="mt-8 grid grid-cols-7 gap-2">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <div key={i} className="aspect-square rounded-full bg-border/40" />
                    ))}
                  </div>
                </div>
                <p className="font-sans font-semibold text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                  Preparing available appointment times…
                </p>
                {slow && (
                  <p className="mt-3 max-w-xs text-center text-xs text-muted">
                    Still loading — this can take a little longer on slower connections.
                  </p>
                )}
              </div>
            )}
            {step === "calendar" && loadState === "failed" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-paper px-8 text-center">
                <p className="text-sm text-muted">We couldn&apos;t load available times. Please check your connection and try again, or open the booking page directly.</p>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-ink underline underline-offset-2 decoration-gold">
                  Open Calendly in a new tab
                </a>
                <button
                  onClick={() => mountEmbed(emailRef.current)}
                  className="rounded-full bg-ink px-8 py-3 font-sans font-semibold text-[0.7rem] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-gold hover:text-ink"
                >
                  Try again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
