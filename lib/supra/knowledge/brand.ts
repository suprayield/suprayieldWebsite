/** Brand, buyer advocacy and service facts. Only statements already published on the site or in the approved specification. */
import { AFTERCARE_LINE, AGENCY_LINE, COVERAGE_LINE, FEES_LINE, LICENCE, LICENSING_NOTE, OBLIGATION_LINE, SERVICES_LINE, STATES } from "../../business";
import { FAQ_ITEMS } from "../../faq";
import type { Entry } from "./types";

/** FAQ answers are the single source of truth: reuse them rather than rewording. */
export const faq = (id: string): string => FAQ_ITEMS.find((f) => f.id === id)!.a;

export const brand: Record<string, Entry> = {
  about: {
    text: "SupraYield is a buyer's agency providing support Australia-wide, led by Supra Mitra. It searches for, researches and shortlists properties, coordinates due diligence and assists with negotiations and auction bidding. The approach is research-led and numbers-conscious: look past the listing, understand the numbers and make a more informed decision.\n\nFees depend on the scope of work, and an initial consultation carries no obligation to proceed. I don't quote credentials, licences or past results I can't verify.",
    cta: true,
  },
  advocacy: {
    text: `SupraYield operates as a buyer's agency: it works for the buyer, not the seller. ${SERVICES_LINE} The final decision always stays with you.`,
    cta: true,
  },
  services: { text: `${AGENCY_LINE} ${SERVICES_LINE} It also helps assess renovation, subdivision and dual-occupancy potential. ${AFTERCARE_LINE} ${FEES_LINE}`, cta: true },
  coverage: { text: `Yes. ${COVERAGE_LINE} That is ${STATES.join(", ")}. ${LICENSING_NOTE}`, cta: true },
  negotiation: { text: "Yes. SupraYield assists with property purchase negotiations within the agreed scope of work. No particular price or outcome is guaranteed.", cta: true },
  auction: { text: "Yes. SupraYield provides auction bidding assistance. The arrangements and applicable requirements can be discussed during your consultation.", cta: true },
  noGuarantee: { text: "No. SupraYield assists with negotiations and auction bidding, but no price, auction result or purchase can be guaranteed. The final decision always stays with you.", cta: true },
  saleMethod: { text: "Neither is automatically better. An auction purchase is usually unconditional, while a private treaty sale can leave room to negotiate conditions; rules such as cooling-off differ by state, so confirm them with a conveyancer. SupraYield assists with both negotiations and auction bidding.", cta: true },
  auctionPrep: { text: "SupraYield assists with auction bidding. Before an auction, set your maximum price, have the contract reviewed by a qualified professional, arrange inspections and finance, and check the bidder registration and written authority rules for that state. An auction purchase is usually unconditional, so do this before the day.", cta: true },
  search: { text: "Yes. SupraYield can research and shortlist properties based on your buying objectives, preferred location and budget.", cta: true, recap: true, chips: [{ label: "I want to invest" }, { label: "A home to live in" }] },
  shortlist: { text: "Yes. SupraYield shortlists actual properties against your brief, so you can concentrate on the ones that fit your objectives, location and budget.", cta: true, recap: true },
  compare: { text: "Yes. SupraYield can help you compare properties on the same basis: comparable sales, condition, rental evidence, costs, risks and any renovation or subdivision potential. It does not guarantee how any of them will perform.", cta: true, recap: true },
  aftercare: { text: `${AFTERCARE_LINE} Those professionals provide their own advice and services.`, cta: true },
  obligation: { text: `No. ${OBLIGATION_LINE} ${FEES_LINE}`, cta: true },
  licensing: { text: `${LICENCE.holder} holds an individual Western Australian ${LICENCE.type}, number ${LICENCE.number}, with an expiry date of ${LICENCE.expires}. It is not a company licence. I can't confirm licences or registrations for other states or territories. ${LICENSING_NOTE}`, cta: true, link: { label: "See licensing and credentials", href: "/#licensing" } },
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
