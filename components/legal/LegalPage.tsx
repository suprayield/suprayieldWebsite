import Link from "next/link";
import type { ReactNode } from "react";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

/** Shared shell for plain-language legal pages. */
export default function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <Cursor />
      <Navbar />
      <main id="main" className="bg-paper px-6 pb-24 pt-36 lg:px-16 lg:pt-40">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-gold-ink">SupraYield</p>
          <h1 className="mb-6 font-cormorant text-5xl font-light leading-[1.05] text-ink">{title}</h1>
          <p className="mb-10 border-l-2 border-gold pl-5 text-[1.05rem] leading-relaxed text-ink/80">{intro}</p>
          <div className="space-y-5 text-[1rem] leading-[1.75] text-ink/85 [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:font-cormorant [&_h2]:text-3xl [&_h2]:font-light [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
          <p className="mt-14">
            <Link href="/" className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink underline underline-offset-4 decoration-gold hover:text-gold-ink">
              ← Back to SupraYield
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
