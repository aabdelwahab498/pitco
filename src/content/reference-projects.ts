import type { Project, Text } from "./projects";
import wMarinaPtr from "@/assets/photography/site-marina-village.webp.asset.json";
import wElitePtr from "@/assets/photography/site-elite-village.webp.asset.json";
import wCoralPtr from "@/assets/photography/site-coral-beach-village.webp.asset.json";
import wDeltaPtr from "@/assets/photography/site-delta-sharm-village.webp.asset.json";
import wLotusPtr from "@/assets/photography/site-lotus-village.webp.asset.json";
import wBeverlyPtr from "@/assets/photography/site-beverly-hills.webp.asset.json";
import wAswanPtr from "@/assets/photography/site-aswan-stadium.webp.asset.json";
import wShebinPtr from "@/assets/photography/site-shebin-stadium.webp.asset.json";
import wMinyaPtr from "@/assets/photography/site-minya-stadium.webp.asset.json";
import wPortSaidPtr from "@/assets/photography/site-port-said-stadium.webp.asset.json";
import wIsmailiaPtr from "@/assets/photography/site-ismailia-stadium.webp.asset.json";
import wTersanaPtr from "@/assets/photography/site-tersana-stadium.webp.asset.json";
import wOlympicPtr from "@/assets/photography/site-olympic-stadium.webp.asset.json";
import wDeglaPtr from "@/assets/photography/site-wadi-degla.webp.asset.json";
import wChemClubPtr from "@/assets/photography/site-chemical-warfare-club.webp.asset.json";
import wArishPtr from "@/assets/photography/site-el-arish-pitch.webp.asset.json";
import wFayedPtr from "@/assets/photography/site-reserve-officers-college.webp.asset.json";
import wOctFootballPtr from "@/assets/photography/site-october-football-pitch.webp.asset.json";
import wOctVolleyPtr from "@/assets/photography/site-october-volleyball-court.webp.asset.json";
import wFirstSettlementPtr from "@/assets/photography/site-villas-first-settlement.webp.asset.json";
import wOctVillasPtr from "@/assets/photography/site-villas-october.webp.asset.json";
import wMarinaVillasPtr from "@/assets/photography/site-villas-marina.webp.asset.json";
import wCapitalPtr from "@/assets/photography/site-villas-new-capital.webp.asset.json";
import wAlexWestPtr from "@/assets/photography/site-villa-alex-west.webp.asset.json";
import wPresidentialPtr from "@/assets/photography/site-presidential-premises.webp.asset.json";
import wAjrudPtr from "@/assets/photography/site-third-army-garden.webp.asset.json";
import wMoharramPtr from "@/assets/photography/site-moharram-bek-garden.webp.asset.json";
import wTabaPtr from "@/assets/photography/site-taba-road-garden.webp.asset.json";
import wItcPtr from "@/assets/photography/site-itc-garden.webp.asset.json";
import wOctExpansionPtr from "@/assets/photography/site-october-expansion-works.webp.asset.json";
import wPansiehPtr from "@/assets/photography/site-pansieh-company.webp.asset.json";
import wChemicalsPtr from "@/assets/photography/site-chemicals-advanced-development.webp.asset.json";
import wToyotaPtr from "@/assets/photography/site-toyota-service-center.webp.asset.json";
import wFiltersPtr from "@/assets/photography/site-rehab-filtration-station.webp.asset.json";
import wAdabiyaPtr from "@/assets/photography/site-adabiya-port.webp.asset.json";
import wOctAuthorityPtr from "@/assets/photography/site-october-authority.webp.asset.json";
import wGreenBeltPtr from "@/assets/photography/site-green-belt.webp.asset.json";
import wBufferZonePtr from "@/assets/photography/site-buffer-zone.webp.asset.json";
import wSupplyPtr from "@/assets/photography/site-supply-logistics-authority.webp.asset.json";
import wModernUniPtr from "@/assets/photography/site-modern-university.webp.asset.json";
import wAmigoPtr from "@/assets/photography/site-amigo-mall.webp.asset.json";
import wMallEgyptPtr from "@/assets/photography/site-mall-of-egypt.webp.asset.json";
import wAlameinPtr from "@/assets/photography/site-alamein-buildings.webp.asset.json";

