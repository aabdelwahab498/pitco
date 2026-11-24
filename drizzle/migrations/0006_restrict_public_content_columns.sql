REVOKE ALL ON public.site_content FROM anon;
REVOKE ALL (key,draft,published,updated_at) ON public.site_content FROM anon;
GRANT SELECT (key,published,updated_at) ON public.site_content TO anon;
REVOKE ALL ON public.site_daily_views FROM anon;
REVOKE ALL ON public.site_content FROM PUBLIC;
REVOKE ALL ON public.site_daily_views FROM PUBLIC;