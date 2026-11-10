import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { writeAccessLog } from "./access-log.server";

/** Staff record their own sign-in / password change. */
export const logOwnAccessEvent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => z.object({ event: z.enum(["sign_in", "password_change"]) }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: staff } = await context.supabase.rpc("is_staff", { _user_id: context.userId });
    if (!staff) throw new Error("Forbidden");
    await writeAccessLog({ actorId: context.userId, event: data.event });
    return { ok: true as const };
  });
