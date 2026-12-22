"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";

const LINKS: [string, string][] = [
  ["How It Works", "/#how"],
  ["Opportunities", "/#opportunities"],
  ["Buyer Stories", "/#stories"],
  ["FAQs", "/#faq"],
  ["About", "/#about"],
  ["Property Intelligence", "/property-intelligence"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 ${
        scrolled || menuOpen ? "bg-paper/95 backdrop-blur-sm shadow-sm" : ""
      }`}
    >
      <div className="flex justify-between items-center gap-4 px-6 lg:px-12 xl:px-16 py-5 lg:py-6">
        <Link href="/" className="font-cormorant text-2xl font-light tracking-widest text-ink no-underline">
          Supra<span className="text-gold-deep italic">Yield</span>
        </Link>

        <ul className="hidden lg:flex gap-7 xl:gap-9 list-none">
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <Link
                href={href}
                className="font-mono text-[0.66rem] tracking-[0.14em] uppercase text-ink/70 no-underline hover:text-gold-ink transition-colors duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openBooking("navbar")}
            className="font-mono text-[0.66rem] tracking-[0.14em] uppercase bg-ink text-paper px-4 sm:px-5 py-2.5 min-h-[44px] hover:bg-gold hover:text-ink transition-colors duration-200"
          >
            Book a Call
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="lg:hidden flex h-11 w-11 items-center justify-center border border-border text-ink"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <ul id="mobile-menu" className="lg:hidden list-none border-t border-border bg-paper px-6 pb-6 pt-2">
          {LINKS.map(([label, href]) => (
            <li key={label} className="border-b border-border/70 last:border-0">
              <Link
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block min-h-[48px] py-3.5 font-mono text-[0.72rem] tracking-[0.14em] uppercase text-ink no-underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
