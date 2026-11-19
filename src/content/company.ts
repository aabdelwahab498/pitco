export const companyRecord = {
  name: { ar: "الشركة الهندسية للمقاولات والري والزراعات المتطورة (بيتكو)", en: "Engineering Company for Contracting, Irrigation & Advanced Agriculture (PITCO)" },
  shortName: { ar: "بيتكو", en: "PITCO" },
  brand: "PITCO",
  tagline: "PITCO — Construction, Decoration & Landscaping",
  founded: 1997,
  chairman: { name: { ar: "م. طارق شمس", en: "Eng. Tarek Shams" }, title: { ar: "رئيس مجلس الإدارة والعضو المنتدب", en: "Chairman & Managing Director" } },
  phone: "011-4911-4444",
  phoneHref: "tel:+201149114444",
  whatsapp: "https://wa.me/201149114444",
  /** TODO: replace with PITCO's official pages once provided. */
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  email: "Pitco2004@gmail.com",
  address: { ar: "التسعين الشمالي – التجمع الخامس، القاهرة الجديدة، مصر", en: "North 90th Street, Fifth Settlement, New Cairo, Egypt" },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("North 90th Street, Fifth Settlement, New Cairo, Egypt"),
};

export const statRecords = [
  { value: "1997", label: { ar: "عام التأسيس", en: "Founded" } },
  { value: "+800", label: { ar: "مشروع بحسب بيانات الشركة", en: "Projects (company records)" } },
  { value: "+28", label: { ar: "عامًا من الخبرة", en: "Years of experience" } },
  { value: "4", label: { ar: "تخصصات رئيسية", en: "Core disciplines" } },
];

export const navLinkRecords = [
  { to: "/", label: { ar: "الرئيسية", en: "Home" } },
  { to: "/about", label: { ar: "من نحن", en: "About Us" } },
  { to: "/services", label: { ar: "خدماتنا", en: "Services" } },
  { to: "/projects", label: { ar: "سابقة أعمالنا", en: "Projects" } },
  { to: "/clients", label: { ar: "عملاؤنا", en: "Clients & Partners" } },
  { to: "/contact", label: { ar: "تواصل معنا", en: "Contact Us" } },
];
