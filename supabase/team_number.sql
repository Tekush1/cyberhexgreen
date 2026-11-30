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
DROP TRIGGER IF EXISTS event_registrations_team_no ON public.event_registrations;
CREATE TRIGGER event_registrations_team_no BEFORE INSERT ON public.event_registrations FOR EACH ROW EXECUTE FUNCTION public.set_team_no();

-- pass_verify now also returns the team number (return type changed, so drop and recreate).
DROP FUNCTION IF EXISTS public.pass_verify(text, text);
CREATE FUNCTION public.pass_verify(p_event text, p_code text)
 RETURNS TABLE (team_name text, captain_name text, players text[], country text, organization text, registered_at timestamptz, team_no int)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT r.team_name, r.captain_name,
         ARRAY[r.captain_name] || COALESCE((SELECT array_agg(m->>'name') FROM jsonb_array_elements(r.members) m WHERE coalesce(m->>'name','') <> ''), '{}'),
         r.country, r.organization, r.created_at, r.team_no
  FROM event_registrations r
  WHERE r.event_slug = p_event AND r.referral_code = upper(trim(p_code))
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.pass_verify(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.pass_verify(text, text) TO anon, authenticated;
