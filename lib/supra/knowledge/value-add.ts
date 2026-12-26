/** Opportunity and value-add concepts, matching the Opportunities section. Potential is never presented as a promise. */
import { faq } from "./brand";
import type { Entry } from "./types";

export const valueAdd: Record<string, Entry> = {
  renovation: { text: "SupraYield can help assess renovation and value-add potential. A renovation strategy looks for properties priced on their current condition. " + faq("value-add") },
  subdivision: { text: "SupraYield can help assess subdivision potential. Subdivision means splitting one lot into more than one title. Corner blocks, battleaxe lots and larger lots can be candidates, but every split depends on zoning, council approval, services and cost. It needs checking property by property." },
  dualOccupancy: { text: "SupraYield can help assess dual-occupancy potential. " + faq("dual-income") },
  development: { text: "SupraYield can help assess development potential. Development potential means a site may suit townhouses, villas or a small apartment project where zoning, access and lot shape align. It is always subject to town planning approval and a feasibility check." },
  rezoning: { text: "Some sites sit near possible zone changes or infrastructure corridors. Future planning decisions are uncertain, so this is a higher-risk idea that needs careful, independent advice." },
  offMarket: { text: "Some properties sell without public marketing. Off-market isn't the same as below-market, so each one still has to be assessed on its merits." },
};
