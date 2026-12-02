// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
import { l, type L } from "./types";
import type { ImageKey } from "./image-manifest";

export type CapabilityGroup = { title: L; items: L[] };
export type Sector = {
  slug: string;
  image: ImageKey;
  name: L;
  headline: L;
  intro: L;
  highlights: L[];
  groups: CapabilityGroup[];
  services: string[];
};

/* Shared capability labels, so a term is translated once. */
export const cap = {
  entryStrategy: l("Entry strategy, expansion & roll-out planning", "बजार प्रवेश रणनीति, विस्तार र रोल-आउट योजना"),
  siteSelection: l("Site selection", "स्थान छनोट"),
  leaseAdvisory: l("Lease advisory", "लिज परामर्श"),
  retailLeasing: l("Retail leasing", "रिटेल लिजिङ"),
  centreAdvisory: l("Shopping-centre advisory", "सपिङ सेन्टर परामर्श"),
  leasingSale: l("Leasing & sale services", "लिजिङ र बिक्री सेवा"),
  negotiationStrategies: l("Negotiation strategies", "वार्ता रणनीति"),
  investment: l("Investment advice & transactions", "लगानी परामर्श र कारोबार"),
  designConsulting: l("Design consulting", "डिजाइन परामर्श"),
  tenantMix: l("Trade & tenant-mix analysis", "व्यापार र भाडावाल मिश्रण विश्लेषण"),
  contractual: l("Contractual advice", "करारसम्बन्धी सल्लाह"),
  leasingNegotiation: l("Leasing & negotiation", "लिजिङ र वार्ता"),
  designService: l("Design & service configurations", "डिजाइन र सेवा संरचना"),
  preOps: l("Pre-operational consulting", "सञ्चालनपूर्व परामर्श"),
  transitionMgmt: l("Transition management", "संक्रमण व्यवस्थापन"),
  mallOps: l("Mall operations", "मल सञ्चालन"),
  assetFacilities: l("Asset & facilities management", "सम्पत्ति र सुविधा व्यवस्थापन"),
  fitOut: l("Retail fit-out management", "रिटेल फिट-आउट व्यवस्थापन"),
  preDesign: l("Pre-design / pre-construction consulting", "डिजाइन र निर्माणपूर्व परामर्श"),
  procurement: l("Procurement & execution", "खरिद र कार्यान्वयन"),
  monitoring: l("Project monitoring", "आयोजना अनुगमन"),
  singleAsset: l("Single-asset sale for upcoming and operational malls", "आगामी र सञ्चालित मलको एकल सम्पत्ति बिक्री"),
  partialSale: l("Sale of partially leased mall space", "आंशिक रूपमा भाडामा गएको मल क्षेत्रको बिक्री"),
  jvMall: l("Joint-development options with domestic & international mall developers", "स्वदेशी र अन्तर्राष्ट्रिय मल विकासकर्तासँग संयुक्त विकास विकल्प"),
  marketStudies: l("Market studies", "बजार अध्ययन"),
  valuation: l("Valuation", "मूल्याङ्कन"),
  demandStudy: l("Demand study", "माग अध्ययन"),
  financials: l("Financial projections", "वित्तीय प्रक्षेपण"),
  pricePoint: l("Price-point study", "मूल्य बिन्दु अध्ययन"),
  opportunity: l("Opportunity assessment", "अवसर मूल्याङ्कन"),
  concept: l("Concept development", "अवधारणा विकास"),
  roi: l("ROI analysis", "लगानी प्रतिफल (ROI) विश्लेषण"),
  repStrategy: l("Seller & buyer representation", "विक्रेता र क्रेता प्रतिनिधित्व"),
  operatorSearch: l("Operator search & contract negotiations", "सञ्चालक खोजी र करार वार्ता"),
  opSupport: l("Operational support", "सञ्चालन सहयोग"),
  budgetReview: l("Budget review", "बजेट समीक्षा"),
  repositioning: l("Repositioning strategies", "पुनर्स्थापन रणनीति"),
  revenue: l("Revenue management", "आम्दानी व्यवस्थापन"),
  marketing: l("Marketing", "मार्केटिङ"),
  marketAnalysis: l("Market analysis", "बजार विश्लेषण"),
  marketingStrategy: l("Marketing strategy", "मार्केटिङ रणनीति"),
  contractNegotiation: l("Contract negotiations", "करार वार्ता"),
  distribution: l("Distribution channel setup", "वितरण च्यानल स्थापना"),
  logistics: l("Logistics management", "लजिस्टिक्स व्यवस्थापन"),
  newProduct: l("New product development", "नयाँ उत्पादन विकास"),
  process: l("Process improvement", "प्रक्रिया सुधार"),
  csat: l("Customer satisfaction programs", "ग्राहक सन्तुष्टि कार्यक्रम"),
  change: l("Change management", "परिवर्तन व्यवस्थापन"),
  clinicalVision: l("Clinical visioning", "क्लिनिकल दृष्टिकोण निर्माण"),
  hospitalDesign: l("Hospital planning & design", "अस्पताल योजना र डिजाइन"),
  medEquipment: l("Medical equipment planning & procurement", "चिकित्सा उपकरण योजना र खरिद"),
  hr: l("HR advisory", "मानव संसाधन परामर्श"),
  it: l("IT & telemedicine", "सूचना प्रविधि र टेलिमेडिसिन"),
  commissioning: l("Hospital commissioning & start-up", "अस्पताल कमिसनिङ र सुरुवात"),
  hospitalOps: l("Hospital operations management", "अस्पताल सञ्चालन व्यवस्थापन"),
  hospitalMarketing: l("Hospital marketing", "अस्पताल मार्केटिङ"),
  training: l("Training", "तालिम"),
  quality: l("Quality consulting", "गुणस्तर परामर्श"),
  locationAnalysis: l("Location analysis", "स्थान विश्लेषण"),
  leasingServices: l("Leasing services", "लिजिङ सेवा"),
  negotiationStrategy: l("Negotiation strategy", "वार्ता रणनीति"),
  portfolioAdmin: l("Portfolio administration", "पोर्टफोलियो प्रशासन"),
  orientation: l("Orientation & city-cultural overview", "सहर र संस्कृति परिचय"),
  houseSearch: l("House search & lease management", "घर खोजी र लिज व्यवस्थापन"),
  settingIn: l("Setting-in & utility services", "बसोबास र उपयोगिता सेवा"),
  tempStay: l("Temporary accommodation", "अस्थायी आवास"),
  departure: l("Departure services", "प्रस्थान सेवा"),
  administrative: l("Administrative support", "प्रशासनिक सहयोग"),
  marketingStrategies: l("Marketing strategies", "मार्केटिङ रणनीतिहरू"),
  positioning: l("Product positioning & pricing", "उत्पादन स्थिति र मूल्य निर्धारण"),
  salePlans: l("Sale / leasing plans", "बिक्री / लिज योजना"),
  liaison: l("Liaison with tenants / buyers", "भाडावाल / क्रेतासँग समन्वय"),
  transactions: l("Transaction management", "कारोबार व्यवस्थापन"),
  negotiationDocs: l("Negotiation & documentation", "वार्ता र कागजात"),
  purchase: l("Purchase assessment", "खरिद मूल्याङ्कन"),
  financialAnalysis: l("Financial analysis", "वित्तीय विश्लेषण"),
  acquisition: l("Acquisition services", "अधिग्रहण सेवा"),
  portfolioAssessment: l("Portfolio assessment", "पोर्टफोलियो मूल्याङ्कन"),
  siteVisit: l("Site visit & physical assessment", "स्थलगत भ्रमण र भौतिक मूल्याङ्कन"),
  propertyValue: l("Property value assessment", "सम्पत्ति मूल्य मूल्याङ्कन"),
  disposition: l("Leasing & disposition strategy", "लिज र निसर्ग रणनीति"),
  jvStrategy: l("Joint-development strategy", "संयुक्त विकास रणनीति"),
  salesStrategy: l("Sales strategy", "बिक्री रणनीति"),
  negotiation: l("Negotiation", "वार्ता"),
  documentation: l("Documentation & registration", "कागजात र दर्ता"),
};

