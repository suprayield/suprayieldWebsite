import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import HowItWorks from "@/components/HowItWorks";
import Opportunities from "@/components/Opportunities";
import CaseStudy from "@/components/CaseStudy";
import ForWho from "@/components/ForWho";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <HowItWorks />
        <Opportunities />
        <CaseStudy />
        <ForWho />
        <Testimonials />
        <About />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
