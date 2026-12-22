import Link from "next/link";
import FooterBookLink from "./FooterBookLink";

const links: [string, string][] = [
  ["Property Intelligence", "/property-intelligence"],
  ["Privacy", "/privacy"],
  ["Disclaimer", "/disclaimer"],
];
const linkClass =
  "font-mono text-[0.66rem] tracking-[0.15em] uppercase text-white/70 no-underline hover:text-gold transition-colors duration-200";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/[0.06] px-6 sm:px-8 lg:px-16 py-10">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
        <span className="font-cormorant text-xl font-light tracking-widest text-white/80">
          Supra<span className="text-gold italic">Yield</span>
        </span>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 list-none items-center">
          {links.map(([l, href]) => (
            <li key={l}>
              <Link href={href} className={linkClass}>
                {l}
              </Link>
            </li>
          ))}
          <li>
            <FooterBookLink className={`${linkClass} min-h-[44px]`} />
          </li>
        </ul>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6 text-center">
        <p className="font-mono text-[0.64rem] tracking-[0.08em] text-white/60 leading-relaxed">
          © {new Date().getFullYear()} SupraYield. Supra Mitra, Australia-wide property buying and investment support.
        </p>
        <p className="mx-auto mt-3 max-w-3xl font-mono text-[0.62rem] tracking-[0.05em] text-white/55 leading-relaxed">
          General information only. Not financial, legal or tax advice. Property outcomes are not guaranteed.
          Services available in each state or territory depend on applicable licensing and local service arrangements.
        </p>
      </div>
    </footer>
  );
}
