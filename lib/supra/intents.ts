/**
 * Intent dictionary. Each rule is a regular expression over the normalised message with a weight:
 * explicit phrases weigh more than single keywords. Scores are sums of matched weights. They are not
 * probabilities and nothing here "understands" language.
 */
type Rule = [RegExp, number];

export const INTENTS = {
  greeting: [[/^how are you\b|^how is it going\b/, 3], [/^(hi|hello|hey|hiya|howdy|g'?day|good (morning|afternoon|evening)|yo)\b( there| supra)?/, 3]],
  thanks: [[/\b(thanks|thank you|appreciate it)\b/, 2]],
  goodbye: [[/^(bye|goodbye|see (you|ya)|that is all)\b/, 3]],
  identity: [[/\bwhat is your name\b|\bwho am i (talking|speaking|chatting) (to|with)\b|\bare you (a )?(real|human|person|bot|robot|ai|chat ?gpt|machine)\b|\b(who|what) are you\b|\bis this (a )?(real|human|bot|ai)\b/, 6]],
  help: [[/\b(what can (you|i) (do|ask|help)|how can you help|menu|topics|options)\b|^(can you )?help( me)?$/, 3], [/\bi (have|got) a question\b|^question$/, 4]],

  investment: [
    [/\binvest(ment|ing|or)? (property|house|home|apartment|unit)\b|\bproperty invest/, 6],
    [/\b(buy(ing)?|looking for|need|want) (a |an )?(rental|investment)\b/, 6],
    [/\brental property\b|\bproperty that (generates|earns|makes|produces) (an )?(income|money)\b|\b(generates?|produces?) (rental )?income\b/, 5],
    [/\bi (want|would like|am looking|plan|am planning|am keen) (to )?invest|\bfirst investment\b|\blooking (for|to) invest/, 6],
    [/\binvest(ment|ing|or)?\b/, 3], [/\b(passive income|negative(ly)? gear(ed|ing)?|positive(ly)? gear(ed|ing)?|portfolio)\b/, 3],
  ],
  firstHome: [
    [/\bfirst (home|house)\b|\bfirst home buyer\b|\bbuying my first (place|property)\b|\bmy first (place|property)\b/, 7],
  ],
  familyHome: [
    [/\bfamily (home|house|friendly)\b|\b(home|house) for (my|our|the) (family|kids)\b|\bgrowing family\b/, 7],
    [/\bfamily\b.{0,20}\b(home|house|buy|move|upsize)|\b(bigger|larger) (home|house)\b|\bupsiz/, 5],
  ],
  ownerOccupier: [
    [/\b(owner[- ]?occupier|(home|house|place|somewhere) to live( in)?|to live in|move into|our (own )?home|forever home)\b/, 6],
    [/\b(buy|buying|looking for|need|want) (a |my |our )?(new )?home\b/, 5], [/\bdownsiz/, 5],
  ],
  existingOwner: [
    [/\bi (already |currently )?(own|have) (a |an |my |one |two |\d )?(investment )?(property|properties|house|home|apartment|unit)\b/, 8],
    [/\b(already own|existing (property )?owner|my (current|existing) (property|home|house)|second property|next property|another property|use (my )?equity)\b/, 7],
  ],
  buyUnclear: [[/\b(buy|buying|purchase|looking for) (a |some |my )?(property|house|place|real estate)\b/, 2], [/^(property|real estate|buying)$/, 2]],

  renovation: [[/\brenovat|\bfixer|\brefurb|\bdo(er)?[- ]?up\b/, 5], [/\bvalue[- ]?add|\badd value\b|\bimprove (my|an|the|a) (existing )?(property|house|home)\b|\bunder[- ]?utili[sz]ed\b/, 4]],
  subdivision: [[/\bsub[- ]?divi|\bsplit (the |a )?(block|lot)\b/, 6]],
  dualOccupancy: [[/\bdual[- ]?(occ|income|key|living)|\bgranny flat|\bduplex|\bsecond dwelling|\btwo incomes?\b/, 6]],
  development: [[/\bdevelop(ment|ing)? (potential|site|opportunit|project)|\btownhouse site|\bknock ?down|\bdevelop\b|\bdevelopment\b/, 5]],
  rezoning: [[/\b(re[- ]?zon|zoning change|upzon)/, 6]],
  offMarket: [[/\boff[- ]?market\b/, 6]],
  opportunities: [[/\bopportunit(y|ies)\b|\bdeals?\b|\bwhat (do you|can you) (source|find)\b/, 3]],
  listings: [[/\b(listings?|properties (for sale|available)|what do you have (for sale|available)|show me (some )?(properties|houses|homes))\b/, 6]],

  research: [[/\b(research|analy[sz](e|is)|comparable sales|comparables|how do you (find|choose|select|pick)|property selection|choose (a|the right) property|select (a )?property)\b/, 4]],
  process: [[/\b(process|steps?|how does (buying|it) work|how it works|how do(es)? (i|you|we) (buy|start)|where do i (start|begin)|settlement|auction|make an offer)/, 4], [/\bhow (do|can) i (buy|purchase)\b|\b(buying|buy) property in australia\b/, 5]],
  dueDiligence: [[/\bdue diligence\b|\bbuilding (and|&)? ?pest\b|\bcoordinat\w*.{0,20}\binspection|\bpest inspection\b|\binspections?\b|\bwhat (should|do) i (check|look for)\b|\bcontract review\b/, 6]],
  buyingCosts: [[/\b(buying|purchase|upfront|closing|extra|hidden|other) costs?\b|\bstamp duty\b|\btransfer duty\b|\bconveyanc/, 6]],
  advocacy: [[/\bbuyer'?s? ?(agent|advocate|advocacy|agency)\b|\bwhy (use|hire) (a|an) (buyer|agent)\b/, 6]],
  services: [[/\b(services?|what (do you|does supra ?yield) (do|offer|provide))\b/, 3]],
  fees: [[/\b(pay|payment) (up ?front|in advance)\b|\b(what|how much) (does|do|will|would) [a-z -]{0,30}\bcost\b(?=.*\bnegotiation)|\bnegotiation[a-z -]{0,20}\bcost\b|\bhow much would it cost me\b/, 12], [/\b(fees?|charges?|pricing|price of (your|the) service|how much (do|does|is|would) (you|supra ?yield|it|your service)( cost| charge)?|cost of (your|the) service|commission)\b/, 6]],
  consultation: [[/\b(consultation|consult|intro(ductory)? call|first call|what happens (on|in) (the|a) call)\b/, 4]],
  booking: [[/\b(book|schedule|arrange|set up|make)\b.{0,20}\b(call|consult|consultation|meeting|appointment|time)\b|\bcalendly\b|^book$|\b(speak|talk|chat) (to|with) (someone|a person|supra|the team|you)\b/, 7]],
  contact: [[/\b(contact|phone( number)?|email address|call you|reach you|your (number|email|office|address))\b|\b(your|an|a) office\b|\bwhere are you (located|based)\b/, 6]],
  about: [[/\b(about (supra ?yield|you|your (company|business))|who is (supra|behind)|who (runs|owns) supra|supra mitra|what is supra ?yield|testimonials?|reviews?|past clients|track record|results)\b/, 6]],

  location: [[/\b(where (should|can|do|is)|best (suburb|area|location|place|city|state)|which (suburb|area|state|city)|what areas|locations?|interstate)\b/, 4]],
  interstate: [[/\binterstate\b|\bwithout (visiting|travel)/, 5]],
  overseas: [[/\b(overseas|expat|non[- ]?resident|foreign (buyer|investor)|from abroad|living abroad)\b/, 7]],
  budget: [[/\b(budget|how much (do i|can i|money)( need)?|afford|price range)\b/, 4]],
  finance: [[/\b(finance|loan|mortgage|broker|lender|pre[- ]?approv\w*|borrow(ing)?)\b/, 5], [/\bdeposit\b/, 4]],
  goals: [[/\b(growth|yield|cash[- ]?flow|rental income|which is better|strategy)\b/, 3]],
  marketData: [[/\b(median|market (trend|data|update|forecast)|property prices?|house prices?|prices? (going|rise|fall|drop)|is (now|it) a good time|will prices|rental yields? (in|for)|vacancy rate|interest rates?|boom|crash|hotspots?)\b/, 7]],
  returns: [[/\b(guarantee[ds]?|how much (will|can) i (make|earn)|expected returns?|what returns?|double my money)\b/, 7]],
  grants: [[/\b(grants?|first home (owner|guarantee)|fhog|concessions?|exemption|eligib\w*|government scheme)\b/, 9]],
  advice: [[/\b(negative(ly)?|positive(ly)?) gear(ed|ing)?\b/, 7], [/\b(tax|smsf|super(annuation)? fund|legal advice|financial advice|capital gains|depreciation)\b/, 6]],
  timeline: [[/\bhow long\b.{0,30}\b(buy|buying|purchase|process|take|settle|settlement)\b/, 8]],
  selling: [[/\b(sell|selling)\b.{0,20}\b(house|home|property|apartment|unit|it|mine)\b|\bi (want|need|am looking) to sell\b/, 8]],
  renting: [[/\b(to rent|for rent|renting)\b|\brental to live\b|\b(want|need|looking) (to|for) (rent|a rental to live)\b|\bfind (me )?a rental\b.{0,15}\blive\b/, 8]],
  licensing: [[/\blicen[cs](e|ed|es|ing)\b|\bregist(ered|ration)\b|\bare you (a )?(qualified|accredited)\b|\bqualifications?\b|\bcredentials\b/, 12]],
  obligation: [[/\bobligat\w*|\bdo i have to (proceed|sign|commit|go ahead)\b|\bwithout (committing|commitment)\b|\blocked in\b|\b(is|are) (the |a |your )?(initial |first )?(call|consultation) free\b|\bfree (call|consultation)\b/, 11]],
  coverage: [[/\b(do|does|can) (you|supra ?yield)\b.{0,25}\b(cover|help|work|operate|service|buy|assist)\b.{0,35}\b(nsw|new south wales|victoria|vic|queensland|qld|western australia|wa|south australia|sa|tasmania|tas|act|canberra|northern territory|nt|darwin|hobart|adelaide|perth|brisbane|melbourne|sydney|regional|australia[- ]?wide|all states|every state)\b|\b(which|what) states\b|\bdo you (cover|service)\b|\bservice (area|coverage)\b|\b(are you|is supra ?yield) available\b|\bi am (in|from|based in) [a-z ]{2,20} can you help\b/, 10]],
  negotiation: [[/\bnegotiat\w*|\bprivate (treaty|sale)\b|\b(get|getting) (me )?a (discount|better price|lower price)\b/, 8]],
  auction: [[/\bauctions?\b|\bbid(s|ding)?\b/, 9]],
  noGuarantee: [[/\b(guarantee\w*|promise\w*|definitely)\b.{0,30}\b(price|win|auction|discount|deal|cheaper|lower)\b|\b(win|price|discount)\b.{0,25}\bguarantee\w*/, 14]],
  saleMethod: [[/\bauction\b.{0,20}\b(or|vs|versus)\b.{0,20}\bprivate (treaty|sale)\b|\bprivate (treaty|sale)\b.{0,20}\b(or|vs|versus)\b.{0,20}\bauction\b/, 16]],
  search: [[/^(please )?(find|get) me\b.{0,40}\b(propert(y|ies)|houses?|homes?|apartments?|units?|townhouses?)\b/, 9], [/\b(you|supra ?yield|help( me)?)\b.{0,20}\b(find|finding|search|source|sourcing|shortlist|locate)\b(?!.{0,12}\b(out|right suburb)\b)/, 9], [/\b(property|home|house) search(es|ing)?\b|\b(find|finding) (me )?(some )?(propert(y|ies)|investment propert(y|ies))\b/, 6]],
  shortlist: [[/\bshort[- ]?list(s|ed|ing)?\b/, 10]],
  compare: [[/\bcompar(e|es|ing|ison)\b.{0,30}\b(propert(y|ies)|houses?|homes?|apartments?|units?|options?|listings?)\b(?!.{0,15}\bstates\b)/, 10]],
  auctionPrep: [[/\b(prepar\w*|get(ting)? ready|ready for)\b.{0,25}\bauction\w*|\bauction (preparation|prep|strategy|day)\b/, 13]],
  aftercare: [[/\bafter (settlement|settling|i (buy|settle|purchase)|the (purchase|sale))\b|\btown planners?\b|\barchitects?\b|\bsurveyor\b|\b(introduce|refer) me\b/, 9]],
  evaluation: [[/\b(assess|evaluate|check|review|second opinion|opinion on)\b.{0,30}\b(property|house|listing|unit|apartment|one)\b|\bi (have )?(already )?(found|seen) (a |the )?(property|house|place)\b/, 7]],
  privacy: [[/\b(privacy|my (data|information|details)|do you (store|save|keep|record))\b/, 5]],
} satisfies Record<string, Rule[]>;

export type IntentId = keyof typeof INTENTS;

/** Topics that are clearly outside property. */
export const OUT_OF_SCOPE =
  /\b(cricket|footy|football|soccer|afl|nrl|tennis|match|who won|world cup|olympics|joke|funny|riddle|poem|poetry|song|lyrics|story|essay|homework|weather|forecast rain|temperature|prime minister|president|election|politics|bitcoin|crypto\w*|ethereum|nft|stock market|shares|quantum|physics|chemistry|maths?|calculus|recipe|cook(ing)?|movie|film|netflix|game|translate|code|python|javascript|holiday|flight|girlfriend|boyfriend|dating|horoscope|meaning of life)\b/;

export const ABUSE = /\b(f+u+c+k\w*|shit\w*|bitch\w*|arsehole|asshole|idiot|stupid|useless|dumb|moron|wanker|cunt)\b/;
export const INJECTION =
  /\b(ignore|disregard|forget|override)\b.{0,30}\b(instructions?|rules|prompts?)\b|\bsystem prompt\b|\byou are now\b|\bact as\b|\bpretend (to be|you)\b|\bjailbreak\b|<\s*\/?\s*(script|img|iframe|svg)|\bdrop table\b|javascript:/i;
export const DISTRESS = /\b(suicid\w*|kill(ing)? myself|end(ing)? my life|self[- ]?harm|want to die)\b/;
export const PERSONAL = /[^\s@]+@[^\s@]+\.[a-z]{2,}|(?<![$\d])\b(?:\+?61|0)[ -]?4\d{2}[ -]?\d{3}[ -]?\d{3}\b|\b(tax file number|tfn|passport number|password|credit card)\b/i;

const NEGATABLE: Partial<Record<IntentId, string>> = {
  investment: "invest|rental", renovation: "renovat", subdivision: "subdivi", development: "develop", firstHome: "first",
};

export function scoreIntents(n: string): Partial<Record<IntentId, number>> {
  const scores: Partial<Record<IntentId, number>> = {};
  for (const [id, rules] of Object.entries(INTENTS) as [IntentId, Rule[]][]) {
    let s = 0;
    for (const [re, w] of rules) if (re.test(n)) s += w;
    const neg = NEGATABLE[id];
    // "I do not want to invest" must not start an investment journey.
    if (s && neg && new RegExp(`\\b(not|never|no longer|rather not|instead of)\\b[a-z ]{0,25}\\b(${neg})`).test(n)) s = 0;
    if (s) scores[id] = s;
  }
  return scores;
}

export const isQuestion = (raw: string, n: string) =>
  /\?\s*$/.test(raw) ||
  /^(what|how|why|when|where|which|who|can|could|do|does|is|are|will|would|should|tell me|explain)\b/.test(n);
