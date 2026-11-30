-- One team per email for an event: a captain or teammate email can be in only one team.
-- Replaces public.register_team (same signature) with the checks below, placed before the 5-minute limit
-- so people get the useful message first.
CREATE OR REPLACE FUNCTION public.register_team(p_event text, p_team text, p_country text, p_org text, p_name text, p_email text, p_phone text, p_members jsonb, p_ref text, p_device text DEFAULT ''::text)
 RETURNS TABLE(team_name text, referral_code text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_team text := trim(coalesce(p_team, ''));
  v_name text := trim(coalesce(p_name, ''));
  v_email text := lower(trim(coalesce(p_email, '')));
  v_ref text := nullif(upper(trim(coalesce(p_ref, ''))), '');
  v_ip text := request_ip();
  v_device text := left(regexp_replace(coalesce(p_device, ''), '[^A-Za-z0-9-]', '', 'g'), 64);
  v_members jsonb := '[]'::jsonb;
  m jsonb;
  v_code text;
  v_id uuid;
  v_hit text;
  v_mail text;
  v_seen text[] := ARRAY[]::text[];
BEGIN
  IF NOT registration_open(p_event) THEN RAISE EXCEPTION 'Registration is not open for this event' USING ERRCODE = 'P0001'; END IF;
  IF length(v_team) < 2 OR length(v_team) > 40 THEN RAISE EXCEPTION 'Team name must be 2 to 40 characters' USING ERRCODE = 'P0001'; END IF;
  IF length(v_name) < 2 OR length(v_name) > 80 THEN RAISE EXCEPTION 'Please enter your full name' USING ERRCODE = 'P0001'; END IF;
  IF length(trim(coalesce(p_org, ''))) < 2 THEN RAISE EXCEPTION 'Please enter your college or organisation' USING ERRCODE = 'P0001'; END IF;
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(v_email) > 120 THEN RAISE EXCEPTION 'Please enter a valid email' USING ERRCODE = 'P0001'; END IF;
  IF jsonb_typeof(coalesce(p_members, '[]'::jsonb)) <> 'array' OR jsonb_array_length(coalesce(p_members, '[]'::jsonb)) > 3 THEN
    RAISE EXCEPTION 'A team has at most 4 players' USING ERRCODE = 'P0001';
  END IF;
  FOR m IN SELECT * FROM jsonb_array_elements(coalesce(p_members, '[]'::jsonb)) LOOP
    IF length(trim(coalesce(m->>'name', ''))) > 0 THEN
      v_members := v_members || jsonb_build_array(jsonb_build_object(
        'name', left(trim(m->>'name'), 80), 'email', left(lower(trim(coalesce(m->>'email', ''))), 120)));
    END IF;
  END LOOP;

  -- Captain email: already a captain, or already a teammate in another team?
  SELECT r.team_name INTO v_hit FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.captain_email) = v_email LIMIT 1;
  IF v_hit IS NOT NULL THEN
    RAISE EXCEPTION 'This email has already registered the team "%". Use "Already registered?" at the top of this page to see your pass.', v_hit USING ERRCODE = 'P0001';
  END IF;
  SELECT r.team_name INTO v_hit FROM event_registrations r, jsonb_array_elements(r.members) x
   WHERE r.event_slug = p_event AND lower(trim(x->>'email')) = v_email LIMIT 1;
  IF v_hit IS NOT NULL THEN
    RAISE EXCEPTION 'You are already in the team "%". Please contact your team leader.', v_hit USING ERRCODE = 'P0001';
  END IF;

  -- Teammate emails: valid, different from each other and the captain, and not in another team.
  v_seen := ARRAY[v_email];
  FOR m IN SELECT * FROM jsonb_array_elements(v_members) LOOP
    v_mail := m->>'email';
    CONTINUE WHEN v_mail = '';
    IF v_mail !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN RAISE EXCEPTION 'Please check the email of %', m->>'name' USING ERRCODE = 'P0001'; END IF;
    IF v_mail = ANY (v_seen) THEN RAISE EXCEPTION 'Each player needs a different email (% is used twice)', v_mail USING ERRCODE = 'P0001'; END IF;
    v_seen := v_seen || v_mail;
    SELECT r.team_name INTO v_hit FROM event_registrations r
     WHERE r.event_slug = p_event
       AND (lower(r.captain_email) = v_mail OR EXISTS (SELECT 1 FROM jsonb_array_elements(r.members) x WHERE lower(trim(x->>'email')) = v_mail))
     LIMIT 1;
    IF v_hit IS NOT NULL THEN
      RAISE EXCEPTION '% (%) is already in the team "%". A player can be in one team only.', m->>'name', v_mail, v_hit USING ERRCODE = 'P0001';
    END IF;
  END LOOP;

  IF EXISTS (SELECT 1 FROM event_registrations r
              WHERE r.created_at > now() - interval '5 minutes'
                AND ((v_ip <> '' AND r.ip = v_ip) OR (v_device <> '' AND r.device = v_device))) THEN
    RAISE EXCEPTION 'A team was just registered from this network or browser. Please wait 5 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  IF EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.team_name) = lower(v_team)) THEN
    RAISE EXCEPTION 'That team name is taken' USING ERRCODE = 'P0001';
  END IF;
  IF v_ref IS NOT NULL AND NOT EXISTS (SELECT 1 FROM referral_codes c WHERE c.code = v_ref AND c.event_slug = p_event) THEN
    v_ref := NULL;
  END IF;

  v_code := referral_new_code(v_team);
  INSERT INTO event_registrations (event_slug, team_name, country, organization, captain_name, captain_email, captain_phone, members, referral_code, referred_by, ip, device)
  VALUES (p_event, v_team, left(trim(coalesce(p_country, '')), 60), left(trim(coalesce(p_org, '')), 120), v_name, v_email,
          left(trim(coalesce(p_phone, '')), 30), v_members, v_code, v_ref, v_ip, v_device)
  RETURNING id INTO v_id;
  INSERT INTO referral_codes (code, event_slug, owner_name, organization, kind, registration_id)
  VALUES (v_code, p_event, v_team, left(trim(coalesce(p_org, '')), 120), 'player', v_id);
  RETURN QUERY SELECT v_team, v_code;
END $function$;
