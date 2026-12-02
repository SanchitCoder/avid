// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
import { l, type L } from "./types";
import type { ImageKey } from "./image-manifest";
import { cap, type CapabilityGroup } from "./sectors";

export type Service = {
  slug: string;
  image: ImageKey;
  name: L;
  /** One line for lists. */
  line: L;
  headline: L;
  intro: L;
  problem: { title: L; body: L; points: L[] };
  groups: CapabilityGroup[];
  how: { title: L; body: L }[];
  sectors: string[];
  portfolio: string[];
  faq: { q: L; a: L }[];
  gallery?: ImageKey[];
};

/* TODO: confirm success-fee model with client. No percentages or terms are stated anywhere. */
const feeFaq = {
  q: l("How do success-based payments work?", "सफलतामा आधारित भुक्तानी कसरी काम गर्छ?"),
  a: l(
    "Part of our fee is tied to results. What counts as a result, and how it is measured, is worked out for your engagement before the work begins.",
    "हाम्रो शुल्कको एक भाग नतिजासँग जोडिएको हुन्छ। नतिजा के मानिने र कसरी मापन गर्ने भन्ने काम सुरु हुनुअघि तपाईंको कामअनुसार तय गरिन्छ।",
  ),
};
const sizeFaq = {
  q: l("We are a small business. Is this for us?", "हामी सानो व्यवसाय हौँ। के यो हाम्रा लागि हो?"),
  a: l(
    "Yes. Our clients range from the owner of a single retail store to mall developers and large conglomerates. The programme is scoped to your business and your budget.",
    "हो। एउटा खुद्रा पसलका धनीदेखि मल विकासकर्ता र ठूला व्यावसायिक समूहसम्म हाम्रा ग्राहक हुन्। कार्यक्रम तपाईंको व्यवसाय र बजेटअनुसार तय हुन्छ।",
  ),
};

