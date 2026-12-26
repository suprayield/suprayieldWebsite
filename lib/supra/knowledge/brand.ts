/** Brand, buyer advocacy and service facts. Only statements already published on the site or in the approved specification. */
import { AFTERCARE_LINE, COVERAGE_LINE, FEES_LINE, LICENSING_NOTE, OBLIGATION_LINE, SERVICES_LINE, STATES } from "../../business";
import { FAQ_ITEMS } from "../../faq";
import type { Entry } from "./types";

/** FAQ answers are the single source of truth: reuse them rather than rewording. */
export const faq = (id: string): string => FAQ_ITEMS.find((f) => f.id === id)!.a;

export const brand: Record<string, Entry> = {
  about: {
    text: "SupraYield provides property buying support Australia-wide and is led by Supra Mitra. It coordinates property due diligence and assists with purchase negotiations. The approach is research-led and numbers-conscious: look past the listing, understand the numbers and make a more informed decision.\n\nFees depend on the scope of work, and an initial consultation carries no obligation to proceed. I don't quote credentials, licences or past results I can't verify.",
    cta: true,
  },
  advocacy: {
    text: "A buyer's agent works for the buyer, not the seller. That can include defining your brief, shortlisting properties, comparing sales and rental evidence, coordinating due diligence and supporting negotiation within an agreed scope. SupraYield's buying support includes coordinating due diligence and assisting with negotiations. The final decision always stays with you.",
  },
  services: { text: `${COVERAGE_LINE} ${SERVICES_LINE} ${AFTERCARE_LINE} ${FEES_LINE}`, cta: true },
  coverage: { text: `Yes. ${COVERAGE_LINE} That is ${STATES.join(", ")}. ${LICENSING_NOTE}`, cta: true },
  negotiation: { text: "Yes, SupraYield assists clients with property purchase negotiations. The final decision and the price you agree to stay with you, and no particular price or outcome is guaranteed. Fees depend on the scope of work.", cta: true },
  auction: { text: "SupraYield assists with property purchase negotiations. I can't confirm that this includes bidding at auction, so ask about that in a consultation.", cta: true },
  search: { text: `I can't confirm the details of a property search service here, so raise it in a consultation. What I can confirm: ${SERVICES_LINE} ${FEES_LINE}`, cta: true },
  aftercare: { text: `${AFTERCARE_LINE} Those professionals provide their own advice and services.`, cta: true },
  obligation: { text: `No. ${OBLIGATION_LINE} ${FEES_LINE}`, cta: true },
  licensing: { text: `I can't confirm specific licences or registrations here. ${LICENSING_NOTE} You can ask for the licence or registration details on a consultation and check them on that state's public register.`, cta: true },
  fees: { text: faq("fees") + " I can't quote a figure here.", cta: true },
  identity: {
    text: "I'm Supra, SupraYield's automated property assistant. I'm not a person, and I work from fixed rules and prepared answers. Supra Mitra, who leads SupraYield, is the person you'd speak with on a consultation.",
  },
  privacy: {
    text: "This chat runs in your browser. What you type isn't sent to SupraYield or any other service, and it's cleared when you refresh or close the page. Please don't enter personal or financial details.",
    link: { label: "Read the privacy summary", href: "/privacy" },
  },
  contact: { text: "The way to reach the SupraYield team is to book an introductory call. Pick a time that suits you and Calendly will email the confirmation.", cta: true },
  consultation: { text: "The first call covers your goals, budget range and timing, whether SupraYield's approach suits you, and sensible next steps. There's no obligation to proceed.", cta: true },
  booking: { text: "You can choose a time below. Your booking is only confirmed once Calendly confirms it by email.", cta: true },
};
