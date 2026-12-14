import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/property-intelligence";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: true, follow: true },
};

/** Shared chrome for the Property Intelligence section (the root layout has none). */
export default function PropertyIntelligenceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
