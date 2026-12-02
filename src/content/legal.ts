// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
// TODO: legal review. These are working templates, not legal advice.
import { l, type L } from "./types";

export type LegalDoc = { slug: "privacy" | "terms" | "cookies"; title: L; intro: L; sections: { heading: L; body: L[] }[] };

export const legalDocs: Record<LegalDoc["slug"], LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: l("Privacy Policy", "गोपनीयता नीति"),
    intro: l("How Avid Partners, Kathmandu, Nepal, handles personal information collected through this website.", "यस वेबसाइटमार्फत संकलित व्यक्तिगत जानकारी एभिड पार्टनर्स, काठमाडौं, नेपालले कसरी प्रयोग गर्छ।"),
    sections: [
      { heading: l("Information we collect", "हामी संकलन गर्ने जानकारी"), body: [l("Details you send through our forms or booking tool, such as your name, company, role, country, contact details, service of interest, budget band and message.", "फारम वा बुकिङमार्फत पठाइएका विवरण: नाम, कम्पनी, पद, देश, सम्पर्क, इच्छित सेवा, बजेट श्रेणी र सन्देश।"), l("If you accept analytics cookies, information about how you use the site.", "तपाईंले विश्लेषण कुकी स्वीकार गर्नुभएमा साइट प्रयोगसम्बन्धी जानकारी।")] },
      { heading: l("Why we use it", "प्रयोगको उद्देश्य"), body: [l("To reply to your enquiry, arrange appointments, prepare proposals and improve the website. We do not sell personal information.", "सोधपुछको जवाफ दिन, भेट मिलाउन, प्रस्ताव तयार गर्न र वेबसाइट सुधार्न। हामी व्यक्तिगत जानकारी बेच्दैनौँ।")] },
      { heading: l("Service providers", "सेवा प्रदायक"), body: [l("Enquiries may pass through automation and customer-relationship tools. Booking, maps, video, chat and analytics may be provided by third parties under their own terms, some of which process data outside Nepal.", "सोधपुछ स्वचालन र ग्राहक सम्बन्ध प्रणालीबाट जान सक्छ। बुकिङ, नक्सा, भिडियो, च्याट र विश्लेषण तेस्रो पक्षका आफ्नै सर्तअनुसार हुन सक्छन्, जसमध्ये कतिपयले नेपाल बाहिर डेटा प्रशोधन गर्छन्।")] },
      { heading: l("Retention and security", "भण्डारण र सुरक्षा"), body: [l("We keep information only as long as needed for the purpose it was given, or as required by law, and take reasonable steps to protect it.", "जानकारी आवश्यक अवधि वा कानुनले तोकेसम्म मात्र राखिन्छ र सुरक्षाका उचित उपाय अपनाइन्छ।")] },
      { heading: l("Your rights", "तपाईंका अधिकार"), body: [l("You may ask to see, correct or delete your information. This policy is intended to be read with the Constitution of Nepal's right to privacy, the Privacy Act, 2075 (2018) and the Electronic Transactions Act, 2063 (2008).", "तपाईं आफ्नो जानकारी हेर्न, सच्याउन वा हटाउन अनुरोध गर्न सक्नुहुन्छ। यो नीति नेपालको संविधानको गोपनीयता हक, वैयक्तिक गोपनीयता सम्बन्धी ऐन, २०७५ र विद्युतीय कारोबार ऐन, २०६३ सँगै पढिनुपर्छ।")] },
      { heading: l("Contact", "सम्पर्क"), body: [l("Send privacy requests through the contact page.", "गोपनीयतासम्बन्धी अनुरोध सम्पर्क पृष्ठमार्फत पठाउनुहोस्।")] },
    ],
  },
  terms: {
    slug: "terms",
    title: l("Terms of Use", "प्रयोगका सर्त"),
    intro: l("The terms that apply when you use this website.", "यो वेबसाइट प्रयोग गर्दा लागू हुने सर्त।"),
    sections: [
      { heading: l("Use of the site", "साइटको प्रयोग"), body: [l("You may use this website for lawful purposes. Do not attempt to disrupt it, gain unauthorised access or send unlawful or misleading material through its forms.", "यो वेबसाइट कानुनसम्मत उद्देश्यका लागि प्रयोग गर्नुहोस्। अवरोध, अनधिकृत पहुँच वा गैरकानुनी र भ्रामक सामग्री पठाउने प्रयास नगर्नुहोस्।")] },
      { heading: l("No professional advice", "पेशेवर सल्लाह होइन"), body: [l("Content here is general information. Advice is given only under a written engagement.", "यहाँको सामग्री सामान्य जानकारी हो। सल्लाह लिखित सम्झौताअन्तर्गत मात्र दिइन्छ।")] },
      { heading: l("Fees and engagements", "शुल्क र काम"), body: [l("Fees, including any success-based component, are set out in the written agreement for each engagement. Nothing on this website is an offer.", "सफलतामा आधारित अंशसहितका शुल्क हरेक कामको लिखित सम्झौतामा तोकिन्छ। यस वेबसाइटको कुनै कुरा प्रस्ताव होइन।")] },
      { heading: l("Names and trademarks", "नाम र ट्रेडमार्क"), body: [l("Client and brand names belong to their owners and are shown for identification. Their appearance does not imply endorsement.", "ग्राहक र ब्रान्डका नाम सम्बन्धित धनीका हुन् र पहिचानका लागि देखाइएका हुन्। यसले अनुमोदन जनाउँदैन।")] },
      { heading: l("Liability", "दायित्व"), body: [l("To the extent permitted by law, we are not liable for loss arising from reliance on the website or from third-party services linked to it.", "कानुनले अनुमति दिएसम्म वेबसाइटमाथिको भर वा जोडिएका तेस्रो पक्ष सेवाबाट हुने क्षतिको दायित्व हामी लिँदैनौँ।")] },
      { heading: l("Governing law", "लागू कानुन"), body: [l("These terms are governed by the laws of Nepal, and disputes are subject to the courts of Kathmandu.", "यी सर्त नेपालको कानुनअनुसार हुनेछन् र विवाद काठमाडौंको अदालतको क्षेत्राधिकारमा पर्नेछ।")] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: l("Cookie Policy", "कुकी नीति"),
    intro: l("What this website stores in your browser, and your choices.", "यो वेबसाइटले ब्राउजरमा के राख्छ र तपाईंका विकल्प।"),
    sections: [
      { heading: l("Essential storage", "आवश्यक भण्डारण"), body: [l("We remember your cookie choice and whether you have already seen our enquiry pop-up in this session. A language preference cookie may be set.", "तपाईंको कुकी रोजाइ र यस सत्रमा सोधपुछ पपअप देखिसकेको कुरा सम्झिन्छौँ। भाषा रोजाइको कुकी पनि राखिन सक्छ।")] },
      { heading: l("Analytics, only with consent", "विश्लेषण, सहमतिपछि मात्र"), body: [l("If analytics is enabled and you accept, Google Analytics 4 and Hotjar are loaded to help us understand how the site is used. If you decline, they are not loaded.", "विश्लेषण सक्रिय भई तपाईंले स्वीकार गरेमा साइट प्रयोग बुझ्न Google Analytics 4 र Hotjar लोड हुन्छन्। अस्वीकार गरेमा लोड हुँदैनन्।")] },
      { heading: l("Embedded services", "इम्बेड गरिएका सेवा"), body: [l("Booking calendars, maps, video and live chat come from third parties and may set their own cookies when they load.", "बुकिङ क्यालेन्डर, नक्सा, भिडियो र लाइभ च्याट तेस्रो पक्षका हुन् र लोड हुँदा आफ्नै कुकी राख्न सक्छन्।")] },
      { heading: l("Changing your choice", "रोजाइ परिवर्तन"), body: [l("Use “Cookie settings” in the footer when analytics is enabled, or clear this site's data in your browser.", "विश्लेषण सक्रिय हुँदा फुटरको “कुकी सेटिङ” प्रयोग गर्नुहोस् वा ब्राउजरबाट साइट डेटा हटाउनुहोस्।")] },
    ],
  },
};
