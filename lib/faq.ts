/**
 * Homepage FAQ: the 18 questions from the specification, in four groups.
 * Single source of truth for the visible FAQ and the FAQPage structured data (they must match exactly).
 * Statements about what SupraYield "can" do are subject to owner confirmation of service scope.
 * No fees, licences or guarantees are stated.
 */
export type FaqItem = { id: string; q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "cash-flow-growth",
    title: "Cash flow, yield and growth",
    items: [
      {
        id: "high-cash-flow",
        q: "How do I find a high cash-flow investment property in Australia?",
        a: "Separate rental yield from actual cash flow. Compare achievable rent with vacancy, rates, insurance, management, maintenance and financing costs. Then check whether any income improvement is actually feasible. Strong gross yield does not guarantee positive cash flow.",
      },
      {
        id: "yield-vs-cash-flow",
        q: "What is the difference between high rental yield and positive cash flow?",
        a: "Gross yield is annual rent divided by purchase price. Cash flow is income remaining after cash expenses, including applicable loan repayments. A high-yield property can still have negative cash flow. For improvements, consider yield on total project cost.",
      },
      {
        id: "income-and-growth",
        q: "Can I buy an investment property for both rental income and capital growth?",
        a: "They are different objectives. Assess rental demand, comparable sales, supply, affordability and condition separately, then model holding costs and downside scenarios. Neither objective is guaranteed.",
      },
    ],
  },
  {
    id: "value-add",
    title: "Value-add, renovation and income improvement",
    items: [
      {
        id: "value-add",
        q: "How do I find undervalued properties with renovation or value-add potential?",
        a: "Compare recent comparable sales, usable area, layout, improvement costs, likely finished value, rental evidence and time to complete. Not every tired house is a bargain.",
      },
      {
        id: "dual-income",
        q: "Can a buyer's agent help find a dual-income or granny flat property in Australia?",
        a: "Look at both existing and potential additional accommodation. Feasibility depends on planning, building rules, approved use, services, safety, costs and demand. Treat a second income stream as hypothetical pending relevant checks and approvals.",
      },
      {
        id: "renovation-rental-uplift",
        q: "How can I estimate whether a renovation will increase rental income?",
        a: "Compare rents for similar renovated and unrenovated properties, establish the project budget, account for vacancy during works and allow contingency. Projections are not guarantees.",
      },
    ],
  },
  {
    id: "buying-process",
    title: "Buying process and due diligence",
    items: [
      {
        id: "first-investment-property",
        q: "How do I buy my first investment property in Australia?",
        a: "Clarify budget, financing, goals, timeframe and expenses. Compare locations and properties, arrange independent inspections and legal review, and establish assumptions before an offer.",
      },
      {
        id: "due-diligence",
        q: "What should I check before buying an investment property?",
        a: "Consider title, contract, building and pest condition, comparable sales, rent, recurring costs, insurance, planning constraints and tenancy. Use qualified specialists for legal, planning and building matters.",
      },
      {
        id: "finance-pre-approval",
        q: "Do I need finance pre-approval before contacting SupraYield?",
        a: "No. You can discuss aims before pre-approval. Confirm available funds or obtain qualified lending guidance before making offers.",
      },
      {
        id: "property-assessment",
        q: "Can SupraYield assess a property I have already found?",
        a: "You can raise it in an introductory consultation. Bring the listing and your objectives, and ask what assessment is offered. Comparable sales, rental evidence, improvement options and due diligence are all worth discussing.",
      },
    ],
  },
  {
    id: "interstate-working-with-us",
    title: "Interstate buying and working with SupraYield",
    items: [
      {
        id: "states-and-territories",
        q: "Which states and territories does SupraYield help buyers explore?",
        a: "SupraYield's focus is Australia-wide, and the search is shaped by your goals rather than a fixed city. What can be provided in a particular state or territory depends on local licensing, so confirm this in a consultation.",
      },
      {
        id: "interstate",
        q: "Can I buy an investment property interstate without visiting in person?",
        a: "Remote buying can use walkthroughs, independent inspections, local evidence and electronic communication. Ask who will coordinate each step, and obtain appropriate specialist advice.",
      },
      {
        id: "compare-across-states",
        q: "Can a buyer's agent compare investment properties across Australian states?",
        a: "To compare properties fairly, look at acquisition costs, income, condition and risks on the same basis, reflecting local duties, holding costs, rules and market evidence.",
      },
      {
        id: "overseas-buyers",
        q: "Can I buy Australian property while living overseas?",
        a: "Start with an introductory consultation. Eligibility, financing, foreign-investment and tax requirements depend on circumstances; refer specialist questions to qualified professionals.",
      },
      {
        id: "what-a-buyers-agent-does",
        q: "What does an Australia-wide buyer's agent do for an investor?",
        a: "A buyer's agent acts for the buyer. Services vary and can include defining the brief, identifying properties, comparing evidence, coordinating due diligence and negotiating. Confirm what any provider, including SupraYield, offers and is licensed to do where you are buying. The final decision remains with the buyer.",
      },
      {
        id: "is-a-buyers-agent-worth-it",
        q: "Is it worth using a buyer's agent to buy an investment property?",
        a: "It may help buyers who lack time, buy remotely or seek structured research and negotiation support. Compare fees and deliverables with doing the work yourself, and ask whom the agent represents.",
      },
      {
        id: "fees",
        q: "How much does SupraYield charge for its property buying service?",
        a: "Fees are not published on this website. Ask about cost and scope in a consultation, and agree terms in writing before any work begins.",
      },
      {
        id: "book-a-consultation",
        q: "How do I book a consultation with Supra Mitra?",
        a: "Complete the guide or skip straight to booking. Discuss objectives, budget, timing and whether SupraYield fits.",
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);