/** One distinct photo per reference-list project added to the catalog. */
export const referencePhotos = {wMarina: wMarinaPtr.url, wElite: wElitePtr.url, wCoral: wCoralPtr.url, wDelta: wDeltaPtr.url, wLotus: wLotusPtr.url, wBeverly: wBeverlyPtr.url, wAswan: wAswanPtr.url, wShebin: wShebinPtr.url, wMinya: wMinyaPtr.url, wPortSaid: wPortSaidPtr.url, wIsmailia: wIsmailiaPtr.url, wTersana: wTersanaPtr.url, wOlympic: wOlympicPtr.url, wDegla: wDeglaPtr.url, wChemClub: wChemClubPtr.url, wArish: wArishPtr.url, wFayed: wFayedPtr.url, wOctFootball: wOctFootballPtr.url, wOctVolley: wOctVolleyPtr.url, wFirstSettlement: wFirstSettlementPtr.url, wOctVillas: wOctVillasPtr.url, wMarinaVillas: wMarinaVillasPtr.url, wCapital: wCapitalPtr.url, wAlexWest: wAlexWestPtr.url, wPresidential: wPresidentialPtr.url, wAjrud: wAjrudPtr.url, wMoharram: wMoharramPtr.url, wTaba: wTabaPtr.url, wItc: wItcPtr.url, wOctExpansion: wOctExpansionPtr.url, wPansieh: wPansiehPtr.url, wChemicals: wChemicalsPtr.url, wToyota: wToyotaPtr.url, wFilters: wFiltersPtr.url, wAdabiya: wAdabiyaPtr.url, wOctAuthority: wOctAuthorityPtr.url, wGreenBelt: wGreenBeltPtr.url, wBufferZone: wBufferZonePtr.url, wSupply: wSupplyPtr.url, wModernUni: wModernUniPtr.url, wAmigo: wAmigoPtr.url, wMallEgypt: wMallEgyptPtr.url, wAlamein: wAlameinPtr.url};
export type ReferencePhotoKey = keyof typeof referencePhotos;

export const referencePhotoCaptions: Record<ReferencePhotoKey, Text> = {
  wMarina: { ar: "مسطحات خضراء ونخيل حول مباني منتجع", en: "Lawns and palms around resort buildings" },
  wElite: { ar: "حمام سباحة وسطح حجري بعد التنفيذ", en: "Swimming pool and stone deck after completion" },
  wCoral: { ar: "رشاشات ري تعمل في حديقة", en: "Sprinklers irrigating a garden" },
  wDelta: { ar: "حديقة منسقة بين مباني منتجع", en: "Landscaped garden between resort buildings" },
  wLotus: { ar: "مجموعة فيلات بحدائق منسقة", en: "Villa cluster with landscaped gardens" },
  wBeverly: { ar: "شارع داخلي بأشجار ومسطحات خضراء", en: "Internal street with trees and green verges" },
  wAswan: { ar: "نجيل ملعب كرة قدم بعد القص والتجهيز", en: "Football pitch turf after mowing and preparation" },
  wShebin: { ar: "ملعب كرة قدم ومدرجات", en: "Football pitch and stands" },
  wMinya: { ar: "تركيب نجيل صناعي لملعب", en: "Artificial turf being installed on a pitch" },
  wPortSaid: { ar: "ملعب كرة قدم بعد التجهيز", en: "Football pitch after preparation" },
  wIsmailia: { ar: "ملعب كرة قدم ومدرجات", en: "Football pitch and stands" },
  wTersana: { ar: "تخطيط خطوط ملعب كرة قدم", en: "Line marking on a football pitch" },
  wOlympic: { ar: "ملعب ومضمار ألعاب قوى", en: "Pitch and athletics track" },
  wDegla: { ar: "ملاعب نادٍ رياضي", en: "Sports club courts" },
  wChemClub: { ar: "ملعب نادٍ رياضي بالإضاءة", en: "Club pitch with floodlights" },
  wArish: { ar: "ري نجيل ملعب كرة قدم", en: "Irrigating a football pitch" },
  wFayed: { ar: "ساحة وملعب داخل منشأة", en: "Parade ground and pitch within a facility" },
  wOctFootball: { ar: "ملعب كرة قدم عام", en: "Public football pitch" },
  wOctVolley: { ar: "ملعب كرة طائرة مكشوف", en: "Outdoor volleyball court" },
  wFirstSettlement: { ar: "أعمال تشطيب واجهة فيلا", en: "Villa facade finishing works" },
  wOctVillas: { ar: "فيلا بحديقة منسقة", en: "Villa with a landscaped garden" },
  wMarinaVillas: { ar: "حمام سباحة خاص بحديقة فيلا", en: "Private pool in a villa garden" },
  wCapital: { ar: "فيلات سكنية أثناء التنفيذ", en: "Residential villas during construction" },
  wAlexWest: { ar: "تشطيب داخلي بأرضيات رخام", en: "Interior finishing with marble floors" },
  wPresidential: { ar: "حديقة رسمية بمسطحات وأسوار نباتية", en: "Formal garden with lawns and hedges" },
  wAjrud: { ar: "حديقة عامة بمسطحات وممرات", en: "Public park with lawns and paths" },
  wMoharram: { ar: "حديقة عامة منسقة", en: "Landscaped public garden" },
  wTaba: { ar: "تشجير ونخيل على جانب طريق", en: "Roadside planting and palms" },
  wItc: { ar: "مسطحات خضراء أمام مبنى تجاري", en: "Lawns in front of a commercial building" },
  wOctExpansion: { ar: "أعمال زراعة أشجار في موقع", en: "Tree planting works on site" },
  wPansieh: { ar: "خطوط ري بالتنقيط في موقع", en: "Drip irrigation lines on site" },
  wChemicals: { ar: "مسطحات خضراء بجوار منشأة صناعية", en: "Green areas beside an industrial facility" },
  wToyota: { ar: "واجهة مبنى خدمة سيارات", en: "Car service building exterior" },
  wFilters: { ar: "أحواض محطة معالجة مياه", en: "Water treatment plant basins" },
  wAdabiya: { ar: "منطقة ميناء على الساحل", en: "Port area on the coast" },
  wOctAuthority: { ar: "جزيرة وسطى مشجرة في طريق", en: "Planted median on a boulevard" },
  wGreenBelt: { ar: "صفوف أشجار مزروعة حديثًا", en: "Rows of newly planted trees" },
  wBufferZone: { ar: "شتلات أشجار مع شبكة ري", en: "Young trees with an irrigation network" },
  wSupply: { ar: "فناء مبنى بمسطحات خضراء", en: "Building courtyard with green areas" },
  wModernUni: { ar: "حرم جامعي بمسطحات خضراء", en: "University campus lawns" },
  wAmigo: { ar: "واجهة مركز تجاري ومسطحات حوله", en: "Shopping centre exterior and surrounding planting" },
  wMallEgypt: { ar: "مبنى مركز تجاري", en: "Shopping centre building" },
  wAlamein: { ar: "مبانٍ سكنية وإدارية", en: "Residential and administrative buildings" },
};

