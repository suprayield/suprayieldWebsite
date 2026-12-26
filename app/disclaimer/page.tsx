import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "General information disclaimer for the SupraYield website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="Everything on this website is general information. Please read this before relying on any of it."
    >
      <h2>Not advice</h2>
      <p>The website, the Supra chat assistant, the buyer questionnaire and the Property Intelligence articles provide general information only. They are not financial, credit, legal, tax, accounting or investment advice, and they do not take your objectives, finances or needs into account. Get advice from suitably qualified professionals before making decisions.</p>

      <h2>No guarantees</h2>
      <p>Property outcomes are not guaranteed. Examples, scenarios and figures shown on this site are illustrative or hypothetical. They are not forecasts, and they are not a typical or guaranteed result. Rental yield is not cash flow, and strong yield, growth or value-add potential do not guarantee a good outcome. Any improvement or development idea depends on planning, building rules, approvals, costs and the market.</p>

      <h2>Illustrative scenarios are not reviews</h2>
      <p>The buyer stories on this website are illustrative scenarios, not customer testimonials.</p>

      <h2>Automated tools</h2>
      <p>Supra, the chat assistant on this website, is an automated, rule-based guide with prepared responses. It is not a live person and it does not provide advice. The buyer questionnaire only records the answers you choose to help prepare for a conversation. It does not assess eligibility, borrowing capacity or suitability.</p>

      <h2>Services and licensing</h2>
      <p>Which services SupraYield can provide in each Australian state or territory depends on applicable licensing, registration and local service arrangements. Nothing on this website is an offer to provide a service in a place where that is not permitted. Ask during a consultation what applies to you.</p>

      <h2>Fees</h2>
      <p>This website does not publish fees. Fees depend on the scope of work and are discussed and agreed before work begins.</p>

      <h2>Bookings</h2>
      <p>A consultation is booked only when Calendly confirms it by email. Opening the booking window does not book anything.</p>

      <h2>Third-party links and content</h2>
      <p>Links to other websites are provided for convenience. SupraYield is not responsible for third-party content.</p>
    </LegalPage>
  );
}
