DROP POLICY "Public published content" ON public.site_content;
CREATE POLICY "Public published content" ON public.site_content FOR SELECT TO anon USING (true);
CREATE POLICY "Staff upload media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id='site-media' AND public.is_staff(auth.uid()));
CREATE POLICY "Staff preview media" ON storage.objects FOR SELECT TO authenticated USING (bucket_id='site-media' AND public.is_staff(auth.uid()));
CREATE POLICY "Staff remove media" ON storage.objects FOR DELETE TO authenticated USING (bucket_id='site-media' AND public.is_staff(auth.uid()));
CREATE FUNCTION public.media_is_published(media_path text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT media_path ~ '^/api/public/media/[0-9a-f-]+\.(jpg|png|webp)$' AND EXISTS (SELECT 1 FROM public.site_content WHERE published::text LIKE '%' || media_path || '%'); $$;
REVOKE ALL ON FUNCTION public.media_is_published(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.media_is_published(text) TO anon,authenticated;