// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
import { l } from "./types";
import { imageManifest, type ImageKey } from "./image-manifest";

const alts = {
  hero: l("Aerial view of dense, colourful commercial buildings in Kathmandu", "काठमाडौंका बाक्ला, रंगीन व्यावसायिक भवनहरूको हवाई दृश्य"),
  about: l("Terraced Nepali hillsides below a long line of Himalayan peaks in morning light", "बिहानको घाममा हिमालय शृङ्खलामुनि नेपालका गरा परेका पहाड"),
  contact: l("Tiered temple roofs and tightly packed buildings in Kathmandu", "काठमाडौंका तहगत मन्दिरका छाना र बाक्ला भवनहरू"),
  work: l("Kathmandu spread across the valley floor with hills and Himalayan snow peaks behind", "पछाडि पहाड र हिमशिखर सहित उपत्यकाभरि फैलिएको काठमाडौं"),
  "svc-management": l("A team working through a plan together around a meeting table in a city office", "सहरको कार्यालयमा बैठक टेबल वरिपरि योजनामा सँगै काम गर्दै टोली"),
  "svc-strategy": l("Two pairs of hands checking printed architectural floor plans with a calculator", "क्याल्कुलेटरसहित छापिएका भवन नक्सा जाँच्दै गरेका हातहरू"),
  "svc-retail": l("A finished shop interior with exposed timber trusses, product shelving and display tables", "काठका ट्रस, सामानका र्याक र प्रदर्शन टेबल भएको तयार पसलको भित्री भाग"),
  "svc-hospitality": l("Restaurant tables laid with glasses and menus, ready for service", "गिलास र मेनु राखेर सेवाका लागि तयार रेस्टुरेन्टका टेबल"),
  "svc-expansion": l("The Lower Manhattan skyline in New York seen across the water", "पानीपारिबाट देखिएको न्यूयोर्कको लोअर म्यानह्याटन"),
  "svc-large": l("Tower cranes working on top of a high-rise building under construction", "निर्माणाधीन अग्लो भवनमाथि काम गरिरहेका टावर क्रेन"),
  "sec-retail": l("Several floors of curved shopping-mall galleries around a bright atrium", "उज्यालो एट्रियम वरिपरि सपिङ मलका घुमाउरा तलाहरू"),
  "sec-residential": l("Facade of a modern apartment building with staggered glass balconies", "सिसाका बार्दली भएको आधुनिक अपार्टमेन्ट भवनको अग्रभाग"),
  "sec-hospitality": l("A hotel lobby with a curved timber reception counter and ringed ceiling", "घुमाउरो काठको रिसेप्सन काउन्टर भएको होटल लबी"),
  "sec-publication": l("Printed sheets running through the rollers of a printing press", "छापाखानाको रोलरबाट गुज्रिरहेका छापिएका पानाहरू"),
  "sec-fmcg": l("A tall warehouse aisle stacked with cartons on both sides", "दुवैतिर कार्टुन चाङ लगाइएको अग्लो गोदाम"),
  "sec-healthcare": l("A clean, empty hospital corridor with waiting benches", "प्रतीक्षा बेन्चसहितको सफा, खाली अस्पताल करिडोर"),
  "net-helsinki": l("Helsinki harbour with a ferry and the white cathedral above the waterfront", "फेरी र सेतो क्याथेड्रल सहितको हेलसिन्की बन्दरगाह"),
  "net-delhi": l("India Gate in New Delhi in warm evening light", "साँझको न्यानो प्रकाशमा नयाँ दिल्लीको इन्डिया गेट"),
} satisfies Record<ImageKey, unknown>;

export const images = Object.fromEntries(
  (Object.keys(imageManifest) as ImageKey[]).map((key) => [key, { ...imageManifest[key], alt: alts[key] }]),
) as { [K in ImageKey]: (typeof imageManifest)[K] & { alt: (typeof alts)[K] } };
