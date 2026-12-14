"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import BookingModal from "./BookingModal";
import { track } from "@/lib/analytics";

type Ctx = { openBooking: (source?: string) => void };

const BookingContext = createContext<Ctx>({ openBooking: () => {} });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openBooking = useCallback((source = "unknown") => {
    track("book_call_click", { source });
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {open && <BookingModal onClose={() => setOpen(false)} />}
    </BookingContext.Provider>
  );
}
