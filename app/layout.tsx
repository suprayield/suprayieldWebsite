import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, Archivo_Narrow } from "next/font/google";
import "./globals.css";
import BookingProvider from "@/components/booking/BookingProvider";
import Chatbox from "@/components/chatbox/Chatbox";
import { FOUNDER_NAME, IS_NON_PRODUCTION_DEPLOY, SITE_URL } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const archivo = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const TITLE = "SupraYield | Australia-wide Buyer's Agent for Property Investors & Home Buyers";
const DESCRIPTION =
  "Australia-wide property buying and investment support led by Supra Mitra. Understand the numbers, uncover value and book an introductory consultation.";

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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        {/* Warm up connections to Calendly so the booking calendar loads faster */}
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
      </head>
      <body
        className={`${cormorant.variable} ${dmMono.variable} ${archivo.variable} font-archivo bg-paper text-ink antialiased noise-overlay`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-[0.7rem] focus:uppercase focus:tracking-[0.15em] focus:text-paper"
        >
          Skip to main content
        </a>
        <BookingProvider>
          {children}
          <Chatbox />
        </BookingProvider>
      </body>
    </html>
  );
}
