import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  name: z.string().max(200), service: z.string().max(200), location: z.string().max(200),
  message: z.string().max(3000), email: z.string().max(255), phone: z.string().max(50),
});

export const scoreLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }) => {
    const { scoreLeadWithAI } = await import("./ai/lead-score.server");
    try { return { ok: true as const, result: await scoreLeadWithAI(data) }; }
    catch (e) { return { ok: false as const, error: e instanceof Error ? e.message : "AI scoring failed." }; }
  });
