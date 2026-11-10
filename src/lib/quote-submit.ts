import { z } from "zod";

/** Localized validation messages (see src/i18n/messages/quote.ts → v). */
export type QuoteMessages = {
  fullName: string; fullNameMax: string; clientType: string; companyName: string; tooLong: string; phone: string;
  email: string; service: string; location: string; propertyType: string; description: string; descriptionMax: string; consent: string;
};

export const quoteBaseSchema = (v: QuoteMessages) =>
  z.object({
    fullName: z.string().trim().min(3, v.fullName).max(100, v.fullNameMax),
    clientType: z.enum(["individual", "company"], { required_error: v.clientType, invalid_type_error: v.clientType }),
    companyName: z.string().trim().max(150, v.tooLong).optional(),
    phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/, v.phone),
    email: z.string().trim().email(v.email).max(255, v.tooLong).optional().or(z.literal("")),
    service: z.string().min(1, v.service),
    location: z.string().trim().min(2, v.location).max(150, v.tooLong),
    propertyType: z.string().min(1, v.propertyType),
    area: z.string().trim().max(50, v.tooLong).optional(),
    budget: z.string().optional(),
    description: z.string().trim().min(15, v.description).max(2000, v.descriptionMax),
    consent: z.literal(true, { errorMap: () => ({ message: v.consent }) }),
  });

export const quoteSchema = (v: QuoteMessages) =>
  quoteBaseSchema(v).refine((d) => d.clientType !== "company" || (d.companyName && d.companyName.length >= 2), {
    path: ["companyName"],
    message: v.companyName,
  });

export type QuoteInput = z.infer<ReturnType<typeof quoteSchema>>;

/** Sends the request to the server, which saves it and scores it with Lovable AI. */
export async function submitQuote(data: QuoteInput, locale: "ar" | "en"): Promise<{ ok: true }> {
  const { submitQuoteRequest } = await import("./requests.functions");
  const { consent: _c, ...rest } = data;
  return submitQuoteRequest({ data: { ...rest, locale } });
}