/** Remaining projects from PITCO's reference list; names, locations and areas come from that list. */
export const referenceProjects: Project[] = [
  { slug: "marina-village", name: { ar: "قرية مارينا", en: "Marina Village" }, category: "resorts", location: { ar: "وادي الدوم", en: "Wadi El Dom" }, areaM2: 40000, image: "wMarina", gallery: ["wMarina"] },
  { slug: "elite-village", name: { ar: "قرية إيليت", en: "Elite Village" }, category: "resorts", location: { ar: "رأس سدر", en: "Ras Sudr" }, areaM2: 63000, image: "wElite", gallery: ["wElite"] },
  { slug: "coral-beach-village", name: { ar: "قرية كورال بيتش", en: "Coral Beach Village" }, category: "resorts", areaM2: 14000, image: "wCoral", gallery: ["wCoral"] },
  { slug: "delta-sharm-village", name: { ar: "قرية دلتا شرم", en: "Delta Sharm Village" }, category: "resorts", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, image: "wDelta", gallery: ["wDelta"] },
  { slug: "lotus-village", name: { ar: "قرية اللوتس (مجموعة فيلات)", en: "Lotus Village (villa cluster)" }, category: "resorts", image: "wLotus", gallery: ["wLotus"] },
  { slug: "beverly-hills", name: { ar: "بيفرلي هيلز", en: "Beverly Hills" }, category: "resorts", location: { ar: "الطريق الصحراوي", en: "Desert Road" }, image: "wBeverly", gallery: ["wBeverly"] },
  { slug: "aswan-stadium", name: { ar: "استاد أسوان", en: "Aswan Stadium" }, category: "sports", areaM2: 8000, image: "wAswan", gallery: ["wAswan"] },
  { slug: "shebin-stadium", name: { ar: "استاد شبين الكوم", en: "Shebin El Kom Stadium" }, category: "sports", areaM2: 8000, image: "wShebin", gallery: ["wShebin"] },
  { slug: "minya-stadium", name: { ar: "استاد المنيا", en: "Minya Stadium" }, category: "sports", areaM2: 8000, image: "wMinya", gallery: ["wMinya"] },
  { slug: "port-said-stadium", name: { ar: "استاد بورسعيد", en: "Port Said Stadium" }, category: "sports", areaM2: 8000, image: "wPortSaid", gallery: ["wPortSaid"] },
  { slug: "ismailia-stadium", name: { ar: "استاد الإسماعيلية", en: "Ismailia Stadium" }, category: "sports", areaM2: 8000, image: "wIsmailia", gallery: ["wIsmailia"] },
  { slug: "tersana-stadium", name: { ar: "استاد الترسانة", en: "El Tersana Stadium" }, category: "sports", areaM2: 8000, image: "wTersana", gallery: ["wTersana"] },
  { slug: "olympic-stadium", name: { ar: "الاستاد الأولمبي", en: "Olympic Stadium" }, category: "sports", areaM2: 7000, image: "wOlympic", gallery: ["wOlympic"] },
  { slug: "wadi-degla", name: { ar: "وادي دجلة", en: "Wadi Degla" }, category: "sports", location: { ar: "المعادي", en: "Maadi" }, areaM2: 7000, image: "wDegla", gallery: ["wDegla"] },
  { slug: "chemical-warfare-club", name: { ar: "نادي الحرب الكيماوية", en: "Chemical Warfare Club" }, category: "sports", areaM2: 6000, image: "wChemClub", gallery: ["wChemClub"] },
  { slug: "el-arish-pitch", name: { ar: "ملعب العريش", en: "El Arish Pitch" }, category: "sports", areaM2: 7000, image: "wArish", gallery: ["wArish"] },
  { slug: "reserve-officers-college", name: { ar: "كلية الاحتياط", en: "Reserve Officers College" }, category: "sports", location: { ar: "فايد", en: "Fayed" }, areaM2: 8000, image: "wFayed", gallery: ["wFayed"] },
  { slug: "october-football-pitch", name: { ar: "جهاز 6 أكتوبر – ملعب كرة قدم", en: "6th of October Authority — Football Pitch" }, category: "sports", areaM2: 16000, image: "wOctFootball", gallery: ["wOctFootball"] },
  { slug: "october-volleyball-court", name: { ar: "جهاز 6 أكتوبر – ملعب كرة طائرة", en: "6th of October Authority — Volleyball Court" }, category: "sports", areaM2: 6000, image: "wOctVolley", gallery: ["wOctVolley"] },
  { slug: "villas-first-settlement", name: { ar: "فيلات خاصة – التجمع الأول", en: "Private Villas — First Settlement" }, category: "residential", location: { ar: "التجمع الأول", en: "First Settlement" }, image: "wFirstSettlement", gallery: ["wFirstSettlement"] },
  { slug: "villas-october", name: { ar: "فيلات خاصة – 6 أكتوبر", en: "Private Villas — 6th of October" }, category: "residential", location: { ar: "6 أكتوبر", en: "6th of October" }, image: "wOctVillas", gallery: ["wOctVillas"] },
  { slug: "villas-marina", name: { ar: "فيلات خاصة – مارينا", en: "Private Villas — Marina" }, category: "residential", location: { ar: "مارينا", en: "Marina" }, image: "wMarinaVillas", gallery: ["wMarinaVillas"] },
  { slug: "villas-new-capital", name: { ar: "فيلات ومنازل – العاصمة الإدارية", en: "Villas & Houses — New Administrative Capital" }, category: "residential", location: { ar: "العاصمة الإدارية", en: "New Administrative Capital" }, image: "wCapital", gallery: ["wCapital"] },
  { slug: "villa-alex-west", name: { ar: "فيلا خاصة – أليكس ويست", en: "Private Villa — Alex West" }, category: "residential", location: { ar: "أليكس ويست", en: "Alex West" }, image: "wAlexWest", gallery: ["wAlexWest"] },
  { slug: "presidential-premises", name: { ar: "أعمال لمقار رئاسية", en: "Presidential Premises" }, category: "institutional", image: "wPresidential", gallery: ["wPresidential"] },
  { slug: "third-army-garden", name: { ar: "حديقة قيادة الجيش الثالث", en: "Third Army Command Garden" }, category: "landscape", location: { ar: "عجرود", en: "Ajrud" }, areaM2: 50000, image: "wAjrud", gallery: ["wAjrud"] },
  { slug: "moharram-bek-garden", name: { ar: "حديقة منطقة محرم بك", en: "Moharram Bek Garden" }, category: "landscape", location: { ar: "الإسكندرية", en: "Alexandria" }, areaM2: 25000, image: "wMoharram", gallery: ["wMoharram"] },
  { slug: "taba-road-garden", name: { ar: "حديقة طريق طابا السياحي", en: "Taba Tourist Road Garden" }, category: "landscape", location: { ar: "طابا", en: "Taba" }, areaM2: 11500, image: "wTaba", gallery: ["wTaba"] },
  { slug: "itc-garden", name: { ar: "حديقة المركز التجاري الدولي", en: "International Trade Center Garden" }, category: "landscape", location: { ar: "طريق إسكندرية الصحراوي", en: "Alexandria Desert Road" }, areaM2: 7500, image: "wItc", gallery: ["wItc"] },
  { slug: "october-expansion-works", name: { ar: "أعمال توسعات – 6 أكتوبر", en: "Expansion Works — 6th of October" }, category: "landscape", location: { ar: "6 أكتوبر", en: "6th of October" }, image: "wOctExpansion", gallery: ["wOctExpansion"] },
  { slug: "pansieh-company", name: { ar: "شركة بانسيه", en: "Pansieh Company" }, category: "industrial", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 43700, image: "wPansieh", gallery: ["wPansieh"] },
  { slug: "chemicals-advanced-development", name: { ar: "شركة الكيماويات والتنمية المتطورة", en: "Chemicals & Advanced Development Co." }, category: "industrial", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 8000, image: "wChemicals", gallery: ["wChemicals"] },
  { slug: "toyota-service-center", name: { ar: "مركز خدمة تويوتا", en: "Toyota Service Center" }, category: "industrial", areaM2: 1600, image: "wToyota", gallery: ["wToyota"] },
  { slug: "rehab-filtration-station", name: { ar: "محطة فلاتر – مدينة الرحاب", en: "Filtration Station — Al Rehab City" }, category: "industrial", location: { ar: "مدينة الرحاب", en: "Al Rehab City" }, image: "wFilters", gallery: ["wFilters"] },
  { slug: "adabiya-port", name: { ar: "ميناء الأدبية", en: "Adabiya Port" }, category: "institutional", location: { ar: "السويس", en: "Suez" }, areaM2: 19000, image: "wAdabiya", gallery: ["wAdabiya"] },
  { slug: "october-authority", name: { ar: "جهاز 6 أكتوبر", en: "6th of October Authority" }, category: "institutional", areaM2: 16500, image: "wOctAuthority", gallery: ["wOctAuthority"] },
  { slug: "green-belt", name: { ar: "الحزام الأخضر – 6 أكتوبر", en: "Green Belt — 6th of October" }, category: "institutional", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 420000, image: "wGreenBelt", gallery: ["wGreenBelt"] },
  { slug: "buffer-zone", name: { ar: "البفر زون – 6 أكتوبر", en: "Buffer Zone — 6th of October" }, category: "institutional", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 28000, image: "wBufferZone", gallery: ["wBufferZone"] },
  { slug: "supply-logistics-authority", name: { ar: "هيئة الإمداد والتموين", en: "Supply & Logistics Authority" }, category: "institutional", location: { ar: "العباسية", en: "Abbassia" }, areaM2: 1950, image: "wSupply", gallery: ["wSupply"] },
  { slug: "modern-university", name: { ar: "الجامعة الحديثة", en: "Modern University" }, category: "universities", image: "wModernUni", gallery: ["wModernUni"] },
  { slug: "amigo-mall", name: { ar: "مول أميجو", en: "Amigo Mall" }, category: "universities", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 700000, image: "wAmigo", gallery: ["wAmigo"] },
  { slug: "mall-of-egypt", name: { ar: "مول مصر", en: "Mall of Egypt" }, category: "universities", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 700000, image: "wMallEgypt", gallery: ["wMallEgypt"] },
  { slug: "alamein-buildings", name: { ar: "مباني سكنية وإدارية – مدينة العالمين", en: "Residential & Administrative Buildings — El Alamein City" }, category: "universities", location: { ar: "مدينة العالمين", en: "El Alamein City" }, image: "wAlamein", gallery: ["wAlamein"] },
];
