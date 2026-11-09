import { z } from "zod";

export const quoteBaseSchema = z.object({
    fullName: z.string().trim().min(3, "يرجى إدخال الاسم الكامل").max(100, "الاسم طويل جدًا"),
    clientType: z.enum(["individual", "company"], { required_error: "يرجى اختيار نوع العميل" }),
    companyName: z.string().trim().max(150).optional(),
    phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/, "يرجى إدخال رقم هاتف صحيح"),
    email: z.string().trim().email("بريد إلكتروني غير صحيح").max(255).optional().or(z.literal("")),
    service: z.string().min(1, "يرجى اختيار الخدمة المطلوبة"),
    location: z.string().trim().min(2, "يرجى إدخال موقع المشروع").max(150),
    propertyType: z.string().min(1, "يرجى اختيار نوع المشروع"),
    area: z.string().trim().max(50).optional(),
    budget: z.string().optional(),
    description: z.string().trim().min(15, "يرجى كتابة وصف مختصر لا يقل عن 15 حرفًا").max(2000, "الوصف طويل جدًا"),
    consent: z.literal(true, { errorMap: () => ({ message: "يجب الموافقة على سياسة الخصوصية" }) }),
  });

export const quoteSchema = quoteBaseSchema.refine((d) => d.clientType !== "company" || (d.companyName && d.companyName.length >= 2), {
    path: ["companyName"],
    message: "يرجى إدخال اسم الشركة أو الجهة",
  });

export type QuoteInput = z.infer<typeof quoteSchema>;

/**
 * DEMO ONLY: nothing is sent anywhere. Replace the body with a real API call
 * (e.g. a server function or CRM endpoint) when the backend is connected.
 */
export async function submitQuote(_data: QuoteInput, _file?: File | null): Promise<{ demo: true }> {
  await new Promise((r) => setTimeout(r, 600));
  return { demo: true };
}
