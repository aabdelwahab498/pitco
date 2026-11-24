DROP POLICY IF EXISTS "Public published content" ON public.site_content;
CREATE POLICY "Public published content" ON public.site_content FOR SELECT TO anon USING (published <> '{}'::jsonb);