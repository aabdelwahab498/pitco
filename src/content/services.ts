import type { ImageKey } from "./images";
import type { ProjectCategory, Text } from "./projects";

export type ServiceRecord = {
  slug: string;
  title: Text;
  short: Text;
  intro: Text;
  capabilities: Text[];
  image: ImageKey;
  gallery: ImageKey[];
  relatedCategories: ProjectCategory[];
};

export const serviceRecords: ServiceRecord[] = [
  {
    slug: "contracting-finishing",
    title: { ar: "المقاولات العامة والتشطيبات", en: "General Contracting & Finishing" },
    short: {
      ar: "أعمال مقاولات متكاملة وتشطيبات داخلية وخارجية تُنفَّذ بعناية بالتفاصيل.",
      en: "Integrated contracting with interior and exterior finishing, delivered with care for every detail.",
    },
    intro: {
      ar: "نتولى أعمال المقاولات العامة والتشطيبات للمشروعات السكنية والسياحية والمنشآت، بدءًا من الأعمال الإنشائية وحتى اللمسات النهائية للديكور، مع تنسيق متكامل بين مراحل التنفيذ.",
      en: "We deliver general contracting and finishing for residential, hospitality and institutional projects — from structural works through to the final decorative touches — with every phase of execution closely coordinated.",
    },
    capabilities: [
      { ar: "المقاولات العامة", en: "General contracting" },
      { ar: "التشطيبات الداخلية", en: "Interior finishing" },
      { ar: "التشطيبات الخارجية والواجهات", en: "Exterior finishing & facades" },
      { ar: "أعمال الديكور", en: "Decoration works" },
      { ar: "الأعمال الإنشائية المرتبطة بالمشروع", en: "Project-related structural works" },
    ],
    image: "contracting",
    gallery: ["contracting", "villa", "institutional"],
    relatedCategories: ["residential", "institutional", "industrial"],
  },
  {
    slug: "swimming-pools",
    title: { ar: "حمامات السباحة", en: "Swimming Pools" },
    short: {
      ar: "تصميم وتنفيذ حمامات السباحة للفيلات الخاصة والمنتجعات الكبرى.",
      en: "Design and construction of swimming pools for private villas and large resorts.",
    },
    intro: {
      ar: "نصمم وننفذ حمامات السباحة بما يتناسب مع طبيعة كل مشروع، من حمامات الفيلات الخاصة إلى البيئات الأكبر في القرى والمنتجعات السياحية.",
      en: "We design and build swimming pools tailored to the character of each project, from private villa pools to the larger settings of tourist villages and resorts.",
    },
    capabilities: [
      { ar: "تصميم حمامات السباحة", en: "Swimming pool design" },
      { ar: "تنفيذ حمامات الفيلات الخاصة", en: "Private villa pools" },
      { ar: "حمامات القرى والمنتجعات السياحية", en: "Resort and tourist-village pools" },
      { ar: "تنسيق المسطحات المحيطة بالحمام", en: "Surrounding pool-deck landscaping" },
    ],
    image: "pools",
    gallery: ["pools", "hero", "villa"],
    relatedCategories: ["resorts", "residential"],
  },
  {
    slug: "landscape-irrigation",
    title: { ar: "اللاندسكيب وشبكات الري", en: "Landscaping & Irrigation" },
    short: {
      ar: "تنسيق الحدائق، الممرات والخرسانة المطبوعة، وشبكات ري مدروسة.",
      en: "Garden landscaping, walkways and stamped concrete, and carefully planned irrigation networks.",
    },
    intro: {
      ar: "نحوّل المساحات المفتوحة إلى بيئات خضراء متكاملة، عبر تنفيذ أعمال اللاندسكيب والممرات والأرضيات وشبكات الري للحدائق العامة والمنتجعات والمشروعات السكنية.",
      en: "We transform open spaces into complete green environments, delivering landscaping, walkways, paving and irrigation networks for public parks, resorts and residential developments.",
    },
    capabilities: [
      { ar: "تنسيق وتنفيذ الحدائق", en: "Garden design and construction" },
      { ar: "أعمال اللاندسكيب", en: "Landscaping works" },
      { ar: "الممرات والأرضيات والخرسانة المطبوعة", en: "Walkways, paving & stamped concrete" },
      { ar: "شبكات الري", en: "Irrigation networks" },
    ],
    image: "landscape",
    gallery: ["landscape", "hero", "villa"],
    relatedCategories: ["landscape", "resorts", "residential"],
  },
  {
    slug: "agriculture-sports",
    title: { ar: "الزراعات والملاعب الرياضية", en: "Agriculture & Sports Facilities" },
    short: {
      ar: "زراعات تجميلية، مشاتل، إنتاج النجيل، وتنفيذ الملاعب الرياضية.",
      en: "Ornamental planting, nurseries, turf production, and sports pitch construction.",
    },
    intro: {
      ar: "نعمل في مجال الزراعات التجميلية والمشاتل وإنتاج النجيل، إلى جانب تنفيذ الملاعب الرياضية للأندية والاستادات.",
      en: "We work in ornamental planting, nurseries and turf production, alongside the construction of sports pitches for clubs and stadiums.",
    },
    capabilities: [
      { ar: "الزراعات التجميلية", en: "Ornamental planting" },
      { ar: "المشاتل", en: "Nurseries" },
      { ar: "إنتاج النجيل", en: "Turf production" },
      { ar: "تنفيذ الملاعب الرياضية", en: "Sports pitch construction" },
    ],
    image: "sports",
    gallery: ["sports", "landscape", "industrial"],
    relatedCategories: ["sports", "landscape"],
  },
];
