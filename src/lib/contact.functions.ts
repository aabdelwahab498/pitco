import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactInput = z.object({
  locale: z.enum(["ar", "en"]),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{10,16}$/),
  message: z.string().trim().min(5).max(1000),
});

/** Public: the contact page form. Saves the message for the admin inbox. */
export const submitContactMessage = createServerFn({ method: "POST" })
  .validator((d: unknown) => contactInput.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert(data);
    if (error) throw new Error("Could not save the message.");
    return { ok: true as const };
  });
