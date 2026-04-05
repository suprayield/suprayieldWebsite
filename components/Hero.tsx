import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Left */}
      <div className="flex flex-col justify-end px-8 lg:px-16 pb-24 pt-40 relative z-10">
        <p
          className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold mb-8 flex items-center gap-4 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          <span className="block w-10 h-px bg-gold" />
          Property Intelligence / Value Discovery
        </p>

        <h1
          className="font-cormorant font-light leading-[1.0] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-ink mb-10 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
        >
          <em className="italic text-gold">Untapping</em>
          <br />intrinsic value
          <br />hiding in plain sight
        </h1>

        <p
          className="text-base leading-relaxed text-muted max-w-md mb-12 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          Supra Yield sources properties where the seller hasn't yet realised
          the full potential — dual occupancy, subdivision, and development
          plays priced at single-use value.
        </p>

        <div
          className="flex flex-wrap gap-6 items-center opacity-0 animate-fade-up"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <Link
            href="#contact"
            className="bg-ink text-paper font-mono text-[0.72rem] tracking-[0.18em] uppercase px-10 py-4 no-underline hover:bg-gold hover:text-ink transition-colors duration-200"
          >
            Start Your Search
          </Link>
          <Link
            href="#how"
            className="font-mono text-[0.72rem] tracking-[0.15em] uppercase text-muted no-underline flex items-center gap-2 hover:text-ink transition-colors duration-200 after:content-['→']"
          >
            Learn How
          </Link>
        </div>
      </div>

      {/* Right — hero visual */}
      <div className="relative overflow-hidden hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9bfa8] via-[#a89880] to-[#7a6e5e] flex items-center justify-center">
          {/* Geometric SVG overlay */}
          <div className="absolute inset-0 opacity-15">
            <svg
              viewBox="0 0 600 700"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <line x1="0" y1="350" x2="600" y2="350" stroke="white" strokeWidth="1" />
              <line x1="300" y1="0" x2="300" y2="700" stroke="white" strokeWidth="1" />
              <rect x="100" y="150" width="200" height="200" fill="none" stroke="white" strokeWidth="1.5" />
              <rect x="300" y="150" width="200" height="200" fill="none" stroke="white" strokeWidth="0.75" />
              <rect x="300" y="350" width="200" height="200" fill="none" stroke="white" strokeWidth="0.75" />
              <circle cx="300" cy="350" r="120" fill="none" stroke="white" strokeWidth="0.5" />
              <line x1="100" y1="150" x2="500" y2="550" stroke="white" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Dual-occ illustration */}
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

        {/* Floating property card */}
        <div className="absolute bottom-16 -left-12 bg-paper p-6 w-72 shadow-2xl animate-float-card z-10">
          <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-2">
            Latest Acquisition
          </p>
          <p className="font-cormorant text-4xl font-semibold text-ink">$780K</p>
          <p className="text-xs text-muted mt-1">3br home — dual occ potential</p>
          <span className="inline-block mt-4 bg-sage text-white font-mono text-[0.6rem] tracking-[0.1em] uppercase px-3 py-1">
            Est. uplift +$340K
          </span>
        </div>
      </div>
    </section>
  );
}
