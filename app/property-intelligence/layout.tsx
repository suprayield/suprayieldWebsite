import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IS_NON_PRODUCTION_DEPLOY, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Preview/staging deployments are never indexed; production is.
  robots: IS_NON_PRODUCTION_DEPLOY ? { index: false, follow: false } : { index: true, follow: true },
};

/** Shared chrome for the Property Intelligence section. */
export default function PropertyIntelligenceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cursor />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
