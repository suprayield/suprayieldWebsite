"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import BookingModal from "./BookingModal";
import { track } from "@/lib/analytics";

type Ctx = { openBooking: (source?: string) => void };

const BookingContext = createContext<Ctx>({ openBooking: () => {} });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("");

  const openBooking = useCallback((source = "unknown") => {
    track("booking_click", { source }); // opening the scheduling flow only: not a confirmed booking
    setOrigin(source.startsWith("strategic:") ? source.slice("strategic:".length) : "");
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {open && <BookingModal origin={origin} onClose={() => setOpen(false)} />}
    </BookingContext.Provider>
  );
}
