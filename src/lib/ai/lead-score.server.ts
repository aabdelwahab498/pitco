import { createOpenAI } from "@ai-sdk/openai";
import { NoObjectGeneratedError, Output, streamText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayRunIdFetch } from "./run-id.server";
import { CALL_THRESHOLD, IDEAL_CUSTOMER, type LeadInput, type LeadScore } from "../lead-scoring";

const schema = z.object({ score: z.number(), summary: z.string(), reasons: z.array(z.string()) });

export async function scoreLeadWithAI(lead: LeadInput): Promise<LeadScore> {
  const apiKey = process.env['LOVABLE_API_KEY'];
  if (!apiKey) throw new Error("AI is not configured.");
  const runIdFetch = createLovableAiGatewayRunIdFetch();
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });
  const result = streamText({
    model: provider.responses("openai/gpt-6-astra"),
    instructions: `You score sales leads for PITCO, an Egyptian landscaping, irrigation and swimming-pool contractor.\nIdeal customer:\n${IDEAL_CUSTOMER}\nReturn: score 0-100 (fit with the ideal customer), summary = one short Arabic sentence (max 25 words) describing the lead, reasons = 1-3 short Arabic phrases explaining the score. Use only facts in the lead; do not invent details.`,
    messages: [{ role: "user", content: JSON.stringify(lead) }],
    output: Output.object({ schema }),
    providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", include: ["reasoning.encrypted_content"] } },
  });
  try {
    const o = await result.output;
    const score = Math.max(0, Math.min(100, Math.round(o.score)));
    return { score, summary: o.summary.trim(), reasons: o.reasons.slice(0, 3), worthCall: score >= CALL_THRESHOLD };
  } catch (e) {
    if (NoObjectGeneratedError.isInstance(e)) throw new Error("AI returned an unreadable answer.");
    throw e;
  }
}
