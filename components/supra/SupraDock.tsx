"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import SupraChat from "./SupraChat";
import { useSupra } from "./SupraProvider";

/**
 * The chat window opened from the header. It shares the conversation with the homepage assistant.
 * On phones and short screens it follows the visual viewport, so the input stays above the on-screen keyboard.
 */
export default function SupraDock() {
  const pathname = usePathname();
  const { open, setOpen } = useSupra();
  const [fit, setFit] = useState<CSSProperties>();

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => document.getElementById("ask-supra")?.focus({ preventScroll: true }));
  }, [setOpen]);

  // Moving to another page closes the window.
  useEffect(() => setOpen(false), [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    const compact = window.matchMedia("(max-width: 639px), (max-height: 560px)");
    const vv = window.visualViewport;
    const resize = () => setFit(compact.matches && vv ? { top: vv.offsetTop + 8, height: vv.height - 16, bottom: "auto" } : undefined);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const overflow = document.body.style.overflow;
    if (compact.matches) document.body.style.overflow = "hidden";
    resize();
    vv?.addEventListener("resize", resize);
    vv?.addEventListener("scroll", resize);
    window.addEventListener("keydown", onKey);
    document.querySelector<HTMLElement>("#supra-window textarea")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      vv?.removeEventListener("resize", resize);
      vv?.removeEventListener("scroll", resize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      id="supra-window"
      role="dialog"
      aria-label="Supra property assistant"
      style={fit}
      className="fixed inset-x-2 bottom-2 top-2 z-[1500] sm:inset-x-auto sm:bottom-auto sm:right-5 sm:top-[84px] sm:h-[min(640px,calc(100dvh-100px))] sm:w-[410px]"
    >
      <SupraChat className="h-full" onClose={close} />
    </div>
  );
}
