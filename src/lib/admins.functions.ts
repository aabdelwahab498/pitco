import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type Ctx = { supabase: { rpc: (fn: "has_role", args: { _user_id: string; _role: "owner" | "admin" }) => PromiseLike<{ data: boolean | null }> }; userId: string };
async function assertOwner(context: Ctx) {
  const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "owner" });
  if (!data) throw new Error("Only the project owner can manage admins.");
}

export const listAdmins = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertOwner(context as unknown as Ctx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: roles } = await supabaseAdmin.from("user_roles").select("user_id, role");
    const { data: users } = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
    return (roles ?? []).map((r) => ({ userId: r.user_id, role: r.role, email: users?.users.find((u) => u.id === r.user_id)?.email ?? "—" }));
  });

export const grantAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => z.object({ email: z.string().trim().email().max(255), role: z.enum(["owner", "admin"]) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertOwner(context as unknown as Ctx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: users } = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
    const user = users?.users.find((u) => u.email?.toLowerCase() === data.email.toLowerCase());
    if (!user) return { ok: false as const, error: "no_account" };
    await supabaseAdmin.from("user_roles").upsert({ user_id: user.id, role: data.role }, { onConflict: "user_id,role" });
    await (await import("./access-log.server")).writeAccessLog({ actorId: context.userId, event: "grant_role", targetEmail: user.email ?? null, role: data.role });
    return { ok: true as const };
  });

export const revokeAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => z.object({ userId: z.string().uuid(), role: z.enum(["owner", "admin"]) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertOwner(context as unknown as Ctx);
    if (data.userId === context.userId) throw new Error("You cannot remove your own access.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId).eq("role", data.role);
    const { data: target } = await supabaseAdmin.auth.admin.getUserById(data.userId);
    await (await import("./access-log.server")).writeAccessLog({ actorId: context.userId, event: "revoke_role", targetEmail: target?.user?.email ?? null, role: data.role });
    return { ok: true as const };
  });
