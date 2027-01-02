"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import BookingModal from "./BookingModal";
import { track } from "@/lib/analytics";

type Ctx = { openBooking: (source?: string, about?: string) => void };

const BookingContext = createContext<Ctx>({ openBooking: () => {} });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("");

  const [about, setAbout] = useState("");

  const openBooking = useCallback((source = "unknown", subject = "") => {
    track("booking_click", { source }); // opening the scheduling flow only: not a confirmed booking
    // Page-specific sources are passed to Calendly so an enquiry can be traced to its page or opportunity.
    const [kind, page] = source.split(":");
    setOrigin(kind === "strategic" ? page : kind === "deal" ? `live-deals/${page}` : "");
    setAbout(subject);
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {open && <BookingModal origin={origin} about={about} onClose={() => setOpen(false)} />}
    </BookingContext.Provider>
  );
}