export const sectors: Sector[] = [
  {
    slug: "retail",
    image: "sec-retail",
    name: l("Retail", "रिटेल"),
    headline: l("From the first site visit to a trading mall.", "पहिलो स्थलगत भ्रमणदेखि चालु मलसम्म।"),
    intro: l(
      "Whether you run one store or are developing a shopping centre in Pokhara or Biratnagar, the questions are the same: which site, which tenants, on what terms, and who runs it on opening day. We work on all four.",
      "तपाईं एउटा पसल चलाउनुहोस् वा पोखरा वा विराटनगरमा सपिङ सेन्टर विकास गर्नुहोस्, प्रश्न उही हुन्छन्: कुन स्थान, कुन भाडावाल, कस्ता सर्त, र उद्घाटनको दिन कसले चलाउने। हामी चारैमा काम गर्छौं।",
    ),
    highlights: [cap.siteSelection, cap.tenantMix, cap.retailLeasing, cap.mallOps],
    groups: [
      { title: l("Agency", "एजेन्सी"), items: [cap.entryStrategy, cap.siteSelection, cap.leaseAdvisory, cap.retailLeasing, cap.centreAdvisory, cap.leasingSale, cap.negotiationStrategies, cap.investment] },
      { title: l("Project Marketing", "आयोजना मार्केटिङ"), items: [cap.designConsulting, cap.tenantMix, cap.contractual, cap.leasingNegotiation] },
      { title: l("Mall Management", "मल व्यवस्थापन"), items: [cap.designService, cap.preOps, cap.transitionMgmt, cap.mallOps, cap.assetFacilities] },
      { title: l("Project Management", "आयोजना व्यवस्थापन"), items: [cap.fitOut, cap.preDesign, cap.designConsulting, cap.procurement, cap.monitoring] },
      { title: l("Retail Capital Markets", "रिटेल पुँजी बजार"), items: [cap.singleAsset, cap.partialSale, cap.jvMall] },
    ],
    services: ["retail-planning-setups", "global-local-expansion", "large-business-setups"],
  },
  {
    slug: "residential",
    image: "sec-residential",
    name: l("Residential", "आवासीय"),
    headline: l("Homes, portfolios and land, handled properly.", "घर, पोर्टफोलियो र जग्गा, व्यवस्थित रूपमा।"),
    intro: l(
      "For companies moving people into Kathmandu, developers bringing units to market and landowners deciding what to do next: we cover the search, the pricing, the negotiation and the paperwork.",
      "काठमाडौंमा कर्मचारी सार्ने कम्पनी, एकाइ बजारमा ल्याउने विकासकर्ता र अर्को कदम सोच्दै गरेका जग्गाधनीका लागि: खोजी, मूल्य निर्धारण, वार्ता र कागजात हामी सम्हाल्छौं।",
    ),
    highlights: [l("Corporate leasing", "कर्पोरेट लिजिङ"), l("Relocation services", "स्थानान्तरण सेवा"), l("Purchase & investment", "खरिद र लगानी"), l("Landowner representation", "जग्गाधनी प्रतिनिधित्व")],
    groups: [
      { title: l("Corporate Leasing", "कर्पोरेट लिजिङ"), items: [cap.locationAnalysis, cap.leasingServices, cap.negotiationStrategy, cap.portfolioAdmin] },
      { title: l("Relocation Services", "स्थानान्तरण सेवा"), items: [cap.orientation, cap.houseSearch, cap.settingIn, cap.tempStay, cap.departure, cap.administrative] },
      { title: l("Project Marketing", "आयोजना मार्केटिङ"), items: [cap.marketingStrategies, cap.positioning, cap.salePlans, cap.liaison, cap.transactions, cap.negotiationDocs] },
      { title: l("Purchase & Investment", "खरिद र लगानी"), items: [cap.purchase, cap.locationAnalysis, cap.financialAnalysis, cap.acquisition, cap.negotiationStrategy] },
      { title: l("Corporate Asset Disposition / Landowner Representation", "कर्पोरेट सम्पत्ति निसर्ग / जग्गाधनी प्रतिनिधित्व"), items: [cap.portfolioAssessment, cap.siteVisit, cap.propertyValue, cap.disposition, cap.jvStrategy, cap.salesStrategy, cap.transactions, cap.negotiation, cap.documentation] },
    ],
    services: ["global-local-expansion", "strategic-planning", "large-business-setups"],
  },
  {
    slug: "hospitality",
    image: "sec-hospitality",
    name: l("Hospitality", "आतिथ्य"),
    headline: l("Hotels and restaurants that work on paper and at the table.", "कागजमा र टेबलमा दुवैतिर चल्ने होटल र रेस्टुरेन्ट।"),
    intro: l(
      "We test demand and price points before you commit capital, find and negotiate with operators, and stay close once the doors are open.",
      "पुँजी लगाउनुअघि हामी माग र मूल्य बिन्दु जाँच्छौं, सञ्चालक खोजी वार्ता गर्छौं, र ढोका खुलेपछि पनि साथ रहन्छौं।",
    ),
    highlights: [cap.demandStudy, cap.concept, cap.operatorSearch, cap.revenue],
    groups: [
      { title: l("Consultancy & Valuation", "परामर्श र मूल्याङ्कन"), items: [cap.marketStudies, cap.valuation, cap.demandStudy, cap.financials, cap.pricePoint, cap.opportunity, cap.concept, cap.roi] },
      { title: l("Transaction Management", "कारोबार व्यवस्थापन"), items: [cap.repStrategy, cap.operatorSearch] },
      { title: l("Asset Management", "सम्पत्ति व्यवस्थापन"), items: [cap.opSupport, cap.budgetReview, cap.repositioning, cap.revenue] },
    ],
    services: ["hospitality-consulting-setups", "strategic-planning", "large-business-setups"],
  },
  {
    slug: "publication",
    image: "sec-publication",
    name: l("Publication", "प्रकाशन"),
    headline: l("Know the reader and the numbers before the print run.", "छपाइअघि पाठक र अंक बुझ्नुहोस्।"),
    intro: l(
      "Advisory for publishing businesses: from the demand study and price point for a new title or venture to operating budgets and repositioning an established one.",
      "प्रकाशन व्यवसायका लागि परामर्श: नयाँ प्रकाशन वा उद्यमको माग अध्ययन र मूल्यदेखि सञ्चालन बजेट र स्थापित प्रकाशनको पुनर्स्थापनसम्म।",
    ),
    highlights: [cap.marketStudies, cap.pricePoint, cap.concept, cap.repositioning],
    groups: [
      { title: l("Study & Concept", "अध्ययन र अवधारणा"), items: [cap.marketStudies, cap.demandStudy, cap.financials, cap.pricePoint, cap.opportunity, cap.concept, cap.roi] },
      { title: l("Market & Operations", "बजार र सञ्चालन"), items: [cap.marketing, cap.opSupport, cap.budgetReview, cap.repositioning, cap.revenue] },
    ],
    services: ["strategic-planning", "management-consulting"],
  },
  {
    slug: "fmcg",
    image: "sec-fmcg",
    name: l("FMCG", "एफएमसीजी"),
    headline: l("Get the product on the shelf, then keep it moving.", "उत्पादन सेल्फसम्म पुर्‍याउनुहोस्, अनि चलायमान राख्नुहोस्।"),
    intro: l(
      "Distribution is won district by district. We set up channels and logistics, develop products and fix the processes behind them, across Kathmandu and the regional markets from Nepalgunj to Jhapa.",
      "वितरण जिल्ला-जिल्लामा जितिन्छ। काठमाडौं र नेपालगन्जदेखि झापासम्मका क्षेत्रीय बजारमा हामी च्यानल र लजिस्टिक्स स्थापना गर्छौं, उत्पादन विकास गर्छौं र पछाडिका प्रक्रिया सुधार्छौं।",
    ),
    highlights: [cap.distribution, cap.logistics, cap.newProduct, cap.process],
    groups: [
      { title: l("Market & Strategy", "बजार र रणनीति"), items: [cap.marketAnalysis, cap.marketingStrategy, cap.financials, cap.opportunity, cap.concept, cap.roi, cap.repositioning] },
      { title: l("Route to Market", "बजारसम्मको बाटो"), items: [cap.contractNegotiation, cap.distribution, cap.logistics, cap.revenue] },
      { title: l("Product & Organisation", "उत्पादन र संगठन"), items: [cap.newProduct, cap.process, cap.csat, cap.change] },
    ],
    services: ["management-consulting", "global-local-expansion", "strategic-planning"],
  },
  {
    slug: "healthcare",
    image: "sec-healthcare",
    name: l("Healthcare", "स्वास्थ्य सेवा"),
    headline: l("Hospitals planned for the first patient and the ten-thousandth.", "पहिलो बिरामीदेखि हजारौँपछिका बिरामीसम्म सोचेर योजना गरिएका अस्पताल।"),
    intro: l(
      "From clinical visioning and equipment planning to commissioning, staffing advice and day-to-day operations, we take a hospital project from intent to a working institution.",
      "क्लिनिकल दृष्टिकोण र उपकरण योजनादेखि कमिसनिङ, जनशक्ति परामर्श र दैनिक सञ्चालनसम्म, हामी अस्पताल आयोजनालाई सोचबाट चालु संस्थासम्म पुर्‍याउँछौं।",
    ),
    highlights: [cap.hospitalDesign, cap.medEquipment, cap.commissioning, cap.quality],
    groups: [
      { title: l("Plan & Design", "योजना र डिजाइन"), items: [cap.clinicalVision, cap.hospitalDesign, cap.medEquipment] },
      { title: l("Open", "सुरुवात"), items: [cap.commissioning, cap.hr, cap.it, cap.training] },
      { title: l("Operate", "सञ्चालन"), items: [cap.hospitalOps, cap.hospitalMarketing, cap.quality] },
    ],
    services: ["large-business-setups", "management-consulting", "strategic-planning"],
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);

/** Capabilities listed compactly on the services overview; no separate pages. */
export const widerCapabilities: L[] = [
  l("Capital Markets", "पुँजी बजार"),
  l("Consulting", "परामर्श"),
  l("Corporate Occupier & Investor Services", "कर्पोरेट प्रयोगकर्ता र लगानीकर्ता सेवा"),
  l("Office Transaction", "कार्यालय कारोबार"),
  l("Valuation & Advisory", "मूल्याङ्कन र सल्लाह"),
  l("M.I.C.E.", "M.I.C.E."),
  l("Technology", "प्रविधि"),
  l("Print", "मुद्रण"),
];
