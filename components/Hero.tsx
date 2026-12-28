import Image from "next/image";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import SupraChat from "@/components/supra/SupraChat";
import { LANDING_IMAGES } from "@/lib/landing-images";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Backdrop: a top band on small screens, the whole hero from lg. Paper washes keep the text readable. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(76px+min(52vw,320px))] lg:bottom-0 lg:h-auto">
        <Image src={LANDING_IMAGES.hero.src} alt={LANDING_IMAGES.hero.alt} fill sizes="(min-width: 1024px) 120vw, 100vw" loading="eager" fetchPriority="high" className="object-cover object-[72%_50%] lg:object-[100%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,242,233,.82)_0%,rgba(245,242,233,0)_38%,rgba(245,242,233,0)_60%,#f5f2e9_96%)] lg:hidden" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#f5f2e9_0%,rgba(245,242,233,.93)_34%,rgba(245,242,233,.68)_50%,rgba(245,242,233,0)_70%)] lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-36 bg-gradient-to-b from-paper/95 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-paper to-transparent lg:block" />
      </div>
      {/* A single soft wash of gold behind the assistant. */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[-12%] top-[-10%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(185,154,82,.18),transparent)]" />

      <div className="container-site relative grid min-h-[min(100svh,920px)] grid-cols-1 items-center gap-12 pb-16 pt-[calc(76px+min(50vw,310px))] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pb-12 lg:pt-28">
        <div>
          <p className="eyebrow mb-6">Property intelligence / Buyer advocacy</p>
          <h1 id="hero-heading" className="font-display text-[clamp(2.15rem,10.4vw,4.5rem)] lg:text-[clamp(3rem,5.6vw,5.25rem)] leading-[1.02] text-ink">
            <span className="block">See the opportunity.</span>
            <span className="block">Understand the value.</span>
            <span className="block italic text-gold-deep">Buy with confidence.</span>
          </h1>
          <p className="lede mt-7 max-w-lg">
            An Australia-wide buyer&apos;s agency that helps you look beyond the listing: search for property, understand
            its potential, then negotiate or bid with a clear head.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookCallButton source="hero" className="btn-primary">Book a Property Consultation</BookCallButton>
            <Link href="#how" className="btn-secondary">Explore How It Works</Link>
          </div>
        </div>

        <div id="supra" className="scroll-mt-24">
          <SupraChat className="mx-auto h-[min(600px,calc(100svh-6.5rem))] min-h-[360px] w-full max-w-[520px] lg:mr-0 lg:h-[min(660px,calc(100svh-9.5rem))] lg:min-h-[520px]" />
        </div>
      </div>
    </section>
  );
}
