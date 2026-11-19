/** Organizations referenced on PITCO's existing website. Logos are public versions (Wikipedia / official sites); logoTone "dark" = logo has light text and needs a dark tile. */
import type { Text } from "./projects";
import zamalek from "@/assets/clients/zamalek-logo.png.asset.json";
import smouha from "@/assets/clients/smouha-logo.png.asset.json";
import cairoStadium from "@/assets/clients/cairo-stadium-logo.png.asset.json";
import alexStadium from "@/assets/clients/alexandria-stadium-logo.png.asset.json";
import ezz from "@/assets/clients/ezz-steel-logo.svg.asset.json";
import almasria from "@/assets/clients/almasria-fertilizers-logo.png.asset.json";
import airport from "@/assets/clients/cairo-airport-logo.png.asset.json";
import mfa from "@/assets/clients/mfa-egypt-logo.svg.asset.json";
import galala from "@/assets/clients/galala-university-logo.png.asset.json";
import mti from "@/assets/clients/modern-university-logo.png.asset.json";
import reef from "@/assets/clients/reef-oasis-logo.jpg.asset.json";
import golfHeights from "@/assets/clients/golf-heights-logo.png.asset.json";
import hydepark from "@/assets/clients/hyde-park-logo.webp.asset.json";
import tmg from "@/assets/clients/tmg-rehab-logo.webp.asset.json";


export type ClientRecord = { name: string; latin?: string; logoUrl?: string; logoTone?: "dark" };
export type ClientGroupRecord = { title: Text; items: ClientRecord[] };

export const clientGroupRecords: ClientGroupRecord[] = [
  {
    title: { ar: "الرياضة", en: "Sports" },
    items: [
      { name: "استاد القاهرة الدولي", latin: "Cairo International Stadium", logoUrl: cairoStadium.url },
      { name: "نادي الزمالك", latin: "Zamalek SC", logoUrl: zamalek.url },
      { name: "نادي سموحة", latin: "Smouha SC", logoUrl: smouha.url },
      { name: "استاد الإسكندرية", latin: "Alexandria Stadium", logoUrl: alexStadium.url, logoTone: "dark" },
    ],
  },
  {
    title: { ar: "الصناعة والطاقة", en: "Industry & Energy" },
    items: [
      { name: "حديد العز", latin: "Ezz Steel", logoUrl: ezz.url, logoTone: "dark" },
      { name: "المصرية للأسمدة", latin: "Egyptian Fertilizers", logoUrl: almasria.url },
    ],
  },
  {
    title: { ar: "المنشآت والتعليم", en: "Institutions & Education" },
    items: [
      { name: "مطار القاهرة الدولي", latin: "Cairo International Airport", logoUrl: airport.url },
      { name: "وزارة الخارجية", latin: "Ministry of Foreign Affairs", logoUrl: mfa.url },
      { name: "جامعة الجلالة", latin: "Galala University", logoUrl: galala.url },
      { name: "الجامعة الحديثة", latin: "Modern University", logoUrl: mti.url },
    ],
  },
  {
    title: { ar: "السياحة والتطوير", en: "Tourism & Development" },
    items: [
      { name: "ريف أويسيس", latin: "Reef Oasis", logoUrl: reef.url },
      { name: "جولف سيناء", latin: "Golf Sinai", logoUrl: golfHeights.url },
      { name: "هايد بارك", latin: "Hyde Park", logoUrl: hydepark.url },
      { name: "مدينة الرحاب", latin: "Al Rehab City", logoUrl: tmg.url },
    ],
  },
];

/** Flat list: the clients page shows every logo in one moving band, with no category divisions. */
export const clientRecords: ClientRecord[] = clientGroupRecords.flatMap((g) => g.items);

const byName = (name: string) => clientRecords.find((c) => c.name === name)!;

/** Client logo per project slug, shown next to the project name in the works catalogue. Projects whose client is not among the organizations above have no entry. */
export const projectClientLogos: Record<string, ClientRecord> = {
  "reef-oasis": byName("ريف أويسيس"),
  "golf-sinai": byName("جولف سيناء"),
  "cairo-stadium": byName("استاد القاهرة الدولي"),
  "alexandria-stadium": byName("استاد الإسكندرية"),
  "zamalek-club": byName("نادي الزمالك"),
  "smouha-hockey": byName("نادي سموحة"),
  "rehab-zone-2": byName("مدينة الرحاب"),
  "ezz-steel": byName("حديد العز"),
  "egyptian-fertilizers": byName("المصرية للأسمدة"),
  "cairo-airport": byName("مطار القاهرة الدولي"),
  "foreign-affairs-maspero": byName("وزارة الخارجية"),
  "galala-university": byName("جامعة الجلالة"),
  "hyde-park-villas": byName("هايد بارك"),
};
