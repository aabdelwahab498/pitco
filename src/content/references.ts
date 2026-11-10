import type { Text } from "./projects";

/** Full PITCO reference list, exactly as supplied by the client. Areas in m²; omitted when not given. */
export type ReferenceItem = { name: Text; location?: Text; areaM2?: number; note?: Text };
export type ReferenceGroup = { id: string; title: Text; items: ReferenceItem[] };

const t = (ar: string, en: string): Text => ({ ar, en });
const SHARM = t("شرم الشيخ", "Sharm El Sheikh");
const OCT = t("6 أكتوبر", "6th of October");
const SOKHNA = t("العين السخنة", "Ain Sokhna");

export const referenceGroups: ReferenceGroup[] = [
  { id: "resorts", title: t("القرى والمنتجعات السياحية", "Resorts & Tourist Villages"), items: [
    { name: t("قرية ريف أويسيس", "Reef Oasis Village"), location: SHARM, areaM2: 80000 },
    { name: t("قرية بانوراما بيتش", "Panorama Beach Village"), areaM2: 70000 },
    { name: t("قرية جولف سيناء", "Golf Sinai Village"), location: SHARM, areaM2: 252000 },
    { name: t("قرية الياسمين", "El Yasmeen Village"), location: OCT, areaM2: 65000 },
    { name: t("قرية مارينا", "Marina Village"), location: t("وادي الدوم", "Wadi El Dom"), areaM2: 40000 },
    { name: t("قرية إيليت", "Elite Village"), location: t("رأس سدر", "Ras Sudr"), areaM2: 63000 },
    { name: t("قرية كورال بيتش", "Coral Beach Village"), areaM2: 14000 },
    { name: t("قرية دلتا شرم", "Delta Sharm Village"), location: SHARM },
    { name: t("قرية اللوتس (مجموعة فيلات)", "Lotus Village (villa cluster)") },
    { name: t("بيفرلي هيلز", "Beverly Hills"), location: t("الطريق الصحراوي", "Desert Road") },
    { name: t("منتجع الجلالة", "Galala Resort"), location: SOKHNA },
  ]},
  { id: "sports", title: t("الملاعب والنوادي الرياضية", "Stadiums & Sports Clubs"), items: [
    { name: t("استاد القاهرة", "Cairo Stadium"), areaM2: 8000 },
    { name: t("استاد الإسكندرية", "Alexandria Stadium"), areaM2: 8000 },
    { name: t("استاد أسوان", "Aswan Stadium"), areaM2: 8000 },
    { name: t("استاد شبين الكوم", "Shebin El Kom Stadium"), areaM2: 8000 },
    { name: t("استاد المنيا", "Minya Stadium"), areaM2: 8000 },
    { name: t("استاد بورسعيد", "Port Said Stadium"), areaM2: 8000 },
    { name: t("استاد الإسماعيلية", "Ismailia Stadium"), areaM2: 8000 },
    { name: t("استاد الترسانة", "El Tersana Stadium"), areaM2: 8000 },
    { name: t("الاستاد الأولمبي", "Olympic Stadium"), areaM2: 7000 },
    { name: t("نادي الزمالك", "Zamalek Sporting Club"), areaM2: 8000 },
    { name: t("نادي سموحة – ملعب الهوكي", "Smouha Club — Hockey Pitch"), areaM2: 7000 },
    { name: t("وادي دجلة", "Wadi Degla"), location: t("المعادي", "Maadi"), areaM2: 7000 },
    { name: t("نادي الحرب الكيماوية", "Chemical Warfare Club"), areaM2: 6000 },
    { name: t("ملعب العريش", "El Arish Pitch"), areaM2: 7000 },
    { name: t("كلية الاحتياط", "Reserve Officers College"), location: t("فايد", "Fayed"), areaM2: 8000 },
    { name: t("جهاز 6 أكتوبر – ملعب كرة قدم", "6th of October Authority — Football Pitch"), areaM2: 16000 },
    { name: t("جهاز 6 أكتوبر – ملعب كرة طائرة", "6th of October Authority — Volleyball Court"), areaM2: 6000 },
  ]},
  { id: "residential", title: t("الفيلات الخاصة", "Private Villas"), items: [
    { name: t("فيلات خاصة", "Private Villas"), location: t("القاهرة الجديدة", "New Cairo") },
    { name: t("فيلات خاصة", "Private Villas"), location: t("التجمع الأول", "First Settlement") },
    { name: t("فيلات خاصة", "Private Villas"), location: t("الساحل الشمالي", "North Coast") },
    { name: t("فيلات خاصة", "Private Villas"), location: OCT },
    { name: t("فيلات خاصة", "Private Villas"), location: t("مارينا", "Marina") },
    { name: t("فيلات ومنازل", "Villas & Houses"), location: t("العاصمة الإدارية", "New Administrative Capital") },
    { name: t("مجموعة فيلات – هايد بارك", "Villa Collection — Hyde Park"), location: t("القاهرة الجديدة", "New Cairo") },
    { name: t("فيلا خاصة", "Private Villa"), location: t("أليكس ويست", "Alex West") },
  ]},
  { id: "presidential", title: t("أعمال لمقار رئاسية", "Presidential Premises"), items: [
    { name: t("أعمال مقاولات وتشطيبات ولاندسكيب وملاعب ومساحات خضراء لعدد من المقار الرئاسية", "Contracting, finishing, landscape, pitches and green areas for a number of presidential premises"), note: t("منذ عام 2000 حتى 2012", "2000 – 2012") },
  ]},
  { id: "landscape", title: t("الحدائق الخاصة والعامة", "Private & Public Gardens"), items: [
    { name: t("حديقة الطريق الساحلي", "Coastal Road Garden"), areaM2: 200000 },
    { name: t("حديقة مدينة سنبل للفنون", "Sunbul City Arts Garden"), location: t("الطريق الصحراوي", "Desert Road"), areaM2: 250000 },
    { name: t("حديقة قيادة الجيش الثالث", "Third Army Command Garden"), location: t("عجرود", "Ajrud"), areaM2: 50000 },
    { name: t("المنطقة الثانية – مدينة الرحاب", "Al Rehab City — Zone 2"), areaM2: 40000 },
    { name: t("حديقة منطقة محرم بك", "Moharram Bek Garden"), location: t("الإسكندرية", "Alexandria"), areaM2: 25000 },
    { name: t("حديقة طريق طابا السياحي", "Taba Tourist Road Garden"), location: t("طابا", "Taba"), areaM2: 11500 },
    { name: t("حديقة المركز التجاري الدولي", "International Trade Center Garden"), location: t("طريق إسكندرية الصحراوي", "Alexandria Desert Road"), areaM2: 7500 },
    { name: t("أعمال توسعات", "Expansion Works"), location: OCT },
  ]},
  { id: "industrial", title: t("المصانع والشركات", "Factories & Companies"), items: [
    { name: t("شركة بانسيه", "Pansieh Company"), location: SHARM, areaM2: 43700 },
    { name: t("شركة الكيماويات والتنمية المتطورة", "Chemicals & Advanced Development Co."), location: OCT, areaM2: 8000 },
    { name: t("المصرية للأسمدة", "Egyptian Fertilizers"), location: SOKHNA, areaM2: 70000 },
    { name: t("مصنع حديد العز", "Ezz Steel Plant"), location: SOKHNA, areaM2: 12000 },
    { name: t("مركز خدمة تويوتا", "Toyota Service Center"), areaM2: 1600 },
    { name: t("محطة كهرباء النوبارية", "Nubaria Power Station"), location: t("النوبارية", "Nubaria"), areaM2: 25000 },
    { name: t("محطة فلاتر", "Filtration Station"), location: t("مدينة الرحاب", "Al Rehab City") },
  ]},
  { id: "institutional", title: t("الهيئات الحكومية والموانئ والمطارات", "Government Bodies, Ports & Airports"), items: [
    { name: t("مطار القاهرة الدولي", "Cairo International Airport") },
    { name: t("ميناء الأدبية", "Adabiya Port"), location: t("السويس", "Suez"), areaM2: 19000 },
    { name: t("جهاز 6 أكتوبر", "6th of October Authority"), areaM2: 16500 },
    { name: t("الحزام الأخضر", "Green Belt"), location: OCT, areaM2: 420000 },
    { name: t("البفر زون", "Buffer Zone"), location: OCT, areaM2: 28000 },
    { name: t("هيئة الإمداد والتموين", "Supply & Logistics Authority"), location: t("العباسية", "Abbassia"), areaM2: 1950 },
  ]},
  { id: "universities", title: t("الوزارات والجامعات والمولات التجارية", "Ministries, Universities & Malls"), items: [
    { name: t("وزارة الخارجية", "Ministry of Foreign Affairs"), location: t("ماسبيرو", "Maspero"), areaM2: 5000 },
    { name: t("الجامعة الحديثة", "Modern University"), note: t("كلية الصيدلة 20,000م² – كلية طب الأسنان 15,000م² – كلية الطيران 20,000م²", "Pharmacy 20,000 m² · Dentistry 15,000 m² · Aviation 20,000 m²") },
    { name: t("جامعة الجلالة", "Galala University"), location: SOKHNA },
    { name: t("مول أميجو", "Amigo Mall"), location: SHARM, areaM2: 700000 },
    { name: t("مول مصر", "Mall of Egypt"), location: OCT, areaM2: 700000 },
    { name: t("مباني سكنية وإدارية", "Residential & Administrative Buildings"), location: t("مدينة العالمين", "El Alamein City") },
  ]},
];
