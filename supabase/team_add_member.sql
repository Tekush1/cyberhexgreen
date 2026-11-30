-- Dashboard "Your team": the captain adds a teammate after registering.
-- The team code is public (it is in the referral link), so the captain's email is required too.
-- Same rules as registration: at most 4 players, one team per email. Rate-limited with pass_lookups.
CREATE OR REPLACE FUNCTION public.team_add_member(p_event text, p_code text, p_captain_email text, p_name text, p_email text)
 RETURNS text[]
 LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        v_cap text := lower(trim(coalesce(p_captain_email, '')));
        v_name text := left(trim(coalesce(p_name, '')), 80);
        v_mail text := left(lower(trim(coalesce(p_email, ''))), 120);
        r event_registrations%ROWTYPE;
        v_hit text;
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  SELECT * INTO r FROM event_registrations WHERE event_slug = p_event AND referral_code = upper(trim(coalesce(p_code, ''))) FOR UPDATE;
  IF NOT FOUND OR lower(r.captain_email) <> v_cap THEN
    RAISE EXCEPTION 'Only the team captain can add players. Enter the email the captain registered with.' USING ERRCODE = 'P0001';
  END IF;
  IF length(v_name) < 2 THEN RAISE EXCEPTION 'Please enter the teammate''s full name' USING ERRCODE = 'P0001'; END IF;
  IF v_mail !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN RAISE EXCEPTION 'Please enter a valid email for your teammate' USING ERRCODE = 'P0001'; END IF;
  IF jsonb_array_length(coalesce(r.members, '[]'::jsonb)) >= 3 THEN RAISE EXCEPTION 'Your team already has 4 players' USING ERRCODE = 'P0001'; END IF;
  SELECT x.team_name INTO v_hit FROM event_registrations x
   WHERE x.event_slug = p_event
     AND (lower(x.captain_email) = v_mail OR EXISTS (SELECT 1 FROM jsonb_array_elements(x.members) m WHERE lower(trim(m->>'email')) = v_mail))
   LIMIT 1;
  IF v_hit IS NOT NULL THEN
    RAISE EXCEPTION '% is already in the team "%". A player can be in one team only.', v_mail, v_hit USING ERRCODE = 'P0001';
  END IF;
  UPDATE event_registrations
     SET members = coalesce(members, '[]'::jsonb) || jsonb_build_array(jsonb_build_object('name', v_name, 'email', v_mail))
   WHERE id = r.id;
  RETURN ARRAY[r.captain_name] || ARRAY(SELECT m->>'name' FROM jsonb_array_elements(coalesce(r.members, '[]'::jsonb)) m) || v_name;
END $$;
REVOKE ALL ON FUNCTION public.team_add_member(text, text, text, text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.team_add_member(text, text, text, text, text) TO anon, authenticated;
