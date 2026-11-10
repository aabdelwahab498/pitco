CREATE TABLE public.admin_access_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  actor_id uuid,
  actor_email text,
  event text NOT NULL,
  target_email text,
  role text,
  user_agent text
);
CREATE INDEX admin_access_log_created_idx ON public.admin_access_log (created_at DESC);
GRANT SELECT ON public.admin_access_log TO authenticated;
GRANT ALL ON public.admin_access_log TO service_role;
ALTER TABLE public.admin_access_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read access log" ON public.admin_access_log FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'owner'));