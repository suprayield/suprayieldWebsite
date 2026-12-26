/** The guided journeys and the wording and suggested replies for each detail. */
import type { Chip, JourneyId, SlotKey, Slots } from "./types";

export const JOURNEYS: Record<JourneyId, { name: string; intro: string; slots: SlotKey[] }> = {
  investor: { name: "Property investor", intro: "Great, let's look at your investment.", slots: ["goal", "location", "budget", "finance", "timing", "valueAdd"] },
  firstHome: { name: "First-home buyer", intro: "Congratulations on looking at your first home. I'll keep it simple.", slots: ["firstHome", "location", "budget", "finance", "propertyType", "timing", "concerns"] },
  family: { name: "Family home", intro: "Let's work out what your family home needs to do for you.", slots: ["location", "household", "propertyType", "budget", "priorities", "timing", "finance"] },
  homeBuyer: { name: "Home to live in", intro: "Great, let's talk about your next home.", slots: ["location", "propertyType", "budget", "priorities", "timing", "finance"] },
  valueAdd: { name: "Renovation / value-add", intro: "Value-add ideas always need property-by-property checks, so let's narrow yours down.", slots: ["valueAdd", "location", "budget", "timing", "finance"] },
  existingOwner: { name: "Existing owner", intro: "Thanks, owning already shapes the next step.", slots: ["reason", "objective", "location", "budget", "timing"] },
};

export const SLOT_LABELS: Record<SlotKey, string> = {
  goal: "Investment goal", location: "Location", budget: "Budget", finance: "Finance", timing: "Timeframe",
  propertyType: "Property type", valueAdd: "Value-add interest", household: "Family needs", priorities: "Priorities",
  concerns: "Main concern", firstHome: "First-home buyer", reason: "Reason", objective: "Objective",
};

export function question(slot: SlotKey, journey: JourneyId): string {
  switch (slot) {
    case "goal": return "Are you looking for rental income, long-term growth, or a combination of both?";
    case "location": return "Are there any Australian locations you're particularly interested in?";
    case "budget": return "What approximate budget are you considering? A rough range is fine.";
    case "finance": return "Where are you up to with finance?";
    case "timing": return "When would you like to buy?";
    case "propertyType": return "What type of property do you have in mind?";
    case "valueAdd": return journey === "investor"
      ? "Are you interested in adding value, such as renovation, subdivision, dual occupancy or development?"
      : "Which kind of potential interests you most?";
    case "household": return "What does your family need from the home? For example bedrooms, outdoor space or schools.";
    case "priorities": return "What matters most to you about where and how you'll live?";
    case "concerns": return "What's your biggest concern about buying?";
    case "firstHome": return "Just to confirm, will this be your first home?";
    case "reason": return "What has you thinking about another purchase?";
    case "objective": return "Is the next purchase mainly for investment or for lifestyle?";
  }
}

const set = (slot: SlotKey, labels: string[]): Chip[] => labels.map((l) => ({ label: l, slot, value: l }));

export function chipsFor(slot: SlotKey): Chip[] {
  switch (slot) {
    case "goal": return set(slot, ["Rental income", "Long-term growth", "Growth and rental income", "Not sure yet"]);
    case "location": return set(slot, ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Anywhere in Australia"]);
    case "budget": return set(slot, ["Under $500k", "$500k–$750k", "$750k–$1m", "$1m–$1.5m", "Above $1.5m", "Not sure yet"]);
    case "finance": return set(slot, ["Pre-approved", "Cash buyer", "Speaking with a broker or bank", "Not started yet", "Prefer to discuss"]);
    case "timing": return set(slot, ["As soon as possible", "Within 3 months", "Within 3–6 months", "In 6+ months", "Just exploring"]);
    case "propertyType": return set(slot, ["House", "Townhouse", "Apartment or unit", "Not sure yet"]);
    case "valueAdd": return set(slot, ["Renovation", "Subdivision", "Dual occupancy", "Development potential", "Not a priority"]);
    case "household": return set(slot, ["3 bedrooms", "4+ bedrooms", "Near schools", "Outdoor space"]);
    case "priorities": return set(slot, ["Lifestyle and location", "Commute and transport", "Schools and family", "Future potential"]);
    case "concerns": return set(slot, ["Overpaying", "Understanding the process", "Choosing the right area", "Hidden problems"]);
    case "firstHome": return set(slot, ["Yes", "No"]);
    case "reason": return set(slot, ["Grow a portfolio", "Upsize or move", "Use my equity", "Just exploring"]);
    case "objective": return set(slot, ["Investment", "Lifestyle", "A bit of both"]);
  }
}

export const nextSlot = (journey: JourneyId, slots: Slots): SlotKey | undefined =>
  JOURNEYS[journey].slots.find((k) => slots[k] === undefined);
