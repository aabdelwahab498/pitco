import type { Text } from "./projects";

// Design showcase imagery and captions taken from PITCO's own website (pitco.org/pitco).
const CDN = "https://d1yei2z3i6k35z.cloudfront.net/15822876/";

export interface ShowcaseItemRecord {
  title: Text;
  caption: Text;
  src: string;
}
export interface ShowcaseGroupRecord {
  key: string;
  label: Text;
  en: string;
  headline: Text;
  items: ShowcaseItemRecord[];
}

export const showcaseRecords: ShowcaseGroupRecord[] = [
  {
    key: "interior",
    label: { ar: "التصميمات الداخلية", en: "Interiors" },
    en: "INTERIORS",
    headline: { ar: "أكثر من 28 عامًا في تشطيب الشقق والفيلات والقصور والمباني الإدارية", en: "Over 28 years finishing apartments, villas, palaces and office buildings" },
    items: [
      { title: { ar: "دقة التنفيذ", en: "Precise execution" }, caption: { ar: "تفاصيل هادئة ومريحة", en: "Calm, comfortable detailing" }, src: CDN + "6ad0819e60a5d7.17468012_new.jpg" },
      { title: { ar: "التشطيبات الداخلية", en: "Interior finishing" }, caption: { ar: "أعمال الجبس بورد والحجر", en: "Gypsum board and stone works" }, src: CDN + "6ad08078552611.64054374_new3.jpg" },
      { title: { ar: "تصميمات عصرية", en: "Contemporary design" }, caption: { ar: "استغلال المساحات بذكاء", en: "Intelligent use of space" }, src: CDN + "6ad080f7c71881.63293775_new4.jpg" },
    ],
  },
  {
    key: "exterior",
    label: { ar: "التصميمات الخارجية", en: "Exteriors" },
    en: "FACADES",
    headline: { ar: "واجهات تُقرأ بصريًا من أول نظرة", en: "Facades that read at first glance" },
    items: [
      { title: { ar: "المعمار السكني", en: "Residential architecture" }, caption: { ar: "طراز معماري حديث", en: "Modern architectural style" }, src: CDN + "6ad082681aa939.48555247_new6.jpg" },
      { title: { ar: "المعمار الساحلي", en: "Coastal architecture" }, caption: { ar: "طراز البحر المتوسط", en: "Mediterranean style" }, src: CDN + "6ad0825af15d76.22980716_new5.jpg" },
    ],
  },
  {
    key: "landscape",
    label: { ar: "اللاندسكيب", en: "Landscape" },
    en: "LANDSCAPE",
    headline: { ar: "من التصميم إلى التنفيذ، عنصر واحد متكامل", en: "From design to execution, one integrated discipline" },
    items: [
      { title: { ar: "منتجعات وفنادق", en: "Resorts & hotels" }, caption: { ar: "حمامات السباحة بالمنتجعات السياحية", en: "Swimming pools for tourist resorts" }, src: CDN + "6ad0802d8a0276.69052499_New2.jpg" },
      { title: { ar: "حدائق فيلات خارجية", en: "Villa gardens" }, caption: { ar: "لاندسكيب وأركان الجلوس الخارجية", en: "Landscape and outdoor seating areas" }, src: CDN + "6ad07fc5358d47.49614163_new1.jpg" },
    ],
  },
  {
    key: "office",
    label: { ar: "التصميمات الإدارية", en: "Offices" },
    en: "WORKPLACE",
    headline: { ar: "تصميمات تخدم روح النشاط التجاري", en: "Design that serves the spirit of the business" },
    items: [
      { title: { ar: "وحدات الاستقبال", en: "Reception areas" }, caption: { ar: "استغلال المساحات المتوفرة في الشركات أفضل استغلال", en: "Making the most of every corporate space" }, src: CDN + "6ad082f5cbc920.09832881_new7.jpg" },
      { title: { ar: "المكاتب الداخلية", en: "Interior offices" }, caption: { ar: "أعمال الجبس بورد وتوزيع الإضاءة", en: "Gypsum board works and lighting layout" }, src: CDN + "6ad082e9a07c63.11484702_new8.jpg" },
    ],
  },
];

export const agencies = [
  { name: "Hunter", src: CDN + "6abe3ded0b20b9.15328207_OIP1.webp" },
  { name: "Amiad", src: CDN + "6abe3eb9235f77.45070312_amiad-3inch-m103cl-filtomat-1000x1000.webp" },
  { name: "Omega Sport", src: CDN + "6abe3f46a9de09.50232383_154b4863b369f1caeb5ce8218ac61588.jpg" },
  { name: "Hayward", src: CDN + "6abe3fc7e7a3a2.22256435_OIP2.webp" },
  { name: "AstralPool", src: CDN + "6abe40e9ad8218.91444426_Ha9fa28f9fb7f4494afffccb4a9204622V.avif" },
];
