// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
import { l } from "./types";
import { malls, nationalClients, internationalClients, retailBrands } from "./portfolio";

/** TODO: client approval. Alternatives are listed in DESIGN_PLAN.md. */
export const tagline = l("Planned with rigour. Opened with you.", "गहिरो योजना। सँगै उद्घाटन।");

export const nepalRegions = [
  { id: "kathmandu", name: l("Kathmandu", "काठमाडौं"), hq: true },
  { id: "pokhara", name: l("Pokhara", "पोखरा"), hq: false },
  { id: "narayanghat", name: l("Narayanghat", "नारायणघाट"), hq: false },
  { id: "hetauda", name: l("Hetauda", "हेटौंडा"), hq: false },
  { id: "birgunj", name: l("Birgunj", "वीरगन्ज"), hq: false },
  { id: "bhairahawa", name: l("Bhairahawa", "भैरहवा"), hq: false },
  { id: "nepalgunj", name: l("Nepalgunj", "नेपालगन्ज"), hq: false },
  { id: "biratnagar", name: l("Biratnagar", "विराटनगर"), hq: false },
  { id: "jhapa", name: l("Jhapa", "झापा"), hq: false },
  { id: "itahari", name: l("Itahari", "इटहरी"), hq: false },
] as const;

export const globalHubs = [
  { id: "newYork", name: l("New York", "न्यूयोर्क") },
  { id: "boston", name: l("Boston", "बोस्टन") },
  { id: "helsinki", name: l("Helsinki", "हेलसिन्की") },
  { id: "delhi", name: l("Delhi", "दिल्ली") },
  { id: "kolkata", name: l("Kolkata", "कोलकाता") },
] as const;

/** Every figure is derived from the lists in this folder. Do not add others. */
export const stats = [
  { value: "10+", label: l("years in practice", "वर्षको अनुभव") },
  { value: String(malls.length), label: l("mall projects", "मल आयोजना") },
  { value: String(nepalRegions.length), label: l("regions in Nepal", "नेपालका क्षेत्र") },
  { value: String(globalHubs.length), label: l("global hubs", "विश्वव्यापी केन्द्र") },
  { value: `${nationalClients.length + internationalClients.length}+`, label: l("national & international clients", "स्वदेशी र विदेशी ग्राहक") },
  { value: String(retailBrands.length), label: l("retail brands", "रिटेल ब्रान्ड") },
];

export const usps = {
  tailor: {
    title: l("Tailor-made programs", "ग्राहकअनुसारका कार्यक्रम"),
    statement: l("No off-the-shelf frameworks.", "तयारी ढाँचा होइन।"),
    body: l(
      "A single store in Itahari and a shopping centre in Kathmandu do not need the same deck. Every engagement is built around the client: the question, the site, the budget and the team that has to carry it.",
      "इटहरीको एउटा पसल र काठमाडौंको सपिङ सेन्टरलाई एउटै योजना चाहिँदैन। हरेक काम ग्राहकको प्रश्न, स्थान, बजेट र लागू गर्ने टोलीअनुसार बन्छ।",
    ),
  },
  success: {
    /* TODO: confirm success-fee model with client */
    title: l("Success-based payments", "सफलतामा आधारित भुक्तानी"),
    statement: l("Part of our fee rides on your result.", "हाम्रो शुल्कको एक भाग तपाईंको नतिजामा निर्भर।"),
    body: l(
      "A conventional consulting fee falls due whether or not anything changes. We tie part of ours to results, so we have a reason to stay until the plan works.",
      "परम्परागत परामर्श शुल्क परिवर्तन भए पनि नभए पनि तिर्नुपर्छ। हामी शुल्कको एक भाग नतिजासँग जोड्छौं, त्यसैले योजना सफल नहुँदासम्म साथ रहने कारण हामीसँग हुन्छ।",
    ),
  },
  network: {
    title: l("Global network", "विश्वव्यापी सञ्जाल"),
    statement: l("Five cities abroad. Ten regions at home.", "विदेशमा पाँच सहर। स्वदेशमा दस क्षेत्र।"),
    body: l(
      "Offices and partners in New York, Boston, Helsinki, Delhi and Kolkata bring outside experience in. Ten regions across Nepal put it to work on the ground.",
      "न्यूयोर्क, बोस्टन, हेलसिन्की, दिल्ली र कोलकाताका कार्यालय तथा साझेदारले बाहिरको अनुभव ल्याउँछन्। नेपालका दस क्षेत्रले त्यसलाई धरातलमा उतार्छन्।",
    ),
  },
};

