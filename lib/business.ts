/**
 * Business facts confirmed by the owner (26 December 2026). Pages and the Supra assistant read
 * them from here so they stay consistent. SupraYield operates as a buyer's agency. Licence numbers,
 * registrations, legal entities and state credentials have NOT been evidenced: never add them, or
 * any "licensed" wording, until the documents have been checked.
 */
export const STATES = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"];

export const SERVICES = [
  "Property search",
  "Research and shortlisting",
  "Identifying suitable opportunities",
  "Due diligence coordination",
  "Purchase negotiation",
  "Auction bidding assistance",
  "Renovation and value-add assessment",
  "Subdivision and dual-occupancy assessment",
  "Planner and architect introductions after settlement",
];

export const AGENCY_LINE = "SupraYield is a buyer's agency providing property buying support Australia-wide.";
export const COVERAGE_LINE = "SupraYield provides property buying support Australia-wide, covering all eight states and territories.";
export const SERVICES_LINE = "SupraYield searches for, researches and shortlists properties, coordinates due diligence and assists with negotiations and auction bidding.";
export const FEES_LINE = "Fees depend on the scope of work.";
export const OBLIGATION_LINE = "An initial consultation carries no obligation to proceed.";
export const AFTERCARE_LINE = "After settlement, SupraYield can introduce you to relevant professionals, including town planners and architects.";
export const LICENSING_NOTE = "Licensing and registration requirements differ between states and territories, so ask what applies to your purchase.";

/**
 * The one licence supplied by the owner. It is an individual Western Australian licence: never
 * present it as a company licence or as covering Australia, and add no other licence without evidence.
 */
export const LICENCE = {
  holder: "Supratik (Supra) Mitra",
  type: "Real Estate & Business Agent Licence",
  number: "RA86738",
  entity: "Individual",
  jurisdiction: "Western Australia",
  expires: "11 March 2029",
  expiresISO: "2029-03-11",
  register: "https://www.wa.gov.au/organisation/service-delivery/real-estate-licensing-and-registration",
};
