import { LICENCE, LICENSING_NOTE } from "@/lib/business";
import Link from "next/link";
import AustraliaMap from "./AustraliaMap";
import FooterBookLink from "./FooterBookLink";
import Wordmark from "./Wordmark";

const columns: { title: string; links: [string, string][] }[] = [
  { title: "Explore", links: [["How It Works", "/#how"], ["Opportunities", "/#opportunities"], ["Strategic Acquisitions", "/strategic-acquisitions"], ["Deal Lab", "/deal-lab"], ["Live Deals", "/live-deals"], ["Scenarios", "/#stories"], ["About", "/#about"]] },
  { title: "Resources", links: [["Property Intelligence", "/property-intelligence"], ["FAQs", "/#faq"], ["Buyer brief", "/#buyer-brief"]] },
  { title: "Legal", links: [["Privacy", "/privacy"], ["Disclaimer", "/disclaimer"]] },
];
const linkClass = "inline-flex min-h-[36px] items-center text-[0.85rem] text-paper/70 transition-colors hover:text-gold-light";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="container-site py-16">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Wordmark light />
            <p className="mt-4 max-w-xs text-[0.85rem] leading-relaxed text-paper/65">
              Australia-wide buyer&apos;s agency, led by Supra Mitra.
            </p>
            <FooterBookLink className="btn mt-5 border border-gold/50 text-paper hover:bg-gold hover:text-ink" />
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-light">{c.title}</p>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}><Link href={href} className={linkClass}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-8 border-t border-white/10 pt-6 text-[0.75rem] leading-relaxed text-paper/55 md:flex-row md:items-center md:justify-between">
          <div>
          <p>
            General information only. Not financial, legal or tax advice. Property outcomes are not guaranteed.{" "}
            {LICENSING_NOTE}
          </p>
          <p className="mt-3">
            <Link href="/#licensing" className="underline underline-offset-4 hover:text-gold-light">
              {LICENCE.holder} · WA {LICENCE.type} {LICENCE.number}
            </Link>{" "}
            (individual licence)
          </p>
          <p className="mt-3">© {new Date().getFullYear()} SupraYield.</p>
          </div>
          <AustraliaMap className="w-40 shrink-0 self-center text-gold/60 lg:w-52" />
        </div>
      </div>
    </footer>
  );
}
