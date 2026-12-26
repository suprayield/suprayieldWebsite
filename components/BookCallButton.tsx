"use client";

import type { ReactNode } from "react";
import { useBooking } from "@/components/booking/BookingProvider";

/** Opens the existing Calendly booking flow from any server-rendered section. */
export default function BookCallButton({ source, className, children }: { source: string; className?: string; children: ReactNode }) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(source)} className={className}>
      {children}
    </button>
  );
}
