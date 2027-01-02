"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import Wordmark from "@/components/Wordmark";
import { isStrategicPath } from "@/lib/strategic";
import { useSupra } from "@/components/supra/SupraProvider";

const LINKS = [
  { label: "How It Works", href: "/#how", section: "how" },
  { label: "Opportunities", href: "/#opportunities", section: "opportunities" },
  { label: "Strategic Acquisitions", href: "/strategic-acquisitions", section: "strategic" },
  { label: "Live Deals", href: "/live-deals", section: null },
  { label: "Scenarios", href: "/#stories", section: "stories" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Property Intelligence", href: "/property-intelligence", section: null },
];
/** Extra entries for the mobile menu, where there is room. */
const MOBILE_LINKS = [...LINKS, { label: "FAQs", href: "/#faq", section: "faq" }];

/** Small red light beside "Live Deals". */
function StatusDot() {
  return <span aria-hidden="true" className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#d9363e] align-middle shadow-[0_0_6px_1px_rgba(217,54,62,.65)]" />;
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("");
  const { openBooking } = useBooking();
  const { setOpen: setChatOpen } = useSupra();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // The active section is the last one whose top has passed the middle of the screen.
      let current = "";
      for (const el of document.querySelectorAll<HTMLElement>("main section[id]")) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.5) current = el.id;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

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

  const isActive = (link: (typeof LINKS)[number]) => {
    // Strategic Acquisitions is both a set of pages and a section of the homepage.
    if (link.section === "strategic" && isStrategicPath(pathname)) return true;
    return link.section ? pathname === "/" && section === link.section : pathname.startsWith(link.href);
  };

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-[500] border-b transition-colors duration-300 ${
        // The opportunity pages are dark, so the bar keeps its light background there from the top.
        scrolled || menuOpen || pathname.startsWith("/live-deals/") ? "border-border bg-paper/95 backdrop-blur" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-4 max-[359px]:gap-2">
        <Wordmark />

        <ul className="hidden items-center gap-3 lg:flex xl:gap-8 2xl:gap-9">
          {LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                aria-current={isActive(link) ? (pathname === "/" ? "location" : pathname === link.href ? "page" : "true") : undefined}
                className="relative whitespace-nowrap py-2 text-[0.73rem] font-medium xl:text-[0.78rem] tracking-[0.02em] text-ink/75 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-ink hover:after:scale-x-100 aria-[current]:text-ink aria-[current]:after:scale-x-100"
              >
                {link.label}
                {link.href === "/live-deals" && <StatusDot />}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="ask-supra"
            type="button"
            aria-haspopup="dialog"
            onClick={() => { setMenuOpen(false); setChatOpen(true); }}
            className="flex h-11 items-center whitespace-nowrap rounded-full border border-gold px-3.5 max-[359px]:px-2.5 text-[0.8rem] font-semibold text-ink transition-colors hover:bg-gold"
          >
            Ask<span className="max-sm:hidden">&nbsp;Supra</span>
          </button>
          <button type="button" onClick={() => openBooking("navbar")} className="btn-primary !min-h-[44px] whitespace-nowrap !px-4 max-[359px]:!px-3 sm:!px-5">
            <span>Book<span className="max-[389px]:hidden"> a Call</span></span>
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <ul id="mobile-menu" className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-border bg-paper px-5 pb-6 pt-2 lg:hidden">
          {MOBILE_LINKS.map((link) => (
            <li key={link.label} className="border-b border-border last:border-0">
              <Link href={link.href} onClick={() => setMenuOpen(false)} className="flex min-h-[52px] items-center font-display text-2xl text-ink">
                {link.label}
                {link.href === "/live-deals" && <StatusDot />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
