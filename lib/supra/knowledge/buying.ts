/** Buying process, research, due diligence, costs, finance, budget and location guidance. General information only. */
import { faq } from "./brand";
import type { Entry } from "./types";

export const buying: Record<string, Entry> = {
  process: {
    text: "In broad terms:\n1. Clarify your goals, budget and timing, and speak with a lender or broker.\n2. Research locations and shortlist properties.\n3. Check comparable sales, inspections and the contract with qualified specialists.\n4. Make an offer or bid, then work through to settlement.\n\nSupraYield can search and shortlist, coordinate due diligence, and assist with negotiation or auction bidding.",
    link: { label: "See how it works", href: "/#how" },
  },
  research: { text: "Yes. SupraYield researches and shortlists properties, for investors and home buyers. Research means comparing recent sales and rents, checking zoning, lot size and council overlays, and testing holding costs and downside scenarios, so the assumptions are clear before you commit.", recap: true },
  dueDiligence: { text: "SupraYield coordinates property due diligence. " + faq("due-diligence") + " Fees depend on the scope of work.", cta: true },
  buyingCosts: {
    text: "Beyond the price, allow for items such as transfer (stamp) duty, legal or conveyancing fees, building and pest inspections, lender costs, insurance and adjustments at settlement. Amounts vary by state and circumstances, so confirm them with a conveyancer and your lender.",
  },
  finance: { text: faq("finance-pre-approval") + " I can't assess borrowing capacity. A lender or mortgage broker can." },
  budget: { text: "A realistic budget covers the purchase price plus buying costs and, for investors, ongoing holding costs. A lender or broker can tell you what you can borrow. A rough range is enough to start a conversation." },
  location: { text: "SupraYield provides support in every state and territory, shaped by your goals rather than a fixed city. Which area suits you depends on budget, purpose and evidence, so I don't name hotspots here." },
  interstate: { text: faq("interstate") },
  overseas: { text: faq("overseas-buyers"), cta: true },
  goals: { text: faq("income-and-growth") },
  marketData: { text: "I don't have live market data, so I can't quote current prices, yields, rates or forecasts. The team can discuss current evidence for your area on a call.", cta: true },
  returns: { text: "No return, growth or cash-flow outcome can be guaranteed. " + faq("yield-vs-cash-flow") },
  grants: { text: "Government grants, concessions and eligibility rules change and differ by state, so I won't guess. Check your state or territory revenue office, or ask your lender or conveyancer." },
  advice: { text: "Tax, SMSF, legal and financial questions need a qualified professional. SupraYield gives general property information and does not provide that advice." },
  evaluation: { text: faq("property-assessment"), cta: true },
  timeline: { text: "It varies with your finance, how long the search takes, the contract terms and the settlement period, so I can't give a reliable timeframe. A consultation can go through yours.", cta: true },
  selling: { text: "I'm set up to help with buying property rather than selling it. If selling is part of a next purchase, you can raise it in a consultation.", cta: true },
  renting: { text: "I'm set up to help with buying property, not finding a place to rent. If you're thinking of buying, or buying to rent out, I can help with that." },
  listings: { text: "I don't hold live listings in this chat. SupraYield searches for and shortlists properties against your brief, so tell me what you're after or raise it in a consultation.", cta: true },
};
