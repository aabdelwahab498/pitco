import type { ImageKey } from "./images";

export type ProjectCategory =
  | "resorts"
  | "sports"
  | "residential"
  | "landscape"
  | "industrial"
  | "institutional"
  | "universities";

export type Text = { ar: string; en: string };

export const categories: { id: ProjectCategory | "all"; label: Text }[] = [
  { id: "all", label: { ar: "جميع المشروعات", en: "All Projects" } },
  { id: "resorts", label: { ar: "القرى والمنتجعات السياحية", en: "Resorts & Tourist Villages" } },
  { id: "sports", label: { ar: "الملاعب والنوادي الرياضية", en: "Stadiums & Sports Clubs" } },
  { id: "residential", label: { ar: "الفيلات والمشروعات السكنية", en: "Villas & Residential" } },
  { id: "landscape", label: { ar: "الحدائق واللاندسكيب", en: "Parks & Landscape" } },
  { id: "industrial", label: { ar: "المصانع والشركات", en: "Industry & Corporate" } },
  { id: "institutional", label: { ar: "المنشآت والهيئات الحكومية", en: "Government & Institutional" } },
  { id: "universities", label: { ar: "الجامعات والمنشآت التجارية", en: "Universities & Commercial" } },
];

/**
 * Names, locations and areas come from PITCO's existing project list.
 * Optional fields are omitted when undocumented. Images are illustrative only.
 */
export type Project = {
  slug: string;
  name: Text;
  category: ProjectCategory;
  location?: Text;
  areaM2?: number;
  image: ImageKey;
  gallery: ImageKey[];
  featured?: boolean;
};

export const projectRecords: Project[] = [
  { slug: "reef-oasis", name: { ar: "قرية ريف أويسيس", en: "Reef Oasis Village" }, category: "resorts", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 80000, image: "aerial", gallery: ["aerial", "hero", "pools", "landscape", "material"], featured: true },
  { slug: "golf-sinai", name: { ar: "قرية جولف سيناء", en: "Golf Sinai Village" }, category: "resorts", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 252000, image: "landscape", gallery: ["landscape", "hero", "pools"], featured: true },
  { slug: "panorama-beach", name: { ar: "قرية بانوراما بيتش", en: "Panorama Beach Village" }, category: "resorts", areaM2: 70000, image: "pools", gallery: ["pools", "hero", "landscape"] },
  { slug: "el-yasmeen", name: { ar: "قرية الياسمين", en: "El Yasmeen Village" }, category: "resorts", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 65000, image: "villa", gallery: ["villa", "landscape", "pools"] },
  { slug: "galala-resort", name: { ar: "منتجع الجلالة", en: "Galala Resort" }, category: "resorts", location: { ar: "العين السخنة", en: "Ain Sokhna" }, image: "hero", gallery: ["hero", "pools", "landscape"] },
  { slug: "cairo-stadium", name: { ar: "استاد القاهرة", en: "Cairo Stadium" }, category: "sports", areaM2: 8000, image: "sports", gallery: ["sports", "landscape"], featured: true },
  { slug: "alexandria-stadium", name: { ar: "استاد الإسكندرية", en: "Alexandria Stadium" }, category: "sports", areaM2: 8000, image: "sportsNight", gallery: ["sportsNight", "sports", "landscape"] },
  { slug: "zamalek-club", name: { ar: "نادي الزمالك", en: "Zamalek Sporting Club" }, category: "sports", areaM2: 8000, image: "sportsClub", gallery: ["sportsClub", "sportsPadel", "landscape"] },
  { slug: "smouha-hockey", name: { ar: "نادي سموحة – ملعب الهوكي", en: "Smouha Club — Hockey Pitch" }, category: "sports", areaM2: 7000, image: "hockey", gallery: ["hockey", "sportsClub"] },
  { slug: "coastal-road-garden", name: { ar: "حديقة الطريق الساحلي", en: "Coastal Road Garden" }, category: "landscape", areaM2: 200000, image: "landscape", gallery: ["landscape", "hero"], featured: true },
  { slug: "sunbul-arts-garden", name: { ar: "حديقة مدينة سنبل للفنون", en: "Sunbul City Arts Garden" }, category: "landscape", areaM2: 250000, image: "landscape", gallery: ["landscape", "villa"] },
  { slug: "rehab-zone-2", name: { ar: "المنطقة الثانية – مدينة الرحاب", en: "Al Rehab City — Zone 2" }, category: "landscape", areaM2: 40000, image: "villa", gallery: ["villa", "landscape"] },
  { slug: "ezz-steel", name: { ar: "مصنع حديد العز", en: "Ezz Steel Plant" }, category: "industrial", location: { ar: "العين السخنة", en: "Ain Sokhna" }, areaM2: 12000, image: "industrial", gallery: ["industrial", "landscape"], featured: true },
  { slug: "egyptian-fertilizers", name: { ar: "المصرية للأسمدة", en: "Egyptian Fertilizers" }, category: "industrial", location: { ar: "العين السخنة", en: "Ain Sokhna" }, areaM2: 70000, image: "industrial", gallery: ["industrial", "landscape"] },
  { slug: "nubaria-power", name: { ar: "محطة كهرباء النوبارية", en: "Nubaria Power Station" }, category: "industrial", areaM2: 25000, image: "industrial", gallery: ["industrial", "landscape"] },
  { slug: "cairo-airport", name: { ar: "مطار القاهرة الدولي", en: "Cairo International Airport" }, category: "institutional", image: "institutional", gallery: ["institutional", "landscape"] },
  { slug: "foreign-affairs-maspero", name: { ar: "وزارة الخارجية – ماسبيرو", en: "Ministry of Foreign Affairs — Maspero" }, category: "institutional", areaM2: 5000, image: "institutional", gallery: ["institutional", "landscape"] },
  { slug: "galala-university", name: { ar: "جامعة الجلالة", en: "Galala University" }, category: "universities", location: { ar: "العين السخنة", en: "Ain Sokhna" }, image: "institutional", gallery: ["institutional", "landscape"], featured: true },
  { slug: "villas-new-cairo", name: { ar: "فيلات خاصة – القاهرة الجديدة", en: "Private Villas — New Cairo" }, category: "residential", location: { ar: "القاهرة الجديدة", en: "New Cairo" }, image: "villa", gallery: ["villa", "pools", "contracting"] },
  { slug: "villas-north-coast", name: { ar: "فيلات خاصة – الساحل الشمالي", en: "Private Villas — North Coast" }, category: "residential", location: { ar: "الساحل الشمالي", en: "North Coast" }, image: "pools", gallery: ["pools", "villa", "contracting"] },
  { slug: "hyde-park-villas", name: { ar: "مجموعة فيلات – هايد بارك، القاهرة الجديدة", en: "Villa Collection — Hyde Park, New Cairo" }, category: "residential", location: { ar: "القاهرة الجديدة", en: "New Cairo" }, image: "contracting", gallery: ["contracting", "villa", "landscape"] },
];

