import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import BookingProvider from "@/components/booking/BookingProvider";
import SupraDock from "@/components/supra/SupraDock";
import SupraProvider from "@/components/supra/SupraProvider";
import { FOUNDER_NAME, IS_NON_PRODUCTION_DEPLOY, SITE_URL } from "@/lib/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const TITLE = "SupraYield | Australia-wide Buyer's Agent for Property Investors & Home Buyers";
const DESCRIPTION =
  "Australia-wide buyer's agency led by Supra Mitra: property search, shortlisting, due diligence, negotiation and auction bidding assistance.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | SupraYield" },
  description: DESCRIPTION,
  applicationName: "SupraYield",
  authors: [{ name: FOUNDER_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "SupraYield",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  // Preview and staging deployments are never indexed.
  robots: IS_NON_PRODUCTION_DEPLOY ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f5f2e9", interactiveWidget: "resizes-content" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Warm up connections to Calendly so the booking calendar loads faster */}
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://calendly.com" />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <BookingProvider>
          <SupraProvider>
            {children}
            <SupraDock />
          </SupraProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
