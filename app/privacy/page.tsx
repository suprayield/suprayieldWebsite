import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the SupraYield website handles information, in plain language.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      intro="A plain-language summary of how this website handles information today. It is a summary of the site's current behaviour, not a substitute for professional advice, and the business owner should review it with an adviser before relying on it."
    >
      <h2>What this website collects</h2>
      <ul>
        <li><strong>The Supra chat assistant and the buyer questionnaire.</strong> What you type or choose stays in your browser while the page is open. They are not sent to SupraYield or to any other service, they are not saved, and they disappear when you refresh or close the page.</li>
        <li><strong>Booking a call.</strong> If you book, you enter your email address and choose a time in Calendly, an external scheduling service. Calendly receives what you enter and handles the booking, confirmation emails and calendar invitations under its own privacy terms. SupraYield sees the booking details that Calendly provides to the account holder.</li>
        <li><strong>Copying your buyer brief.</strong> If you copy your brief and paste it into an optional booking question, you are choosing to share it. Do not include sensitive personal or financial details.</li>
        <li><strong>Analytics.</strong> The site has no analytics service switched on at the time of writing. If one is added, it will count events such as page views and button clicks without names, email addresses or your questionnaire answers, and this page will be updated.</li>
      </ul>

      <h2>What we ask you not to share</h2>
      <p>Please do not enter financial statements, credit information, identification documents, passwords or loan account details into any part of this website.</p>

      <h2>Hosting and third parties</h2>
      <p>The website is hosted by Vercel. Booking is provided by Calendly. These providers process technical data (such as IP address and device information) to deliver their services.</p>

      <h2>Your choices</h2>
      <p>You can use the website, the chat and the questionnaire without giving any personal details. You can book a call without completing the questionnaire. To ask about, correct or delete information held from a booking, contact SupraYield through the booking process.</p>

      <h2>General information only</h2>
      <p>The content of this website is general information. It is not financial, legal or tax advice and does not consider your personal circumstances.</p>

      <h2>Changes</h2>
      <p>This summary will change if the website starts collecting or storing information in new ways, for example a contact form, CRM or reminder emails, which would need explicit consent and an updated notice.</p>
    </LegalPage>
  );
}
