import type { ImageKey } from "./images";

export type ProjectCategory =
  | "resorts"
  | "sports"
  | "residential"
  | "landscape"
  | "industrial"
  | "institutional"
  | "universities";

export const categories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "جميع المشروعات" },
  { id: "resorts", label: "القرى والمنتجعات السياحية" },
  { id: "sports", label: "الملاعب والنوادي الرياضية" },
  { id: "residential", label: "الفيلات والمشروعات السكنية" },
  { id: "landscape", label: "الحدائق واللاندسكيب" },
  { id: "industrial", label: "المصانع والشركات" },
  { id: "institutional", label: "المنشآت والهيئات الحكومية" },
  { id: "universities", label: "الجامعات والمنشآت التجارية" },
];

export const categoryLabel = (id: ProjectCategory) => categories.find((c) => c.id === id)!.label;

/**
 * Names, locations and areas come from PITCO's existing project list.
 * Optional fields are omitted when undocumented. Images are illustrative only.
 */
export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  location?: string;
  areaM2?: number;
  image: ImageKey;
  gallery: ImageKey[];
  featured?: boolean;
};

export const projects: Project[] = [
  { slug: "reef-oasis", name: "قرية ريف أويسيس", category: "resorts", location: "شرم الشيخ", areaM2: 80000, image: "aerial", gallery: ["aerial", "hero", "pools", "landscape", "material"], featured: true },
  { slug: "golf-sinai", name: "قرية جولف سيناء", category: "resorts", location: "شرم الشيخ", areaM2: 252000, image: "landscape", gallery: ["landscape", "hero", "pools"], featured: true },
  { slug: "panorama-beach", name: "قرية بانوراما بيتش", category: "resorts", areaM2: 70000, image: "pools", gallery: ["pools", "hero", "landscape"] },
  { slug: "el-yasmeen", name: "قرية الياسمين", category: "resorts", location: "6 أكتوبر", areaM2: 65000, image: "villa", gallery: ["villa", "landscape", "pools"] },
  { slug: "galala-resort", name: "منتجع الجلالة", category: "resorts", location: "العين السخنة", image: "hero", gallery: ["hero", "pools", "landscape"] },
  { slug: "cairo-stadium", name: "استاد القاهرة", category: "sports", areaM2: 8000, image: "sports", gallery: ["sports", "landscape"], featured: true },
  { slug: "alexandria-stadium", name: "استاد الإسكندرية", category: "sports", areaM2: 8000, image: "sports", gallery: ["sports", "landscape"] },
  { slug: "zamalek-club", name: "نادي الزمالك", category: "sports", areaM2: 8000, image: "sports", gallery: ["sports", "landscape"] },
  { slug: "smouha-hockey", name: "نادي سموحة – ملعب الهوكي", category: "sports", areaM2: 7000, image: "sports", gallery: ["sports", "landscape"] },
  { slug: "coastal-road-garden", name: "حديقة الطريق الساحلي", category: "landscape", areaM2: 200000, image: "landscape", gallery: ["landscape", "hero"], featured: true },
  { slug: "sunbul-arts-garden", name: "حديقة مدينة سنبل للفنون", category: "landscape", areaM2: 250000, image: "landscape", gallery: ["landscape", "villa"] },
  { slug: "rehab-zone-2", name: "المنطقة الثانية – مدينة الرحاب", category: "landscape", areaM2: 40000, image: "villa", gallery: ["villa", "landscape"] },
  { slug: "ezz-steel", name: "مصنع حديد العز", category: "industrial", location: "العين السخنة", areaM2: 12000, image: "industrial", gallery: ["industrial", "landscape"], featured: true },
  { slug: "egyptian-fertilizers", name: "المصرية للأسمدة", category: "industrial", location: "العين السخنة", areaM2: 70000, image: "industrial", gallery: ["industrial", "landscape"] },
  { slug: "nubaria-power", name: "محطة كهرباء النوبارية", category: "industrial", areaM2: 25000, image: "industrial", gallery: ["industrial", "landscape"] },
  { slug: "cairo-airport", name: "مطار القاهرة الدولي", category: "institutional", image: "institutional", gallery: ["institutional", "landscape"] },
  { slug: "foreign-affairs-maspero", name: "وزارة الخارجية – ماسبيرو", category: "institutional", areaM2: 5000, image: "institutional", gallery: ["institutional", "landscape"] },
  { slug: "galala-university", name: "جامعة الجلالة", category: "universities", location: "العين السخنة", image: "institutional", gallery: ["institutional", "landscape"], featured: true },
  { slug: "villas-new-cairo", name: "فيلات خاصة – القاهرة الجديدة", category: "residential", location: "القاهرة الجديدة", image: "villa", gallery: ["villa", "pools", "contracting"] },
  { slug: "villas-north-coast", name: "فيلات خاصة – الساحل الشمالي", category: "residential", location: "الساحل الشمالي", image: "pools", gallery: ["pools", "villa", "contracting"] },
  { slug: "hyde-park-villas", name: "مجموعة فيلات – هايد بارك، القاهرة الجديدة", category: "residential", location: "القاهرة الجديدة", image: "contracting", gallery: ["contracting", "villa", "landscape"] },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const formatArea = (m2: number) => `${m2.toLocaleString("en-US")} م²`;

export function filterProjects(list: Project[], category: string, query: string) {
  const q = query.trim();
  return list.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q || p.name.includes(q) || (p.location ?? "").includes(q)),
  );
}

export function relatedProjects(p: Project, n = 3) {
  const same = projects.filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = projects.filter((x) => x.slug !== p.slug && x.category !== p.category);
  return [...same, ...rest].slice(0, n);
}
