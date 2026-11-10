/** Demo-only admin data. Nothing here is real or persisted; replace with a backend later. */
export type RequestStatus = "new" | "contacted" | "done";
export type DemoRequest = {
  id: string; name: string; phone: string; email: string; service: string;
  location: string; message: string; date: string; status: RequestStatus;
};
export const demoRequests: DemoRequest[] = [
  { id: "r1", name: "عميل تجريبي ١", phone: "01000000001", email: "demo1@example.com", service: "لاندسكيب", location: "القاهرة الجديدة", message: "مثال لطلب: تنسيق حديقة فيلا.", date: "2026-11-09", status: "new" },
  { id: "r2", name: "عميل تجريبي ٢", phone: "01000000002", email: "demo2@example.com", service: "حمامات سباحة", location: "الساحل الشمالي", message: "مثال لطلب: إنشاء حمام سباحة.", date: "2026-11-07", status: "contacted" },
  { id: "r3", name: "عميل تجريبي ٣", phone: "01000000003", email: "demo3@example.com", service: "أنظمة ري", location: "العين السخنة", message: "مثال لطلب: شبكة ري آلي.", date: "2026-11-02", status: "done" },
];
export type AdminRole = "owner" | "admin";
export type DemoAdmin = { email: string; role: AdminRole };
export const demoAdmins: DemoAdmin[] = [{ email: "owner@example.com", role: "owner" }];
