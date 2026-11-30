-- Every team gets its own number per event, in registration order (1, 2, 3 ...).
-- The boarding pass shows it as the flight number: HX-0001, HX-0002 ...
ALTER TABLE public.event_registrations ADD COLUMN IF NOT EXISTS team_no int;

WITH n AS (SELECT id, row_number() OVER (PARTITION BY event_slug ORDER BY created_at, id) AS rn FROM public.event_registrations)
UPDATE public.event_registrations r SET team_no = n.rn FROM n WHERE n.id = r.id AND r.team_no IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS event_registrations_team_no_uq ON public.event_registrations (event_slug, team_no);

CREATE OR REPLACE FUNCTION public.set_team_no() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF NEW.team_no IS NULL THEN
    PERFORM pg_advisory_xact_lock(hashtext('team_no:' || NEW.event_slug));
    SELECT coalesce(max(team_no), 0) + 1 INTO NEW.team_no FROM event_registrations WHERE event_slug = NEW.event_slug;
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.set_team_no() FROM public;
CREATE OR REPLACE TRIGGER event_registrations_team_no BEFORE INSERT ON public.event_registrations FOR EACH ROW EXECUTE FUNCTION public.set_team_no();

-- The pass reads the number with its own small function (pass_verify is left as it is).
CREATE OR REPLACE FUNCTION public.pass_team_no(p_event text, p_code text)
 RETURNS int LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT r.team_no FROM event_registrations r WHERE r.event_slug = p_event AND r.referral_code = upper(trim(p_code)) LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.pass_team_no(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.pass_team_no(text, text) TO anon, authenticated;

-- Helpers are not API calls: only the trigger and other functions use them.
REVOKE EXECUTE ON FUNCTION public.set_team_no() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.mask_email(text) FROM anon, authenticated;
ALTER FUNCTION public.mask_email(text) SET search_path TO 'public';
