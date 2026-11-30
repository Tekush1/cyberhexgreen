-- Public check behind the QR code on a boarding pass (cyberhx.com/<event>/verify?id=BTE27-IND-CODE&n=Name).
-- The code is already public (it is in the team's referral link), so this returns only what a pass shows:
-- team, captain, player names, country, organisation. No emails or phone numbers.
DROP FUNCTION IF EXISTS public.pass_verify(text, text);
CREATE FUNCTION public.pass_verify(p_event text, p_code text)
 RETURNS TABLE (team_name text, captain_name text, players text[], country text, organization text, registered_at timestamptz)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT r.team_name, r.captain_name,
         ARRAY[r.captain_name] || COALESCE((SELECT array_agg(m->>'name') FROM jsonb_array_elements(r.members) m WHERE coalesce(m->>'name','') <> ''), '{}'),
         r.country, r.organization, r.created_at
  FROM event_registrations r
  WHERE r.event_slug = p_event AND r.referral_code = upper(trim(p_code))
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.pass_verify(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.pass_verify(text, text) TO anon, authenticated;

-- "Already registered? View your boarding pass": captain or teammate email -> the team's pass code.
-- Rate-limited to 8 tries per IP per 10 minutes (pass_lookups). Returns only the code, team name and the matching name.
CREATE TABLE IF NOT EXISTS public.pass_lookups (
  id bigserial PRIMARY KEY,
  ip text NOT NULL DEFAULT '',
  at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS pass_lookups_ip_idx ON public.pass_lookups (ip, at DESC);
ALTER TABLE public.pass_lookups ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.pass_lookups FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.pass_find(p_event text, p_email text)
 RETURNS TABLE (code text, team_name text, name text)
 LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        v_email text := lower(trim(coalesce(p_email, '')));
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  DELETE FROM pass_lookups WHERE at < now() - interval '1 day';
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN RETURN; END IF;
  RETURN QUERY
    SELECT r.referral_code, r.team_name,
           CASE WHEN lower(r.captain_email) = v_email THEN r.captain_name
                ELSE (SELECT m->>'name' FROM jsonb_array_elements(r.members) m WHERE lower(trim(m->>'email')) = v_email LIMIT 1) END
    FROM event_registrations r
    WHERE r.event_slug = p_event
      AND (lower(r.captain_email) = v_email
           OR EXISTS (SELECT 1 FROM jsonb_array_elements(r.members) m WHERE lower(trim(m->>'email')) = v_email))
    LIMIT 1;
END $$;
REVOKE ALL ON FUNCTION public.pass_find(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.pass_find(text, text) TO anon, authenticated;
