import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayRunIdFetch } from "./run-id.server";
import {readCmsRows} from "@/content/cms-schema";
import {publicContentClient} from "@/lib/public-content.server";
import {projectRecords} from "@/content/projects";
import { companyRecord, statRecords } from "@/content/company";
import { resolveSocialLinks } from "@/lib/social-links";
import { serviceRecords } from "@/content/services";
import { clientGroupRecords } from "@/content/clients";

/** Facts the assistant may use — built only from the site's own verified content files. */
async function knowledge() {
  const client=publicContentClient();
  const {data}=await client.from('site_content').select('key,published');
  const cms=readCmsRows(data ?? []);
  const {data:contact}=await client.from('site_settings').select('phone,whatsapp,email,facebook,instagram').eq('id',1).maybeSingle();
  const c={...(cms.company ?? companyRecord),...Object.fromEntries(Object.entries(contact ?? {}).filter(([,v])=>!!v))};
  const services=cms.services ?? serviceRecords;
  const projects=(cms.projects ?? projectRecords).filter(p=>!('visible' in p)||p.visible!==false);
  const clients=cms.clients ?? clientGroupRecords.flatMap(g=>g.items);
  // Only a real company page/profile URL is ever offered to a visitor.
  const social = resolveSocialLinks({ facebook: c.facebook, instagram: c.instagram });
  const socialLine = [
    social.facebook ? `Facebook page: ${social.facebook}` : null,
    social.instagram ? `Instagram: ${social.instagram}` : null,
  ].filter((x): x is string => x !== null).join(" ");
  return [
    `Company: ${c.name.ar} / ${c.name.en}. Founded ${c.founded}. Chairman: ${c.chairman.name.ar} (${c.chairman.title.en}).`,
    `Phone: ${c.phone}. WhatsApp: ${c.whatsapp}. Email: ${c.email}. Address: ${c.address.ar} / ${c.address.en}.`,
    ...(socialLine ? [socialLine] : []),
    `Stats: ${statRecords.map((s) => `${s.value} ${s.label.en}`).join("; ")}.`,
    "Services:",
    ...services.map((s) => `- ${s.title.ar} / ${s.title.en}: ${s.short.en} Capabilities: ${s.capabilities.map((x) => x.en).join(", ")}.`),
    "Past works (reference list):",
    ...projects.map(p=>`- ${p.name.ar} / ${p.name.en}${p.location ? ` (${p.location.ar})`:""}${p.areaM2 ? ` ${p.areaM2} m²`:""}`),
    "Clients shown on the site (not partnerships):",
    ...clients.map(c=>`- ${c.name}`),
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
    instructions: INSTRUCTIONS + await knowledge(),
    messages: await convertToModelMessages(messages),
    abortSignal: signal,
    providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", include: ["reasoning.encrypted_content"] } },
  }) };
}
