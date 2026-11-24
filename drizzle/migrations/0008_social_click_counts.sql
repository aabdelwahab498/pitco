CREATE TABLE public.site_social_clicks (day date NOT NULL DEFAULT current_date, platform text NOT NULL, placement text NOT NULL, clicks integer NOT NULL DEFAULT 0, PRIMARY KEY(day,platform,placement));
GRANT SELECT ON public.site_social_clicks TO authenticated;
GRANT ALL ON public.site_social_clicks TO service_role;
ALTER TABLE public.site_social_clicks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff view social clicks" ON public.site_social_clicks FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE FUNCTION public.record_social_click(click_platform text, click_placement text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN IF click_platform NOT IN ('facebook','instagram') OR click_placement NOT IN ('floating','mobile_bar') THEN RETURN; END IF; INSERT INTO public.site_social_clicks(day,platform,placement,clicks) VALUES(current_date,click_platform,click_placement,1) ON CONFLICT(day,platform,placement) DO UPDATE SET clicks=site_social_clicks.clicks+1; END; $$;
REVOKE ALL ON FUNCTION public.record_social_click(text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_social_click(text,text) TO anon,authenticated;
COMMENT ON TABLE public.site_social_clicks IS 'Daily social-link click totals by platform and placement. No visitor identifiers.';