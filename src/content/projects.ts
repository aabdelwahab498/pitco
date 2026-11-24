import type { ImageKey } from "./images";
import { referenceProjects } from "./reference-projects";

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
  { slug: "reef-oasis", name: { ar: "قرية ريف أويسيس", en: "Reef Oasis Village" }, category: "resorts", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 80000, image: "resortAerial", gallery: ["resortAerial", "pool1", "gardenPath", "entrance"], featured: true },
  { slug: "golf-sinai", name: { ar: "قرية جولف سيناء", en: "Golf Sinai Village" }, category: "resorts", location: { ar: "شرم الشيخ", en: "Sharm El Sheikh" }, areaM2: 252000, image: "golfWide", gallery: ["golfWide", "land1", "golfCourse"], featured: true },
  { slug: "panorama-beach", name: { ar: "قرية بانوراما بيتش", en: "Panorama Beach Village" }, category: "resorts", areaM2: 70000, image: "resortPool", gallery: ["resortPool", "pool2", "land2"] },
  { slug: "el-yasmeen", name: { ar: "قرية الياسمين", en: "El Yasmeen Village" }, category: "resorts", location: { ar: "6 أكتوبر", en: "6th of October" }, areaM2: 65000, image: "villaPoolDusk", gallery: ["villaPoolDusk", "gardenCorner", "pool3"] },
  { slug: "galala-resort", name: { ar: "منتجع الجلالة", en: "Galala Resort" }, category: "resorts", location: { ar: "العين السخنة", en: "Ain Sokhna" }, image: "hero", gallery: ["hero", "pool4", "land3"] },
  { slug: "cairo-stadium", name: { ar: "استاد القاهرة", en: "Cairo Stadium" }, category: "sports", areaM2: 8000, image: "stadiumFull", gallery: ["stadiumFull", "sportsField"], featured: true },
  { slug: "alexandria-stadium", name: { ar: "استاد الإسكندرية", en: "Alexandria Stadium" }, category: "sports", areaM2: 8000, image: "stadiumFlood", gallery: ["stadiumFlood", "stsportsBefore"] },
  { slug: "zamalek-club", name: { ar: "نادي الزمالك", en: "Zamalek Sporting Club" }, category: "sports", areaM2: 8000, image: "pitchBall", gallery: ["pitchBall", "sportsPadel"] },
  { slug: "smouha-hockey", name: { ar: "نادي سموحة – ملعب الهوكي", en: "Smouha Club — Hockey Pitch" }, category: "sports", areaM2: 7000, image: "turfBalls", gallery: ["turfBalls"] },
  { slug: "coastal-road-garden", name: { ar: "حديقة الطريق الساحلي", en: "Coastal Road Garden" }, category: "landscape", areaM2: 200000, image: "gardenRoses", gallery: ["gardenRoses", "stexec4"], featured: true },
  { slug: "sunbul-arts-garden", name: { ar: "حديقة مدينة سنبل للفنون", en: "Sunbul City Arts Garden" }, category: "landscape", areaM2: 250000, image: "artsGarden", gallery: ["artsGarden", "stinit4"] },
  { slug: "rehab-zone-2", name: { ar: "المنطقة الثانية – مدينة الرحاب", en: "Al Rehab City — Zone 2" }, category: "landscape", areaM2: 40000, image: "rehabZone", gallery: ["rehabZone", "rehabDusk", "material"] },
  { slug: "ezz-steel", name: { ar: "مصنع حديد العز", en: "Ezz Steel Plant" }, category: "industrial", location: { ar: "العين السخنة", en: "Ain Sokhna" }, areaM2: 12000, image: "industrial", gallery: ["industrial", "facade"], featured: true },
  { slug: "egyptian-fertilizers", name: { ar: "المصرية للأسمدة", en: "Egyptian Fertilizers" }, category: "industrial", location: { ar: "العين السخنة", en: "Ain Sokhna" }, areaM2: 70000, image: "fertilizersGrounds", gallery: ["fertilizersGrounds", "stone"] },
  { slug: "cairo-airport", name: { ar: "مطار القاهرة الدولي", en: "Cairo International Airport" }, category: "institutional", image: "institutional", gallery: ["institutional", "airportForecourt"] },
  { slug: "foreign-affairs-maspero", name: { ar: "وزارة الخارجية – ماسبيرو", en: "Ministry of Foreign Affairs — Maspero" }, category: "institutional", areaM2: 5000, image: "masperoFacade", gallery: ["masperoFacade", "finish1"] },
  { slug: "galala-university", name: { ar: "جامعة الجلالة", en: "Galala University" }, category: "universities", location: { ar: "العين السخنة", en: "Ain Sokhna" }, image: "galalaCampus", gallery: ["galalaCampus", "galalaLibrary"], featured: true },
  { slug: "villas-new-cairo", name: { ar: "فيلات خاصة – القاهرة الجديدة", en: "Private Villas — New Cairo" }, category: "residential", location: { ar: "القاهرة الجديدة", en: "New Cairo" }, image: "livingStair", gallery: ["livingStair", "wardrobe", "glassStair"] },
  { slug: "villas-north-coast", name: { ar: "فيلات خاصة – الساحل الشمالي", en: "Private Villas — North Coast" }, category: "residential", location: { ar: "الساحل الشمالي", en: "North Coast" }, image: "northCoastVilla", gallery: ["northCoastVilla", "villa", "finish2"] },
  { slug: "hyde-park-villas", name: { ar: "مجموعة فيلات – هايد بارك، القاهرة الجديدة", en: "Villa Collection — Hyde Park, New Cairo" }, category: "residential", location: { ar: "القاهرة الجديدة", en: "New Cairo" }, image: "contracting", gallery: ["contracting", "kitchen", "finish3"] },
  ...referenceProjects,
];


/** Discipline-level summary per category (what PITCO's work in that sector covers); not a per-project scope claim. */
export const categoryScope: Record<ProjectCategory, Text> = {
  resorts: { ar: "أعمال تنسيق المواقع واللاندسكيب وشبكات الري وحمامات السباحة داخل القرية.", en: "Site landscaping, irrigation networks and swimming-pool works within the village." },
  sports: { ar: "أعمال تجهيز الملاعب والنجيل وشبكات الري للمنشأة الرياضية.", en: "Pitch preparation, turf and irrigation works for the sports facility." },
  residential: { ar: "أعمال مقاولات وتشطيبات داخلية وخارجية مع تنسيق الحدائق.", en: "Contracting with interior and exterior finishing, plus garden landscaping." },
  landscape: { ar: "أعمال اللاندسكيب والزراعات وشبكات الري للمساحات الخضراء.", en: "Landscape, planting and irrigation works for green spaces." },
  industrial: { ar: "أعمال تنسيق المواقع والمسطحات الخضراء وشبكات الري داخل الموقع.", en: "Site landscaping, green areas and irrigation within the facility." },
  institutional: { ar: "أعمال تنسيق المواقع والزراعات وشبكات الري للمنشأة.", en: "Site landscaping, planting and irrigation for the facility." },
  universities: { ar: "أعمال تنسيق الحرم والمسطحات الخضراء وشبكات الري.", en: "Campus landscaping, green areas and irrigation networks." },
};
