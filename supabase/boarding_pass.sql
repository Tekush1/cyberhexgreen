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
