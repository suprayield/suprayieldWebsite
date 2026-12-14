import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, Archivo_Narrow } from "next/font/google";
import "./globals.css";
import BookingProvider from "@/components/booking/BookingProvider";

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

export const metadata: Metadata = {
  title: "Supra Yield — Unlock Hidden Property Value",
  description:
    "Supra Yield sources properties with dual occupancy, subdivision, and development potential priced at single-use value. Specialist buyer's agency.",
  keywords: [
    "buyer's agent",
    "dual occupancy",
    "subdivision",
    "property investment",
    "off-market",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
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
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
