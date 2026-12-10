CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  locale text NOT NULL DEFAULT 'ar',
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new'
);
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_messages_created_idx ON public.contact_messages (created_at DESC);
CREATE POLICY "Staff read messages" ON public.contact_messages FOR SELECT TO authenticated USING ((select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff update messages" ON public.contact_messages FOR UPDATE TO authenticated USING ((select public.is_staff((select auth.uid())))) WITH CHECK ((select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff delete messages" ON public.contact_messages FOR DELETE TO authenticated USING ((select public.is_staff((select auth.uid()))));
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;