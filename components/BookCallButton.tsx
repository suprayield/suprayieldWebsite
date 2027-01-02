"use client";

import type { ReactNode } from "react";
import { useBooking } from "@/components/booking/BookingProvider";

/** Opens the existing Calendly booking flow from any server-rendered section. */
export default function BookCallButton({ source, about, className, children }: { source: string; about?: string; className?: string; children: ReactNode }) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(source, about)} className={className}>
      {children}
    </button>
  );
}
