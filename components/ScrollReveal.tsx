"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gentle entrance for content below the fold. Content is visible in the server HTML; it is only
 * hidden once JavaScript knows it is off screen and the visitor allows motion.
 */
export default function ScrollReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.style.transitionDelay = `${delay}ms`;
      el.dataset.reveal = "shown";
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}
