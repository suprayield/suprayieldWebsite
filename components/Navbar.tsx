"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[500] flex justify-between items-center px-16 py-6 transition-all duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-sm shadow-sm" : ""
      }`}
    >
      <Link href="/" className="font-cormorant text-2xl font-light tracking-widest text-ink no-underline">
        Supra<span className="text-gold italic">Yield</span>
      </Link>

      <ul className="hidden md:flex gap-10 list-none">
        {[
          ["How It Works", "#how"],
          ["Opportunities", "#opportunities"],
          ["Results", "#case-study"],
          ["About", "#about"],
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
        href="#contact"
        className="font-mono text-[0.68rem] tracking-[0.15em] uppercase bg-ink text-paper px-5 py-2.5 no-underline hover:bg-gold hover:text-ink transition-colors duration-200"
      >
        Book a Call
      </Link>
    </nav>
  );
}
