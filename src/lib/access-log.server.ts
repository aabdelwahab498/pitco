import { getRequestHeader } from "@tanstack/react-start/server";

export type AccessEvent = "sign_in" | "password_change" | "grant_role" | "revoke_role";

/** Append-only write to the admin access log (service role; callers must already be authorized). */
export async function writeAccessLog(entry: { actorId: string; event: AccessEvent; targetEmail?: string | null; role?: string | null }) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: u } = await supabaseAdmin.auth.admin.getUserById(entry.actorId);
  await supabaseAdmin.from("admin_access_log").insert({
    actor_id: entry.actorId,
    actor_email: u?.user?.email ?? null,
    event: entry.event,
    target_email: entry.targetEmail ?? null,
    role: entry.role ?? null,
    user_agent: (getRequestHeader("user-agent") ?? "").slice(0, 300),
  });
}
