"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Fires the privacy-safe `landing_view` event once per page load. No payload. */
export default function LandingView() {
  useEffect(() => {
    track("landing_view");
  }, []);
  return null;
}