export const services: Service[] = [
  {
    slug: "management-consulting",
    image: "svc-management",
    name: l("Management Consulting", "व्यवस्थापन परामर्श"),
    line: l("Fix what slows the business, then stay while the fix takes hold.", "व्यवसाय रोक्ने कुरा सुधार्नुहोस्, र सुधार बस्दासम्म हामी साथ रहन्छौं।"),
    headline: l("Management advice that survives contact with Monday morning.", "आइतबार बिहानको वास्तविकतामा पनि टिक्ने व्यवस्थापन सल्लाह।"),
    intro: l(
      "Process, people, marketing and change, worked on inside your business with the people who have to run it.",
      "प्रक्रिया, मानिस, मार्केटिङ र परिवर्तन: व्यवसाय चलाउने मानिससँगै, तपाईंकै संस्थाभित्र।",
    ),
    problem: {
      title: l("The report is on the shelf. The problem is still on the floor.", "रिपोर्ट दराजमा छ। समस्या जहाँको तहीँ।"),
      body: l(
        "Many owners have paid for advice that never reached the shop floor, the front desk or the warehouse. The gap is rarely the analysis. It is who carries it out.",
        "धेरै सञ्चालकले पसल, रिसेप्सन वा गोदामसम्म कहिल्यै नपुग्ने सल्लाहमा खर्च गरेका छन्। कमी प्रायः विश्लेषणमा होइन, लागू कसले गर्ने भन्नेमा हुन्छ।",
      ),
      points: [
        l("Processes that depend on one or two people", "एक-दुई जनामा निर्भर प्रक्रिया"),
        l("Growth that has outrun the organisation chart", "संगठन संरचनाभन्दा अगाडि पुगेको वृद्धि"),
        l("Change that stalls after the first meeting", "पहिलो बैठकपछि अड्किने परिवर्तन"),
      ],
    },
    groups: [
      { title: l("Business performance", "व्यावसायिक कार्यसम्पादन"), items: [cap.marketAnalysis, cap.process, cap.revenue, cap.budgetReview, cap.roi] },
      { title: l("People & change", "मानिस र परिवर्तन"), items: [cap.change, cap.hr, cap.training, cap.quality] },
      { title: l("Customers & market", "ग्राहक र बजार"), items: [cap.marketingStrategy, cap.csat, cap.newProduct, cap.repositioning] },
    ],
    how: [
      { title: l("Sit in the business", "व्यवसायभित्र बस्ने"), body: l("Interviews, site walks and your own numbers, before any recommendation.", "कुनै सुझावअघि अन्तर्वार्ता, स्थलगत अवलोकन र तपाईंकै तथ्याङ्क।") },
      { title: l("Agree the few things that matter", "महत्वपूर्ण थोरै कुरामा सहमति"), body: l("A short, ranked list with an owner for each item, and the measures we will be judged on.", "प्रत्येक कामको जिम्मेवार व्यक्ति र मूल्याङ्कनका सूचकसहितको छोटो प्राथमिकता सूची।") },
      { title: l("Run it alongside your team", "टोलीसँगै लागू गर्ने"), body: l("New processes are introduced, trained and adjusted while we are still there.", "हामी साथ हुँदै नयाँ प्रक्रिया लागू, तालिम र समायोजन।") },
      { title: l("Measure and hand over", "मापन र हस्तान्तरण"), body: l("Results are checked against the agreed measures and your team keeps the controls.", "सहमत सूचकसँग नतिजा जाँचिन्छ र नियन्त्रण तपाईंको टोलीमा रहन्छ।") },
    ],
    sectors: ["fmcg", "healthcare", "publication"],
    portfolio: ["International Labour Organization", "Cisco", "Max Healthcare", "IFB"],
    faq: [
      { q: l("Do you only write reports?", "के तपाईंहरू रिपोर्ट मात्र लेख्नुहुन्छ?"), a: l("No. Implementation is the point. A plan is one deliverable inside an engagement that continues into execution and measurement.", "होइन। मूल कुरा कार्यान्वयन हो। योजना कामको एउटा भाग मात्र हो; काम कार्यान्वयन र मापनसम्म जान्छ।") },
      { q: l("Do you use a standard framework?", "के तपाईंहरू तयारी ढाँचा प्रयोग गर्नुहुन्छ?"), a: l("There are no off-the-shelf frameworks. Every engagement is built around the client.", "तयारी ढाँचा हुँदैन। हरेक काम ग्राहकअनुसार तयार हुन्छ।") },
      feeFaq,
      sizeFaq,
    ],
  },
  {
    slug: "strategic-planning",
    image: "svc-strategy",
    name: l("Strategic Planning", "रणनीतिक योजना"),
    line: l("Demand, numbers and sequence, tested before you spend.", "खर्चअघि माग, अंक र क्रम परीक्षण।"),
    headline: l("Decide with the numbers on the table.", "अंक सामुन्ने राखेर निर्णय गर्नुहोस्।"),
    intro: l(
      "Market and demand studies, financial projections and ROI analysis, turned into a sequence of decisions you can actually take.",
      "बजार र माग अध्ययन, वित्तीय प्रक्षेपण र ROI विश्लेषण, तपाईंले साँच्चै लिन सक्ने निर्णयको क्रममा।",
    ),
    problem: {
      title: l("A confident idea is not yet a plan.", "आत्मविश्वासी विचार अझै योजना होइन।"),
      body: l(
        "Land is bought, leases are signed and equipment is ordered on instinct. By the time the demand picture is clear, the money is committed.",
        "अनुमानकै भरमा जग्गा किनिन्छ, लिज सही हुन्छ र उपकरण मगाइन्छ। माग स्पष्ट हुँदा पैसा लगानी भइसकेको हुन्छ।",
      ),
      points: [
        l("No tested view of demand or price point", "माग र मूल्य बिन्दुको परीक्षण नभएको"),
        l("Projections that exist only to satisfy a lender", "ऋणदाताका लागि मात्र बनाइएका प्रक्षेपण"),
        l("Several possible directions and no way to rank them", "धेरै विकल्प, तर प्राथमिकता तय गर्ने आधार छैन"),
      ],
    },
    groups: [
      { title: l("Study", "अध्ययन"), items: [cap.marketStudies, cap.demandStudy, cap.pricePoint, cap.locationAnalysis] },
      { title: l("Model", "मोडेल"), items: [cap.financials, cap.financialAnalysis, cap.roi, cap.valuation] },
      { title: l("Decide", "निर्णय"), items: [cap.opportunity, cap.concept, cap.repositioning, cap.investment] },
    ],
    how: [
      { title: l("Frame the decision", "निर्णय स्पष्ट पार्ने"), body: l("What has to be decided, by when, and what would change your mind.", "के निर्णय गर्नुपर्ने, कहिलेसम्म, र के कुराले सोच बदल्न सक्छ।") },
      { title: l("Go and look", "गएर हेर्ने"), body: l("Field work at the actual location: footfall, competitors, rents and access.", "वास्तविक स्थानमै अध्ययन: आवतजावत, प्रतिस्पर्धी, भाडा र पहुँच।") },
      { title: l("Model the options", "विकल्पको मोडेल"), body: l("Each route gets its numbers, assumptions in plain view.", "हरेक विकल्पका अंक, अनुमान स्पष्टसहित।") },
      { title: l("Set the sequence", "क्रम तय गर्ने"), body: l("A dated plan of actions, owners and the checkpoints where you can stop or accelerate.", "काम, जिम्मेवार व्यक्ति र रोक्ने वा तीव्र पार्ने बिन्दुसहितको मितिबद्ध योजना।") },
    ],
    sectors: ["hospitality", "retail", "publication", "healthcare"],
    portfolio: ["Wai Wai City", "Danport", "Finnmap FM-International", "The International Club"],
    faq: [
      { q: l("Can you study a location outside Kathmandu?", "के काठमाडौं बाहिरको स्थान अध्ययन गर्न सकिन्छ?"), a: l("Yes. Our network covers ten regions of Nepal, including Pokhara, Narayanghat, Birgunj, Nepalgunj and Biratnagar.", "सकिन्छ। हाम्रो सञ्जाल पोखरा, नारायणघाट, वीरगन्ज, नेपालगन्ज र विराटनगरसहित नेपालका दस क्षेत्रमा छ।") },
      { q: l("What do we receive at the end?", "अन्त्यमा हामीले के पाउँछौं?"), a: l("The study, the model with its assumptions, and a sequenced plan. If you want us to carry it out, the same engagement continues.", "अध्ययन, अनुमानसहितको मोडेल र क्रमबद्ध योजना। कार्यान्वयन पनि चाहिए उही काम अगाडि बढ्छ।") },
      feeFaq,
      sizeFaq,
    ],
  },
  {
    slug: "retail-planning-setups",
    image: "svc-retail",
    name: l("Retail Planning & Setups", "रिटेल योजना र स्थापना"),
    line: l("Site, tenants, fit-out and opening day, under one plan.", "स्थान, भाडावाल, फिट-आउट र उद्घाटन, एउटै योजनामा।"),
    headline: l("We plan the store or the mall, then we open it with you.", "पसल होस् वा मल, योजना बनाउँछौं र सँगै खोल्छौं।"),
    intro: l(
      "Site selection, tenant-mix analysis, leasing, fit-out management and mall operations, for a single shop or an entire shopping centre.",
      "एउटा पसल होस् वा पूरै सपिङ सेन्टर: स्थान छनोट, भाडावाल मिश्रण, लिजिङ, फिट-आउट र मल सञ्चालन।",
    ),
    problem: {
      title: l("Empty units are expensive.", "खाली सटर महँगो पर्छ।"),
      body: l(
        "A mall with the wrong tenant mix, or a store on the wrong stretch of road, cannot be repaired with advertising. Most of the outcome is set before the first wall goes up.",
        "गलत भाडावाल मिश्रण भएको मल वा गलत सडकखण्डको पसल विज्ञापनले सुध्रिँदैन। पहिलो पर्खाल उठ्नुअघि नै धेरै नतिजा तय हुन्छ।",
      ),
      points: [
        l("Sites chosen for availability rather than catchment", "बजार क्षेत्रभन्दा उपलब्धताका आधारमा छानिएको स्थान"),
        l("Leasing that starts too late", "ढिलो सुरु हुने लिजिङ"),
        l("Fit-out that slips past the season it was meant to catch", "लक्षित सिजनै गुम्ने गरी ढिलिने फिट-आउट"),
      ],
    },
    groups: [
      { title: l("Agency", "एजेन्सी"), items: [cap.entryStrategy, cap.siteSelection, cap.leaseAdvisory, cap.retailLeasing, cap.centreAdvisory, cap.negotiationStrategies] },
      { title: l("Project Marketing", "आयोजना मार्केटिङ"), items: [cap.designConsulting, cap.tenantMix, cap.contractual, cap.leasingNegotiation] },
      { title: l("Project Management", "आयोजना व्यवस्थापन"), items: [cap.preDesign, cap.fitOut, cap.procurement, cap.monitoring] },
      { title: l("Mall Management", "मल व्यवस्थापन"), items: [cap.designService, cap.preOps, cap.transitionMgmt, cap.mallOps, cap.assetFacilities] },
    ],
    how: [
      { title: l("Read the catchment", "बजार क्षेत्र बुझ्ने"), body: l("Who shops here, who competes for them and what rent the location can carry.", "यहाँ को किन्छ, प्रतिस्पर्धी को छन् र स्थानले कति भाडा धान्छ।") },
      { title: l("Compose the mix", "मिश्रण तयार गर्ने"), body: l("Layout, anchor tenants and category balance, drawn before leasing begins.", "लिजिङअघि नै लेआउट, एङ्कर भाडावाल र श्रेणी सन्तुलन।") },
      { title: l("Lease and build", "लिज र निर्माण"), body: l("Negotiation, documentation, procurement and fit-out run on one schedule.", "वार्ता, कागजात, खरिद र फिट-आउट एउटै तालिकामा।") },
      { title: l("Open and operate", "खोल्ने र चलाउने"), body: l("Pre-operations, handover and mall or store operations after the ribbon.", "उद्घाटनअघिको तयारी, हस्तान्तरण र उद्घाटनपछिको सञ्चालन।") },
    ],
    sectors: ["retail", "fmcg", "hospitality"],
    portfolio: ["Civil Mall", "Labim Mall", "Pokhara Trade Mall", "The Hub", "Central Mall", "Chhaya Center"],
    faq: [
      { q: l("Do you work on single stores as well as malls?", "के तपाईंहरू मलसँगै एकल पसलमा पनि काम गर्नुहुन्छ?"), a: l("Yes. Site selection, lease advice and fit-out management apply to one shop as much as to a shopping centre.", "हो। स्थान छनोट, लिज सल्लाह र फिट-आउट व्यवस्थापन एउटा पसललाई पनि उत्तिकै लागू हुन्छ।") },
      { q: l("Can you help bring a brand into Nepal?", "के कुनै ब्रान्ड नेपाल ल्याउन सहयोग गर्नुहुन्छ?"), a: l("Entry strategy, site selection, leasing and negotiation are part of our retail agency work, and we maintain retail brand liaison.", "बजार प्रवेश रणनीति, स्थान छनोट, लिजिङ र वार्ता हाम्रो रिटेल एजेन्सी कामका भाग हुन्; हामी रिटेल ब्रान्ड समन्वय पनि गर्छौं।") },
      feeFaq,
      sizeFaq,
    ],
  },
  {
    slug: "hospitality-consulting-setups",
    image: "svc-hospitality",
    name: l("Hospitality Consulting & Setups", "आतिथ्य परामर्श र स्थापना"),
    line: l("Feasibility, concept, operator and the first season.", "सम्भाव्यता, अवधारणा, सञ्चालक र पहिलो सिजन।"),
    headline: l("From a floor plan to a full dining room.", "भुइँ नक्साबाट भरिएको डाइनिङ हलसम्म।"),
    intro: l(
      "Hotels, restaurants and food courts: market and demand studies, concept development, operator search, and asset management once you are trading.",
      "होटल, रेस्टुरेन्ट र फुड कोर्ट: बजार र माग अध्ययन, अवधारणा, सञ्चालक खोजी र सञ्चालनपछि सम्पत्ति व्यवस्थापन।",
    ),
    problem: {
      title: l("A beautiful room can still lose money every night.", "सुन्दर कोठा पनि हरेक रात घाटामा जान सक्छ।"),
      body: l(
        "Concepts get designed around taste, then discover their price point does not match the street. Operators are chosen late, on terms that are hard to unwind.",
        "रुचिका आधारमा बनेको अवधारणाको मूल्य पछि बजारसँग मिल्दैन। सञ्चालक ढिलो र फेर्न गाह्रो सर्तमा छानिन्छ।",
      ),
      points: [
        l("Menu and room pricing set without a demand study", "माग अध्ययनविना तय मेनु र कोठाको मूल्य"),
        l("Operator contracts negotiated from a weak position", "कमजोर अवस्थाबाट गरिएको सञ्चालक करार"),
        l("A strong opening followed by unmanaged costs", "राम्रो सुरुवातपछि अनियन्त्रित खर्च"),
      ],
    },
    groups: [
      { title: l("Consultancy & Valuation", "परामर्श र मूल्याङ्कन"), items: [cap.marketStudies, cap.valuation, cap.demandStudy, cap.financials, cap.pricePoint, cap.opportunity, cap.concept, cap.roi] },
      { title: l("Transaction Management", "कारोबार व्यवस्थापन"), items: [cap.repStrategy, cap.operatorSearch] },
      { title: l("Asset Management", "सम्पत्ति व्यवस्थापन"), items: [cap.opSupport, cap.budgetReview, cap.repositioning, cap.revenue] },
    ],
    how: [
      { title: l("Test the idea", "विचार परीक्षण"), body: l("Demand, price point and return, for your site rather than a generic one.", "सामान्य होइन, तपाईंकै स्थानको माग, मूल्य बिन्दु र प्रतिफल।") },
      { title: l("Shape the concept", "अवधारणा निर्माण"), body: l("Offer, space and service model drawn together.", "प्रस्ताव, स्थान र सेवा मोडेल एकसाथ।") },
      { title: l("Secure the operator", "सञ्चालक सुनिश्चित गर्ने"), body: l("Search, representation and contract negotiation.", "खोजी, प्रतिनिधित्व र करार वार्ता।") },
      { title: l("Manage the asset", "सम्पत्ति व्यवस्थापन"), body: l("Operational support, budget review and revenue management after opening.", "उद्घाटनपछि सञ्चालन सहयोग, बजेट समीक्षा र आम्दानी व्यवस्थापन।") },
    ],
    sectors: ["hospitality", "retail", "residential"],
    portfolio: ["Bits n Bites Food Court", "Central Food Court", "Gorkha Kitchen", "Himalayan Java", "Third Eye Restaurant", "Mango Tree"],
    faq: [
      { q: l("Do you help with food courts inside malls?", "के मलभित्रको फुड कोर्टमा सहयोग गर्नुहुन्छ?"), a: l("Yes. Our selected clients include food courts in Kathmandu, and the work connects directly with our retail and mall services.", "हो। हाम्रा चयनित ग्राहकमा काठमाडौंका फुड कोर्ट छन्, र यो काम रिटेल र मल सेवासँग सिधै जोडिन्छ।") },
      { q: l("We already operate. Can you still help?", "हामी सञ्चालनमा छौं। अझै सहयोग गर्न सक्नुहुन्छ?"), a: l("Asset management covers operational support, budget review, repositioning and revenue management for businesses that are already trading.", "सम्पत्ति व्यवस्थापनअन्तर्गत चालु व्यवसायका लागि सञ्चालन सहयोग, बजेट समीक्षा, पुनर्स्थापन र आम्दानी व्यवस्थापन पर्छन्।") },
      feeFaq,
      sizeFaq,
    ],
  },
  {
    slug: "global-local-expansion",
    image: "svc-expansion",
    gallery: ["net-helsinki", "net-delhi"],
    name: l("Global & Local Expansion", "विश्वव्यापी र स्थानीय विस्तार"),
    line: l("Into Nepal, across Nepal, or out from it.", "नेपालभित्र, नेपालभरि वा नेपालबाट बाहिर।"),
    headline: l("New York to Narayanghat, one roll-out plan.", "न्यूयोर्कदेखि नारायणघाटसम्म, एउटै विस्तार योजना।"),
    intro: l(
      "Entry strategy, site selection, roll-out planning and distribution, backed by a network in New York, Boston, Helsinki, Delhi, Kolkata and ten regions of Nepal.",
      "बजार प्रवेश, स्थान छनोट, रोल-आउट योजना र वितरण, न्यूयोर्क, बोस्टन, हेलसिन्की, दिल्ली, कोलकाता र नेपालका दस क्षेत्रको सञ्जालसहित।",
    ),
    problem: {
      title: l("The second city is not a copy of the first.", "दोस्रो सहर पहिलोको प्रतिलिपि होइन।"),
      body: l(
        "What worked in Kathmandu may not work in Birgunj, and what works in Delhi needs rethinking before it reaches Pokhara. Expansion fails in the differences.",
        "काठमाडौंमा चलेको कुरा वीरगन्जमा नचल्न सक्छ, र दिल्लीको मोडेल पोखरा पुग्नुअघि फेरि सोच्नुपर्छ। विस्तार यिनै भिन्नतामा चुक्छ।",
      ),
      points: [
        l("No local read on sites, rents or partners", "स्थान, भाडा र साझेदारबारे स्थानीय बुझाइ नहुनु"),
        l("Distribution that thins out beyond the valley", "उपत्यका बाहिर पातलिने वितरण"),
        l("International staff arriving without relocation support", "स्थानान्तरण सहयोगविना आइपुग्ने विदेशी कर्मचारी"),
      ],
    },
    groups: [
      { title: l("Entry & roll-out", "प्रवेश र विस्तार"), items: [cap.entryStrategy, cap.siteSelection, cap.leaseAdvisory, cap.negotiationStrategies] },
      { title: l("Route to market", "बजारसम्मको बाटो"), items: [cap.distribution, cap.logistics, cap.contractNegotiation, cap.marketingStrategy] },
      { title: l("People & premises", "मानिस र भवन"), items: [cap.locationAnalysis, cap.leasingServices, cap.houseSearch, cap.settingIn, cap.orientation] },
    ],
    how: [
      { title: l("Choose the market", "बजार छनोट"), body: l("Compare cities and regions on demand, access, cost and partner depth.", "माग, पहुँच, लागत र साझेदारका आधारमा सहर र क्षेत्र तुलना।") },
      { title: l("Plan the roll-out", "रोल-आउट योजना"), body: l("Which location opens first, what it must prove, and what follows.", "कुन स्थान पहिले, त्यसले के प्रमाणित गर्नुपर्ने, अनि के।") },
      { title: l("Put it on the ground", "धरातलमा उतार्ने"), body: l("Sites, leases, partners, channels and relocations handled locally.", "स्थान, लिज, साझेदार, च्यानल र स्थानान्तरण स्थानीय रूपमै।") },
      { title: l("Review each opening", "हरेक सुरुवातको समीक्षा"), body: l("The next location is adjusted with what the last one taught.", "अघिल्लो अनुभवका आधारमा अर्को स्थान समायोजन।") },
    ],
    sectors: ["retail", "fmcg", "residential"],
    portfolio: ["Uniqlo", "H&M", "KFC / Pizza Hut", "Perodua", "Seagram's", "Amore Gourmet Italian Gelato"],
    faq: [
      { q: l("Where is your network?", "तपाईंहरूको सञ्जाल कहाँ-कहाँ छ?"), a: l("Offices and partners in New York, Boston, Helsinki, Delhi and Kolkata, plus ten regions across Nepal with headquarters in Kathmandu.", "न्यूयोर्क, बोस्टन, हेलसिन्की, दिल्ली र कोलकातामा कार्यालय तथा साझेदार, र काठमाडौं मुख्यालयसहित नेपालका दस क्षेत्र।") },
      { q: l("We are based outside Nepal. Can you act as our local team?", "हामी नेपाल बाहिर छौं। के तपाईंहरू स्थानीय टोली बन्न सक्नुहुन्छ?"), a: l("On-the-ground execution in Nepal is what we are built for: site work, leasing, negotiation, setup and relocation support.", "नेपालमा धरातलीय कार्यान्वयन नै हाम्रो काम हो: स्थलगत अध्ययन, लिजिङ, वार्ता, स्थापना र स्थानान्तरण सहयोग।") },
      feeFaq,
    ],
  },
  {
    slug: "large-business-setups",
    image: "svc-large",
    name: l("Large Business Setups", "ठूला व्यवसाय स्थापना"),
    line: l("Malls, hospitals and complex ventures, from concept to commissioning.", "मल, अस्पताल र जटिल उद्यम, अवधारणादेखि कमिसनिङसम्म।"),
    headline: l("Big setups fail in the handovers. We manage the handovers.", "ठूला आयोजना हस्तान्तरणमै अड्किन्छन्। हामी त्यही सम्हाल्छौं।"),
    intro: l(
      "For developers and groups building something with many moving parts: planning, procurement, commissioning, operations and joint-development partners.",
      "धेरै पक्ष भएका आयोजना बनाउने विकासकर्ता र समूहका लागि: योजना, खरिद, कमिसनिङ, सञ्चालन र संयुक्त विकास साझेदार।",
    ),
    problem: {
      title: l("Twenty contractors, no single owner of opening day.", "बीस ठेकेदार, तर उद्घाटनको जिम्मा कसैको होइन।"),
      body: l(
        "Design, construction, equipment, hiring and operations are bought separately and meet too late. Delay and rework are the price.",
        "डिजाइन, निर्माण, उपकरण, भर्ना र सञ्चालन अलग-अलग किनिन्छन् र ढिलो भेटिन्छन्। मूल्य हो ढिलाइ र दोहोर्‍याउनुपर्ने काम।",
      ),
      points: [
        l("Operating requirements discovered after construction", "निर्माणपछि मात्र थाहा हुने सञ्चालन आवश्यकता"),
        l("Equipment and fit-out ordered out of sequence", "क्रम बिग्रेको उपकरण र फिट-आउट खरिद"),
        l("No transition plan from project team to operators", "आयोजना टोलीबाट सञ्चालकसम्म संक्रमण योजना नहुनु"),
      ],
    },
    groups: [
      { title: l("Plan", "योजना"), items: [cap.clinicalVision, cap.hospitalDesign, cap.preDesign, cap.concept, cap.financials] },
      { title: l("Build", "निर्माण"), items: [cap.procurement, cap.medEquipment, cap.monitoring, cap.fitOut] },
      { title: l("Commission & operate", "कमिसनिङ र सञ्चालन"), items: [cap.preOps, cap.commissioning, cap.transitionMgmt, cap.hospitalOps, cap.assetFacilities] },
      { title: l("Capital & partners", "पुँजी र साझेदार"), items: [cap.jvMall, cap.jvStrategy, cap.singleAsset, cap.partialSale] },
    ],
    how: [
      { title: l("Define the finished thing", "अन्तिम स्वरूप परिभाषित गर्ने"), body: l("What operates on day one, for whom, and what it must earn.", "पहिलो दिन के, कसका लागि चल्छ र कति कमाउनुपर्छ।") },
      { title: l("Build one programme", "एउटै कार्यक्रम"), body: l("Design, procurement, hiring and operations on a single schedule.", "डिजाइन, खरिद, भर्ना र सञ्चालन एउटै तालिकामा।") },
      { title: l("Monitor and unblock", "अनुगमन र अवरोध हटाउने"), body: l("Progress is checked on site and decisions are pushed to the person who can make them.", "प्रगति स्थलमै जाँचिन्छ र निर्णय सही व्यक्तिसम्म पुर्‍याइन्छ।") },
      { title: l("Commission and transfer", "कमिसनिङ र हस्तान्तरण"), body: l("Start-up, training and a managed transition to your operating team.", "सुरुवात, तालिम र सञ्चालन टोलीमा व्यवस्थित हस्तान्तरण।") },
    ],
    sectors: ["healthcare", "retail", "hospitality", "residential"],
    portfolio: ["Civil Mall", "KL Tower", "Narayani Mall", "Centurion Mall", "Skyline Mall", "CTC Mall"],
    faq: [
      { q: l("Do you advise on hospital projects?", "के अस्पताल आयोजनामा सल्लाह दिनुहुन्छ?"), a: l("Yes: clinical visioning, planning and design, equipment planning and procurement, commissioning, operations, training and quality consulting.", "हो: क्लिनिकल दृष्टिकोण, योजना र डिजाइन, उपकरण योजना र खरिद, कमिसनिङ, सञ्चालन, तालिम र गुणस्तर परामर्श।") },
      { q: l("Can you find a joint-development partner?", "के संयुक्त विकास साझेदार खोज्न सक्नुहुन्छ?"), a: l("Retail capital markets and landowner representation include joint-development options and strategy, including domestic and international mall developers.", "रिटेल पुँजी बजार र जग्गाधनी प्रतिनिधित्वमा स्वदेशी तथा अन्तर्राष्ट्रिय मल विकासकर्तासहित संयुक्त विकास विकल्प र रणनीति पर्छन्।") },
      feeFaq,
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
