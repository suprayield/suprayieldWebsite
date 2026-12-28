/**
 * Landing page artwork. The number prefix in each filename is the owner's image number.
 * These are illustrative pictures, not listings or client properties, and the alt text must not say otherwise.
 */
const file = (name: string, alt: string) => ({ src: `/images/landing/${name}.webp`, alt });

export const LANDING_IMAGES = {
  hero: file("01-hero-home", "Contemporary two-storey home with warm interior light, surrounded by greenery at sunset"),
  steps: [
    file("02-objectives-notebook", "Wooden house model, notebook, pen and coffee cup on a sunlit desk"),
    file("03-search-shortlist", "Magnifying glass over a lot plan, overlooking a leafy suburb and city skyline"),
    file("04-assess-plans", "Floor plans on a clipboard in the garden of a modern home"),
    file("05-support-purchase", "Handshake over a contract, with house keys and a house model on the table"),
  ],
  questionnaire: file("06-harbour-morning", "Sydney Opera House and Harbour Bridge in soft morning light"),
  opportunities: {
    addValue: file("07-add-value", "Room part-way through renovation, with a ladder and paint tins"),
    dualOccupancy: file("08-dual-occupancy", "Modern pair of side-by-side homes with separate front doors"),
    subdivision: file("09-subdivision", "Aerial view of a vacant block with a dashed line showing a possible two-lot split"),
    development: file("10-development", "Row of three new townhouses on a suburban street"),
    rezoning: file("11-rezoning", "Aerial illustration of an outlined site near outlines of possible future buildings"),
    offMarket: file("12-off-market", "House with a letterbox sign reading Off-Market"),
  },
  scenarios: file("13-scenarios-home", "Upper storey of a modern home with a balcony at sunset"),
  scenarioCards: {
    cashFlow: file("14-scenario-cash-flow", "Single-storey brick home with lights on at dusk"),
    renovation: file("15-scenario-renovation", "Ladder, plasterboard and paint tins inside a home being renovated"),
    interstate: file("16-scenario-interstate", "Passenger plane flying above a waterfront city skyline at sunset"),
  },
  about: file("17-harbour-dusk", "Sydney skyline, Opera House and Harbour Bridge across the water at dusk"),
  guides: [
    file("18-guide-cottage", "Weatherboard cottage with a white picket fence and front garden"),
    file("19-guide-renovation", "Brick home part-way through an exterior update, with a ladder and paint tins"),
    file("20-guide-weatherboard", "White weatherboard home with a front lawn and path"),
  ],
  cta: file("21-harbour-sunset", "Sydney Opera House and Harbour Bridge at sunset"),
};
