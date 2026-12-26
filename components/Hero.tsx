import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import SupraChat from "@/components/supra/SupraChat";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* A single soft wash of gold behind the assistant. */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[-12%] top-[-10%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(185,154,82,.18),transparent)]" />

      <div className="container-site relative grid min-h-[min(100svh,920px)] grid-cols-1 items-center gap-12 pb-16 pt-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pb-12 lg:pt-28">
        <div>
          <p className="eyebrow mb-6">Property intelligence / Buyer advocacy</p>
          <h1 id="hero-heading" className="font-display text-[clamp(2.15rem,10.4vw,4.5rem)] lg:text-[clamp(3rem,5.6vw,5.25rem)] leading-[1.02] text-ink">
            <span className="block">See the opportunity.</span>
            <span className="block">Understand the value.</span>
            <span className="block italic text-gold-deep">Buy with confidence.</span>
          </h1>
          <p className="lede mt-7 max-w-lg">
            SupraYield helps buyers look beyond the listing: find property opportunities, understand their potential and
            make a more informed purchasing decision, anywhere in Australia.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookCallButton source="hero" className="btn-primary">Book a Property Consultation</BookCallButton>
            <Link href="#how" className="btn-secondary">Explore How It Works</Link>
          </div>
          <p className="mt-8 max-w-md border-l border-gold pl-4 text-[0.85rem] leading-relaxed text-muted">
            Led by <span className="font-semibold text-ink">Supra Mitra</span>, Australia-wide buyer&apos;s agent &amp; property investor.
          </p>
        </div>

        <div id="supra" className="scroll-mt-24">
          <SupraChat className="mx-auto h-[min(600px,82svh)] min-h-[480px] w-full max-w-[520px] lg:mr-0 lg:h-[min(660px,calc(100svh-9.5rem))] lg:min-h-[520px]" />
        </div>
      </div>
    </section>
  );
}
