import Link from "next/link";

const COVERAGE = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"];

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Left */}
      <div className="flex flex-col justify-end px-6 sm:px-8 lg:px-16 pb-24 pt-36 sm:pt-40 relative z-10">
        <p
          className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold-ink mb-6 flex items-center gap-4 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          <span className="block w-10 h-px bg-gold" aria-hidden="true" />
          Property Intelligence / Value Discovery
        </p>

        <p
          className="mb-8 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.18s", animationFillMode: "forwards" }}
        >
          <span className="block font-cormorant text-2xl italic text-ink">Hi, I&apos;m Supra Mitra.</span>
          <span className="block text-[0.95rem] text-muted">Australia-wide buyer&apos;s agent &amp; property investor.</span>
        </p>

        <h1
          className="font-cormorant font-light leading-[1.0] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-ink mb-10 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
        >
          <em className="italic text-gold-deep">Untapping</em>
          <br />intrinsic value
          <br />hiding in plain sight
        </h1>

        <p
          className="text-base leading-relaxed text-muted max-w-md mb-12 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          I help buyers look beyond the listing: to understand the numbers, uncover value
          and make a more informed property decision anywhere in Australia.
        </p>

        <div
          className="flex flex-wrap gap-x-8 gap-y-5 items-center opacity-0 animate-fade-up"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <Link
            href="#buyer-brief"
            className="bg-ink text-paper font-mono text-[0.72rem] tracking-[0.18em] uppercase px-8 sm:px-10 py-4 no-underline hover:bg-gold hover:text-ink transition-colors duration-200"
          >
            Let&apos;s talk about your next purchase
          </Link>
          <Link
            href="#how"
            className="font-mono text-[0.72rem] tracking-[0.15em] uppercase text-muted no-underline flex items-center gap-2 hover:text-ink transition-colors duration-200 after:content-['→']"
          >
            Learn How
          </Link>
        </div>
        <p
          className="mt-5 font-mono text-[0.66rem] tracking-[0.1em] text-muted opacity-0 animate-fade-up"
          style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
        >
          A few quick questions first. Then we can talk one to one.
        </p>
      </div>

      {/* Right: hero visual (decorative) */}
      <div className="relative overflow-hidden hidden lg:block" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9bfa8] via-[#a89880] to-[#7a6e5e] flex items-center justify-center">
          <div className="absolute inset-0 opacity-15">
            <svg viewBox="0 0 600 700" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <line x1="0" y1="350" x2="600" y2="350" stroke="white" strokeWidth="1" />
              <line x1="300" y1="0" x2="300" y2="700" stroke="white" strokeWidth="1" />
              <rect x="100" y="150" width="200" height="200" fill="none" stroke="white" strokeWidth="1.5" />
              <rect x="300" y="150" width="200" height="200" fill="none" stroke="white" strokeWidth="0.75" />
              <rect x="300" y="350" width="200" height="200" fill="none" stroke="white" strokeWidth="0.75" />
              <circle cx="300" cy="350" r="120" fill="none" stroke="white" strokeWidth="0.5" />
              <line x1="100" y1="150" x2="500" y2="550" stroke="white" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-4/5">
              <rect x="40" y="200" width="140" height="120" fill="white" />
              <polygon points="40,200 110,130 180,200" fill="white" />
              <rect x="80" y="270" width="30" height="50" fill="#b8923a" />
              <rect x="120" y="250" width="40" height="35" fill="#b8923a" />
              <line x1="210" y1="120" x2="210" y2="340" stroke="#b8923a" strokeWidth="3" strokeDasharray="8,4" />
              <rect x="220" y="200" width="140" height="120" fill="white" />
              <polygon points="220,200 290,130 360,200" fill="white" />
              <rect x="260" y="270" width="30" height="50" fill="#b8923a" />
              <rect x="300" y="250" width="40" height="35" fill="#b8923a" />
            </svg>
          </div>
        </div>

        {/* Coverage card (replaces an unverified "latest acquisition" figure) */}
        <div className="absolute bottom-16 -left-12 bg-paper p-6 w-72 shadow-2xl z-10">
          <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-gold-ink mb-3">Australia-wide search</p>
          <p className="font-cormorant text-2xl font-semibold text-ink leading-tight">All states and territories</p>
          <ul className="mt-4 flex flex-wrap gap-1.5 list-none">
            {COVERAGE.map((c) => (
              <li key={c} className="bg-ink text-paper font-mono text-[0.6rem] tracking-[0.1em] px-2.5 py-1">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Representation depends on local licensing and service arrangements.</p>
        </div>
      </div>
    </section>
  );
}
