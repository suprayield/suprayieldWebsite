import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import HowItWorks from "@/components/HowItWorks";
import BuyerQuestionnaire from "@/components/questionnaire/BuyerQuestionnaire";
import Opportunities from "@/components/Opportunities";
import StrategicSection from "@/components/StrategicSection";
import BuyerStories from "@/components/BuyerStories";
import ForWho from "@/components/ForWho";
import Faq from "@/components/Faq";
import IntelligencePreview from "@/components/IntelligencePreview";
import About from "@/components/About";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import JsonLd from "@/components/intelligence/JsonLd";
import LandingView from "@/components/LandingView";
import { FAQ_ITEMS } from "@/lib/faq";
import { FOUNDER_NAME, ORG_NAME, SITE_URL } from "@/lib/site";

/** Structured data mirrors visible content only: no reviews, ratings or unverified business claims. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORG_NAME,
      url: SITE_URL,
      founder: { "@id": `${SITE_URL}/#supra-mitra` },
      areaServed: { "@type": "Country", name: "Australia" },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#supra-mitra`,
      name: FOUNDER_NAME,
      jobTitle: "Founder",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: ORG_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-AU",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <LandingView />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <BuyerQuestionnaire />
        <Opportunities />
        <StrategicSection />
        <BuyerStories />
        <ForWho />
        <About />
        <IntelligencePreview />
        <Faq />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
