"use client";

import { useBooking } from "@/components/booking/BookingProvider";

/** Footer "Contact" entry: opens the existing booking flow (no unverified email or phone is published). */
export default function FooterBookLink({ className }: { className?: string }) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking("footer")} className={className}>
      Contact / Book a call
    </button>
  );
}
