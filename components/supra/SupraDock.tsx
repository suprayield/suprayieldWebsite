"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SupraChat from "./SupraChat";

/**
 * "Ask Supra" button. On the homepage it returns to the hero assistant once that scrolls away;
 * on other pages it opens the same conversation in a floating panel.
 */
export default function SupraDock() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById("supra");
    if (!home || !hero) return;
    // Only offer the button once the visitor has scrolled past the assistant, never before reaching it.
    const observer = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting || e.boundingClientRect.top > 0));
    observer.observe(hero);
    return () => observer.disconnect();
  }, [home]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (home && heroVisible) return null;

  const onClick = () => {
    if (!home) return setOpen(true);
    const hero = document.getElementById("supra");
    hero?.scrollIntoView({ block: "center" });
    hero?.querySelector<HTMLElement>("textarea")?.focus({ preventScroll: true });
  };

  if (open && !home) {
    return (
      <div role="dialog" aria-label="Supra property assistant" className="fixed inset-x-2 bottom-2 top-2 z-[1500] sm:inset-x-auto sm:right-5 sm:top-auto sm:h-[min(640px,calc(100dvh-2.5rem))] sm:w-[410px]">
        <SupraChat className="h-full" onClose={close} />
      </div>
    );
  }

  return (
    <button
      ref={launcher}
      type="button"
      onClick={onClick}
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))", right: "max(1rem, env(safe-area-inset-right))" }}
      className="on-dark fixed z-[400] flex h-12 items-center gap-2.5 rounded-full border border-gold/50 bg-ink pl-2 pr-5 text-[0.8rem] font-semibold text-paper shadow-concierge transition-colors hover:bg-charcoal"
    >
      <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-gold font-display text-lg italic text-ink">S</span>
      Ask Supra
    </button>
  );
}
