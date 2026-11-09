// Design showcase imagery and captions taken from PITCO's own website (pitco.org/pitco).
const CDN = "https://d1yei2z3i6k35z.cloudfront.net/15822876/";

export interface ShowcaseItem {
  title: string;
  caption: string;
  src: string;
}
export interface ShowcaseGroup {
  key: string;
  label: string;
  en: string;
  headline: string;
  items: ShowcaseItem[];
}

export const showcase: ShowcaseGroup[] = [
  {
    key: "interior",
    label: "التصميمات الداخلية",
    en: "INTERIORS",
    headline: "أكثر من 28 عامًا في تشطيب الشقق والفيلات والقصور والمباني الإدارية",
    items: [
      { title: "دقة التنفيذ", caption: "تفاصيل هادئة ومريحة", src: CDN + "6ad0819e60a5d7.17468012_new.jpg" },
      { title: "التشطيبات الداخلية", caption: "أعمال الجبس بورد والحجر", src: CDN + "6ad08078552611.64054374_new3.jpg" },
      { title: "تصميمات عصرية", caption: "استغلال المساحات بذكاء", src: CDN + "6ad080f7c71881.63293775_new4.jpg" },
    ],
  },
  {
    key: "exterior",
    label: "التصميمات الخارجية",
    en: "FACADES",
    headline: "واجهات تُقرأ بصريًا من أول نظرة",
    items: [
      { title: "المعمار السكني", caption: "طراز معماري حديث", src: CDN + "6ad082681aa939.48555247_new6.jpg" },
      { title: "المعمار الساحلي", caption: "طراز البحر المتوسط", src: CDN + "6ad0825af15d76.22980716_new5.jpg" },
    ],
  },
  {
    key: "landscape",
    label: "اللاندسكيب",
    en: "LANDSCAPE",
    headline: "من التصميم إلى التنفيذ، عنصر واحد متكامل",
    items: [
      { title: "منتجعات وفنادق", caption: "حمامات السباحة بالمنتجعات السياحية", src: CDN + "6ad0802d8a0276.69052499_New2.jpg" },
      { title: "حدائق فيلات خارجية", caption: "لاندسكيب وأركان الجلوس الخارجية", src: CDN + "6ad07fc5358d47.49614163_new1.jpg" },
    ],
  },
  {
    key: "office",
    label: "التصميمات الإدارية",
    en: "WORKPLACE",
    headline: "تصميمات تخدم روح النشاط التجاري",
    items: [
      { title: "وحدات الاستقبال", caption: "استغلال المساحات المتوفرة في الشركات أفضل استغلال", src: CDN + "6ad082f5cbc920.09832881_new7.jpg" },
      { title: "المكاتب الداخلية", caption: "أعمال الجبس بورد وتوزيع الإضاءة", src: CDN + "6ad082e9a07c63.11484702_new8.jpg" },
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