export const process = [
  { id: "diagnose", title: l("Diagnose", "निदान"), body: l("We walk the site, read your numbers and talk to the people who run the business. The brief is rewritten until it names the real problem.", "हामी स्थल हेर्छौं, तपाईंका अंक पढ्छौं र व्यवसाय चलाउने मानिससँग कुरा गर्छौं। वास्तविक समस्या नभेटिँदासम्म कार्यविवरण परिमार्जन हुन्छ।"), output: l("Findings and a sharpened brief", "निष्कर्ष र स्पष्ट कार्यविवरण") },
  { id: "plan", title: l("Plan", "योजना"), body: l("Demand, tenant mix, operator options or channel design, with the financial case and a dated sequence.", "माग, भाडावाल मिश्रण, सञ्चालक विकल्प वा च्यानल डिजाइन, वित्तीय आधार र मितिबद्ध क्रमसहित।"), output: l("A plan with owners and dates", "जिम्मेवारी र मितिसहितको योजना") },
  { id: "implement", title: l("Implement", "कार्यान्वयन"), body: l("This is where most advice stops and where we keep going: leasing, procurement, fit-out, hiring, commissioning and opening.", "धेरै सल्लाह यहीँ रोकिन्छ; हामी अगाडि बढ्छौं: लिजिङ, खरिद, फिट-आउट, भर्ना, कमिसनिङ र उद्घाटन।"), output: l("A business that is open and working", "खुलेको र चलिरहेको व्यवसाय") },
  { id: "measure", title: l("Measure", "मापन"), body: l("Results are checked against the measures agreed at the start, and the success-linked part of our fee follows them.", "सुरुमा सहमत सूचकसँग नतिजा जाँचिन्छ, र सफलतासँग जोडिएको शुल्क त्यसैअनुसार हुन्छ।"), output: l("Evidence, adjustments and handover", "प्रमाण, समायोजन र हस्तान्तरण") },
];

/* Vision, mission and values: the client's own words, lightly copy-edited. */
export const about = {
  vision: l(
    "To be the world's preferred consulting firm, providing the most creative and innovative services on a consistent basis. To be the best at what we do.",
    "निरन्तर रूपमा सबैभन्दा रचनात्मक र नवीन सेवा दिँदै विश्वको रोजाइको परामर्श संस्था बन्ने। आफ्नो काममा सर्वोत्कृष्ट हुने।",
  ),
  mission: l(
    "To mobilise and deliver our knowledge, resources and talent, networked throughout the world, so our clients can make the right decisions.",
    "विश्वभर सञ्जालमा रहेको हाम्रो ज्ञान, स्रोत र प्रतिभा परिचालन गरी ग्राहकलाई सही निर्णय लिन सक्षम बनाउने।",
  ),
  values: [
    { title: l("Integrity & Respect", "इमानदारी र सम्मान"), body: l("Our foremost standards of conduct.", "हाम्रो आचरणका सर्वोपरि मापदण्ड।") },
    { title: l("Collaboration & Trust", "सहकार्य र विश्वास"), body: l("A culture of collaboration, trust and shared information.", "सहकार्य, विश्वास र साझा जानकारीको संस्कृति।") },
    { title: l("Confidence", "आत्मविश्वास"), body: l("Confidence in each other to deliver the most creative and innovative services.", "सबैभन्दा रचनात्मक र नवीन सेवा दिन एकअर्कामाथिको भरोसा।") },
    { title: l("Mentorship", "मेन्टरसिप"), body: l("Attracting and developing the most talented professionals.", "सबैभन्दा प्रतिभावान् पेशेवर आकर्षित र विकास गर्ने।") },
  ],
  story: [
    l(
      "Avid Partners is a management and real-estate consulting firm headquartered in Kathmandu, with more than ten years in operation. Our clients are in Nepal and abroad: store owners, restaurateurs, mall developers, institutions and large business groups.",
      "एभिड पार्टनर्स काठमाडौंमा मुख्यालय रहेको, दस वर्षभन्दा बढीदेखि सञ्चालित व्यवस्थापन तथा घरजग्गा परामर्श संस्था हो। हाम्रा ग्राहक नेपाल र विदेश दुवैमा छन्: पसल धनी, रेस्टुरेन्ट सञ्चालक, मल विकासकर्ता, संस्था र ठूला व्यावसायिक समूह।",
    ),
    l(
      "We were built to close a gap. Mid-market businesses need big-firm rigour at a price they can afford, and they need someone who will still be there when the plan has to be carried out in Narayanghat or Biratnagar.",
      "हामी एउटा खाडल पूर्ति गर्न बनेका हौँ। मध्यम व्यवसायलाई ठूला परामर्श संस्थाको जस्तो गहिराइ धान्न सक्ने मूल्यमा चाहिन्छ, र नारायणघाट वा विराटनगरमा योजना लागू गर्ने बेला पनि साथ रहने साझेदार चाहिन्छ।",
    ),
    l(
      "So we combine a network that reaches New York, Boston, Helsinki, Delhi and Kolkata with execution on the ground across ten regions of Nepal.",
      "त्यसैले हामी न्यूयोर्क, बोस्टन, हेलसिन्की, दिल्ली र कोलकातासम्म पुग्ने सञ्जाललाई नेपालका दस क्षेत्रको धरातलीय कार्यान्वयनसँग जोड्छौं।",
    ),
  ],
};

export const budgetBands = [
  /* TODO: client to confirm budget bands; no currency figures are assumed. */
  { id: "exploring", label: l("Still exploring, no budget set", "अझै अन्वेषणमा, बजेट तय छैन") },
  { id: "focused", label: l("Focused: one study or one outlet", "सीमित: एउटा अध्ययन वा एउटा आउटलेट") },
  { id: "growth", label: l("Growth: a full setup or several sites", "विस्तार: पूर्ण स्थापना वा धेरै स्थान") },
  { id: "major", label: l("Major: a mall, hotel, hospital or multi-year programme", "ठूलो: मल, होटल, अस्पताल वा बहुवर्षीय कार्यक्रम") },
] as const;
