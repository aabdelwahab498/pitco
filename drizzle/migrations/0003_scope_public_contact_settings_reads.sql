DROP POLICY IF EXISTS "Anyone reads settings" ON public.site_settings;
CREATE POLICY "Public reads published company contact" ON public.site_settings
FOR SELECT TO anon, authenticated
USING (id = 1);
CREATE POLICY "Staff read site settings" ON public.site_settings
FOR SELECT TO authenticated
USING (public.is_staff(auth.uid()));
REVOKE SELECT ON public.site_settings FROM anon, authenticated;
GRANT SELECT (id, phone, whatsapp, email, facebook, instagram) ON public.site_settings TO anon, authenticated;
GRANT SELECT (updated_at) ON public.site_settings TO authenticated;
COMMENT ON TABLE public.site_settings IS 'Published company contact record (id = 1). Store only public business contact information here; never customer details, administrator personal contacts, or secrets.';