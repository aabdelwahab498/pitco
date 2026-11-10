import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { LeadInput } from "./lead-scoring";

const quoteInput = z.object({
  locale: z.enum(["ar", "en"]),
  fullName: z.string().trim().min(2).max(100),
  clientType: z.enum(["individual", "company"]),
  companyName: z.string().trim().max(150).optional(),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/),
  email: z.string().trim().max(255).optional(),
  service: z.string().trim().min(1).max(200),
  location: z.string().trim().min(2).max(150),
  propertyType: z.string().trim().min(1).max(100),
  area: z.string().trim().max(50).optional(),
  budget: z.string().trim().max(100).optional(),
  description: z.string().trim().min(15).max(2000),
});

type AiPatch = { ai_score?: number; ai_summary?: string; ai_reasons?: string[]; worth_call?: boolean; ai_error: string | null };
type Row = { full_name: string; client_type: string; company_name: string | null; service: string; location: string; property_type: string; area: string | null; budget: string | null; description: string; email: string | null; phone: string };
const toLead = (r: Row): LeadInput => ({
  name: r.company_name ? `${r.full_name} (${r.company_name})` : r.full_name,
  service: r.service,
  location: r.location,
  message: `Client type: ${r.client_type}. Property: ${r.property_type}. Area: ${r.area ?? "-"}. Budget: ${r.budget ?? "-"}.\n${r.description}`,
  email: r.email ?? "",
  phone: r.phone,
});

async function scoreAndSave(id: string, row: Row, update: (patch: AiPatch) => PromiseLike<unknown>) {
  const { scoreLeadWithAI } = await import("./ai/lead-score.server");
  try {
    const s = await scoreLeadWithAI(toLead(row));
    await update({ ai_score: s.score, ai_summary: s.summary, ai_reasons: s.reasons, worth_call: s.worthCall, ai_error: null });
  } catch (e) {
    await update({ ai_error: e instanceof Error ? e.message.slice(0, 300) : "AI scoring failed" });
  }
  return id;
}

/** Public: the website's quote form. Saves the request, then scores it with Lovable AI. */
export const submitQuoteRequest = createServerFn({ method: "POST" })
  .validator((d: unknown) => quoteInput.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const row = {
      locale: data.locale, full_name: data.fullName, client_type: data.clientType,
      company_name: data.companyName || null, phone: data.phone, email: data.email || null,
      service: data.service, location: data.location, property_type: data.propertyType,
      area: data.area || null, budget: data.budget || null, description: data.description,
    };
    const { data: inserted, error } = await supabaseAdmin.from("quote_requests").insert(row).select("id").single();
    if (error || !inserted) throw new Error("Could not save the request.");
    await scoreAndSave(inserted.id, row, (patch) => supabaseAdmin.from("quote_requests").update(patch).eq("id", inserted.id));
    return { ok: true as const };
  });

/** Staff: re-run the AI score for one request. */
export const rescoreRequest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase.from("quote_requests").select("*").eq("id", data.id).single();
    if (error || !row) throw new Error("Not found or no permission.");
    await scoreAndSave(row.id, row, (patch) => context.supabase.from("quote_requests").update(patch).eq("id", row.id));
    return { ok: true as const };
  });
