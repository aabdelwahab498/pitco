export const company = {
  nameAr: "الشركة الهندسية للمقاولات والري والزراعات المتطورة (بيتكو)",
  shortName: "بيتكو",
  brand: "PITCO",
  tagline: "PITCO — Construction, Decoration & Landscaping",
  founded: 1997,
  chairman: { name: "م. طارق شمس", title: "رئيس مجلس الإدارة والعضو المنتدب" },
  phone: "011-4911-4444",
  phoneHref: "tel:+201149114444",
  whatsapp: "https://wa.me/201149114444",
  email: "Pitco2004@gmail.com",
  address: "التسعين الشمالي – التجمع الخامس، القاهرة الجديدة، مصر",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("North 90th Street, Fifth Settlement, New Cairo, Egypt"),
};

export const stats = [
  { value: "1997", label: "عام التأسيس" },
  { value: "+150", label: "مشروع بحسب بيانات الشركة" },
  { value: "+28", label: "عامًا من الخبرة" },
  { value: "4", label: "تخصصات رئيسية" },
];

export const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/services", label: "خدماتنا" },
  { to: "/projects", label: "سابقة أعمالنا" },
  { to: "/clients", label: "عملاؤنا" },
  { to: "/contact", label: "تواصل معنا" },
] as const;
