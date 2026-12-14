"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useBooking } from "@/components/booking/BookingProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[500] flex justify-between items-center px-6 md:px-16 py-6 transition-all duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-sm shadow-sm" : ""
      }`}
    >
      <Link href="/" className="font-cormorant text-2xl font-light tracking-widest text-ink no-underline">
        Supra<span className="text-gold italic">Yield</span>
      </Link>

      <ul className="hidden md:flex gap-10 list-none">
        {[
          ["How It Works", "/#how"],
          ["Opportunities", "/#opportunities"],
          ["Results", "/#case-study"],
          ["About", "/#about"],
          ["Property Intelligence", "/property-intelligence"],
        ].map(([label, href]) => (
          <li key={label}>
            <Link
              href={href}
              className="font-mono text-[0.68rem] tracking-[0.15em] uppercase text-ink/60 no-underline hover:text-gold hover:opacity-100 transition-colors duration-200"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/property-intelligence"
        className="md:hidden font-mono text-[0.62rem] tracking-[0.12em] uppercase text-ink/70 no-underline hover:text-gold transition-colors duration-200"
      >
        Intelligence
      </Link>

      <button
        type="button"
        onClick={() => openBooking("navbar")}
        className="font-mono text-[0.68rem] tracking-[0.15em] uppercase bg-ink text-paper px-5 py-2.5 hover:bg-gold hover:text-ink transition-colors duration-200"
      >
        Book a Call
      </button>
    </nav>
  );
}
