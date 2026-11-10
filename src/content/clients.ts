/** Organizations referenced on PITCO's existing website. Logos to be added once approved. */
import type { Text } from "./projects";

export type ClientGroupRecord = { title: Text; items: { name: string; latin?: string; logoUrl?: string }[] };

export const clientGroupRecords: ClientGroupRecord[] = [
  {
    title: { ar: "الرياضة", en: "Sports" },
    items: [
      { name: "استاد القاهرة الدولي", latin: "Cairo International Stadium" },
      { name: "نادي الزمالك", latin: "Zamalek SC" },
      { name: "نادي سموحة", latin: "Smouha SC" },
      { name: "استاد الإسكندرية", latin: "Alexandria Stadium" },
    ],
  },
  {
    title: { ar: "الصناعة والطاقة", en: "Industry & Energy" },
    items: [
      { name: "حديد العز", latin: "Ezz Steel" },
      { name: "المصرية للأسمدة", latin: "Egyptian Fertilizers" },
      { name: "محطة كهرباء النوبارية", latin: "Nubaria Power Station" },
    ],
  },
  {
    title: { ar: "المنشآت والتعليم", en: "Institutions & Education" },
    items: [
      { name: "مطار القاهرة الدولي", latin: "Cairo International Airport" },
      { name: "وزارة الخارجية", latin: "Ministry of Foreign Affairs" },
      { name: "جامعة الجلالة", latin: "Galala University" },
      { name: "الجامعة الحديثة", latin: "Modern University" },
    ],
  },
  {
    title: { ar: "السياحة والتطوير", en: "Tourism & Development" },
    items: [
      { name: "ريف أويسيس", latin: "Reef Oasis" },
      { name: "جولف سيناء", latin: "Golf Sinai" },
      { name: "هايد بارك", latin: "Hyde Park" },
      { name: "مدينة الرحاب", latin: "Al Rehab City" },
    ],
  },
];
