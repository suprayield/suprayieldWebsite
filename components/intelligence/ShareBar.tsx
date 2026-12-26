"use client";

import { useState } from "react";

/** Share links built from the current URL on click, so they always match the live address. */
export default function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href;

  const open = (build: (u: string, t: string) => string) => () =>
    window.open(build(encodeURIComponent(url()), encodeURIComponent(title)), "_blank", "noopener,noreferrer");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: fail silently */
    }
  };

  const btn =
    "rounded-full border border-border px-3.5 py-2 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-gold hover:text-ink";

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Share this article">
      <span className="mr-2 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.18em] text-muted">Share</span>
      <button type="button" className={btn} onClick={open((u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`)}>
        LinkedIn
      </button>
      <button type="button" className={btn} onClick={open((u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`)}>
        X
      </button>
      <button type="button" className={btn} onClick={open((u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`)}>
        Facebook
      </button>
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
