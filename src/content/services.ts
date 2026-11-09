import type { ImageKey } from "./images";
import type { ProjectCategory } from "./projects";

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  capabilities: string[];
  image: ImageKey;
  gallery: ImageKey[];
  relatedCategories: ProjectCategory[];
};

export const services: Service[] = [
  {
    slug: "contracting-finishing",
    title: "المقاولات العامة والتشطيبات",
    short: "أعمال مقاولات متكاملة وتشطيبات داخلية وخارجية تُنفَّذ بعناية بالتفاصيل.",
    intro:
      "نتولى أعمال المقاولات العامة والتشطيبات للمشروعات السكنية والسياحية والمنشآت، بدءًا من الأعمال الإنشائية وحتى اللمسات النهائية للديكور، مع تنسيق متكامل بين مراحل التنفيذ.",
    capabilities: ["المقاولات العامة", "التشطيبات الداخلية", "التشطيبات الخارجية والواجهات", "أعمال الديكور", "الأعمال الإنشائية المرتبطة بالمشروع"],
    image: "contracting",
    gallery: ["contracting", "villa", "institutional"],
    relatedCategories: ["residential", "institutional", "industrial"],
  },
  {
    slug: "swimming-pools",
    title: "حمامات السباحة",
    short: "تصميم وتنفيذ حمامات السباحة للفيلات الخاصة والمنتجعات الكبرى.",
    intro:
      "نصمم وننفذ حمامات السباحة بما يتناسب مع طبيعة كل مشروع، من حمامات الفيلات الخاصة إلى البيئات الأكبر في القرى والمنتجعات السياحية.",
    capabilities: ["تصميم حمامات السباحة", "تنفيذ حمامات الفيلات الخاصة", "حمامات القرى والمنتجعات السياحية", "تنسيق المسطحات المحيطة بالحمام"],
    image: "pools",
    gallery: ["pools", "hero", "villa"],
    relatedCategories: ["resorts", "residential"],
  },
  {
    slug: "landscape-irrigation",
    title: "اللاندسكيب وشبكات الري",
    short: "تنسيق الحدائق، الممرات والخرسانة المطبوعة، وشبكات ري مدروسة.",
    intro:
      "نحوّل المساحات المفتوحة إلى بيئات خضراء متكاملة، عبر تنفيذ أعمال اللاندسكيب والممرات والأرضيات وشبكات الري للحدائق العامة والمنتجعات والمشروعات السكنية.",
    capabilities: ["تنسيق وتنفيذ الحدائق", "أعمال اللاندسكيب", "الممرات والأرضيات والخرسانة المطبوعة", "شبكات الري"],
    image: "landscape",
    gallery: ["landscape", "hero", "villa"],
    relatedCategories: ["landscape", "resorts", "residential"],
  },
  {
    slug: "agriculture-sports",
    title: "الزراعات والملاعب الرياضية",
    short: "زراعات تجميلية، مشاتل، إنتاج النجيل، وتنفيذ الملاعب الرياضية.",
    intro:
      "نعمل في مجال الزراعات التجميلية والمشاتل وإنتاج النجيل، إلى جانب تنفيذ الملاعب الرياضية للأندية والاستادات.",
    capabilities: ["الزراعات التجميلية", "المشاتل", "إنتاج النجيل", "تنفيذ الملاعب الرياضية"],
    image: "sports",
    gallery: ["sports", "landscape", "industrial"],
    relatedCategories: ["sports", "landscape"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
