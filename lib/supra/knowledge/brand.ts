/** Brand, buyer advocacy and service facts. Only statements already published on the site or in the approved specification. */
import { FAQ_ITEMS } from "../../faq";
import type { Entry } from "./types";

/** FAQ answers are the single source of truth: reuse them rather than rewording. */
export const faq = (id: string): string => FAQ_ITEMS.find((f) => f.id === id)!.a;

export const brand: Record<string, Entry> = {
  about: {
    text: "SupraYield is an Australia-wide property buying and investment support service led by Supra Mitra. The approach is research-led and numbers-conscious: look past the listing, understand the numbers and make a more informed decision.\n\nCredentials, licensing and past results are best confirmed directly on a call. I don't quote any I can't verify.",
    cta: true,
  },
  advocacy: {
    text: "A buyer's agent works for the buyer, not the seller. That can include defining your brief, shortlisting properties, comparing sales and rental evidence, coordinating due diligence and supporting negotiation within an agreed scope. What is offered, and where, depends on the provider and local licensing. The final decision always stays with you.",
  },
  services: { text: faq("what-a-buyers-agent-does") + " The exact services for your situation are confirmed in a consultation." },
  fees: { text: faq("fees") + " I can't quote a figure here.", cta: true },
  identity: {
    text: "I'm Supra, SupraYield's automated property assistant. I'm not a person, and I work from fixed rules and prepared answers. Supra Mitra, who leads SupraYield, is the person you'd speak with on a consultation.",
  },
  privacy: {
    text: "This chat runs in your browser. What you type isn't sent to SupraYield or any other service, and it's cleared when you refresh or close the page. Please don't enter personal or financial details.",
    link: { label: "Read the privacy summary", href: "/privacy" },
  },
  contact: { text: "The way to reach the SupraYield team is to book an introductory call. Pick a time that suits you and Calendly will email the confirmation.", cta: true },
  consultation: { text: "The first call covers your goals, budget range and timing, whether SupraYield's approach suits you, and sensible next steps.", cta: true },
  booking: { text: "You can choose a time below. Your booking is only confirmed once Calendly confirms it by email.", cta: true },
};
