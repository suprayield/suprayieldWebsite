import Link from "next/link";

const links: [string, string][] = [
  ["Property Intelligence", "/property-intelligence"],
  ["Privacy", "#"],
  ["Disclaimer", "#"],
  ["Contact", "#"],
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/[0.06] px-8 lg:px-16 py-8 flex flex-col sm:flex-row justify-between items-center gap-6">
      <span className="font-cormorant text-lg font-light tracking-widest text-white/40">
        Supra<span className="text-gold italic">Yield</span>
      </span>

      <p className="font-mono text-[0.62rem] tracking-[0.1em] text-white/30 text-center">
        © {new Date().getFullYear()} SupraYield Pty Ltd. Buyer&apos;s Agent — Lic. 12345678
      </p>

      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 list-none">
        {links.map(([l, href]) => (
          <li key={l}>
            <Link
              href={href}
              className="font-mono text-[0.62rem] tracking-[0.12em] uppercase text-white/25 no-underline hover:text-gold transition-colors duration-200"
            >
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
