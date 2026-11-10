import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayRunIdFetch } from "./run-id.server";
import { companyRecord, statRecords } from "@/content/company";
import { serviceRecords } from "@/content/services";
import { referenceGroups } from "@/content/references";
import { clientGroupRecords } from "@/content/clients";

/** Facts the assistant may use — built only from the site's own verified content files. */
function knowledge() {
  const c = companyRecord;
  return [
    `Company: ${c.name.ar} / ${c.name.en}. Founded ${c.founded}. Chairman: ${c.chairman.name.ar} (${c.chairman.title.en}).`,
    `Phone: ${c.phone}. WhatsApp: ${c.whatsapp}. Email: ${c.email}. Address: ${c.address.ar} / ${c.address.en}.`,
    `Stats: ${statRecords.map((s) => `${s.value} ${s.label.en}`).join("; ")}.`,
    "Services:",
    ...serviceRecords.map((s) => `- ${s.title.ar} / ${s.title.en}: ${s.short.en} Capabilities: ${s.capabilities.map((x) => x.en).join(", ")}.`),
    "Past works (reference list):",
    ...referenceGroups.map((g) => `- ${g.title.ar} / ${g.title.en}: ${g.items.map((i) => `${i.name.ar}${i.location ? ` (${i.location.ar})` : ""}${i.areaM2 ? ` ${i.areaM2} m²` : ""}`).join("; ")}`),
    "Clients shown on the site (not partnerships):",
    ...clientGroupRecords.map((g) => `- ${g.title.en}: ${g.items.map((i) => i.name).join(", ")}`),
    "Site pages: home /, about /about, services /services, projects /projects, clients /clients, contact /contact, request a quote /request-quote (English versions prefixed with /en).",
  ].join("\n");
}

const INSTRUCTIONS = `You are PITCO's website assistant for visitors.
Answer ONLY using the facts below. Never invent prices, timelines, years, project details, awards, partnerships or guarantees. If you don't know, say so and suggest contacting PITCO.
Reply in the visitor's language (Egyptian-friendly Modern Arabic by default, English if they write English). Keep answers short (max ~120 words), warm and professional, using markdown lists when helpful.
For pricing or project-specific questions, explain that a site visit/quote is needed and point to the quote page (/request-quote, or /en/request-quote in English) or WhatsApp/phone.
Politely decline topics unrelated to PITCO, landscaping, irrigation, pools, sports fields or contracting.

FACTS:
`;

export function streamAssistant(messages: UIMessage[], signal: AbortSignal) {
  const apiKey = process.env['LOVABLE_API_KEY'];
  if (!apiKey) throw new Error("AI is not configured.");
  const runIdFetch = createLovableAiGatewayRunIdFetch();
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });
  return { runIdFetch, start: async () => streamText({
    model: provider.responses("openai/gpt-6-astra"),
    instructions: INSTRUCTIONS + knowledge(),
    messages: await convertToModelMessages(messages),
    abortSignal: signal,
    providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", include: ["reasoning.encrypted_content"] } },
  }) };
}
