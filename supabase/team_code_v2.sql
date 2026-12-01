-- Team codes v2: one 6-digit code per team, valid for 1 hour, for any team change
-- (remove a player, delete the team). Asking again while a code is still valid sends no new email:
-- the page says "check the email we already sent". Still at most 2 code emails per team, 5 wrong tries per code,
-- 2 player removals per team. Only a hash of the code is kept once the email is sent.

-- Step 1: get a code. Returns { masked, expires_at, reused }.
CREATE OR REPLACE FUNCTION public.team_code_request(p_event text, p_code text, p_captain_email text)
 RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        r event_registrations%ROWTYPE;
        c team_codes%ROWTYPE;
        v_otp text;
        v_id uuid := gen_random_uuid();
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  SELECT * INTO r FROM event_registrations WHERE event_slug = p_event AND referral_code = upper(trim(coalesce(p_code, ''))) FOR UPDATE;
  IF NOT FOUND OR lower(r.captain_email) <> lower(trim(coalesce(p_captain_email, ''))) THEN
    RAISE EXCEPTION 'Only the team captain can change the team. Enter the email the captain registered with.' USING ERRCODE = 'P0001';
  END IF;
  SELECT * INTO c FROM team_codes x WHERE x.registration_id = r.id AND x.used_at IS NULL AND x.expires_at > now() AND x.tries < 5
   ORDER BY x.created_at DESC LIMIT 1;
  IF FOUND THEN
    RETURN jsonb_build_object('masked', mask_email(r.captain_email), 'expires_at', c.expires_at, 'reused', true);
  END IF;
  IF r.codes_sent >= 2 THEN
    RAISE EXCEPTION 'Your team has used both code emails. Write to mail@cyberhx.com for help.' USING ERRCODE = 'P0001';
  END IF;
  v_otp := lpad(((('x' || encode(gen_random_bytes(4), 'hex'))::bit(32)::bigint) % 1000000)::text, 6, '0');
  INSERT INTO team_codes (id, registration_id, member_name, code_hash, code_plain, expires_at)
  VALUES (v_id, r.id, '', encode(digest(v_otp || ':' || v_id::text, 'sha256'), 'hex'), v_otp, now() + interval '1 hour')
  RETURNING * INTO c;
  UPDATE event_registrations SET codes_sent = codes_sent + 1 WHERE id = r.id;
  RETURN jsonb_build_object('masked', mask_email(r.captain_email), 'expires_at', c.expires_at, 'reused', false);
END $$;

-- Shared check: the team (locked) if captain email and code are right; NULL on a wrong code (try counted).
CREATE OR REPLACE FUNCTION public.team_code_check(p_event text, p_code text, p_captain_email text, p_otp text)
 RETURNS uuid LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        r event_registrations%ROWTYPE;
        c team_codes%ROWTYPE;
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  SELECT * INTO r FROM event_registrations WHERE event_slug = p_event AND referral_code = upper(trim(coalesce(p_code, ''))) FOR UPDATE;
  IF NOT FOUND OR lower(r.captain_email) <> lower(trim(coalesce(p_captain_email, ''))) THEN
    RAISE EXCEPTION 'Only the team captain can change the team.' USING ERRCODE = 'P0001';
  END IF;
  SELECT * INTO c FROM team_codes x WHERE x.registration_id = r.id AND x.used_at IS NULL AND x.expires_at > now()
   ORDER BY x.created_at DESC LIMIT 1 FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'This code has expired. Ask for a new one.' USING ERRCODE = 'P0001'; END IF;
  IF c.tries >= 5 THEN RAISE EXCEPTION 'Too many wrong codes. Write to mail@cyberhx.com for help.' USING ERRCODE = 'P0001'; END IF;
  IF encode(digest(regexp_replace(coalesce(p_otp, ''), '\D', '', 'g') || ':' || c.id::text, 'sha256'), 'hex') <> c.code_hash THEN
    UPDATE team_codes SET tries = tries + 1 WHERE id = c.id;
    RETURN NULL;
  END IF;
  RETURN r.id;
END $$;

-- Remove a player with the team code (the code stays valid until it expires).
CREATE OR REPLACE FUNCTION public.team_remove_confirm(p_event text, p_code text, p_captain_email text, p_member text, p_otp text)
 RETURNS text[] LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_id uuid; r event_registrations%ROWTYPE; v_left jsonb := '[]'::jsonb; m jsonb; v_done boolean := false;
BEGIN
  v_id := team_code_check(p_event, p_code, p_captain_email, p_otp);
  IF v_id IS NULL THEN RETURN NULL; END IF;
  SELECT * INTO r FROM event_registrations WHERE id = v_id;
  IF r.team_changes >= 2 THEN RAISE EXCEPTION 'Your team has already removed players 2 times. That is the limit.' USING ERRCODE = 'P0001'; END IF;
  FOR m IN SELECT * FROM jsonb_array_elements(r.members) LOOP
    IF NOT v_done AND lower(trim(m->>'name')) = lower(trim(coalesce(p_member, ''))) THEN v_done := true; CONTINUE; END IF;
    v_left := v_left || jsonb_build_array(m);
  END LOOP;
  IF NOT v_done THEN RAISE EXCEPTION 'That player is not in your team.' USING ERRCODE = 'P0001'; END IF;
  UPDATE event_registrations SET members = v_left, team_changes = team_changes + 1 WHERE id = v_id;
  RETURN ARRAY[r.captain_name] || ARRAY(SELECT x->>'name' FROM jsonb_array_elements(v_left) x);
END $$;

-- Delete the whole team with the team code. Its players' emails are free to register again; its flight
-- number is not reused; teams that joined through its referral link stay registered.
CREATE OR REPLACE FUNCTION public.team_delete_confirm(p_event text, p_code text, p_captain_email text, p_otp text)
 RETURNS boolean LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_id uuid;
BEGIN
  v_id := team_code_check(p_event, p_code, p_captain_email, p_otp);
  IF v_id IS NULL THEN RETURN NULL; END IF;
  DELETE FROM referral_codes WHERE registration_id = v_id;
  DELETE FROM event_registrations WHERE id = v_id;  -- team_codes go with it (ON DELETE CASCADE)
  RETURN true;
END $$;

-- Old step-1 call kept working for pages still open from before (same rules as team_code_request).
CREATE OR REPLACE FUNCTION public.team_remove_request(p_event text, p_code text, p_captain_email text, p_member text)
 RETURNS text LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$ BEGIN RETURN team_code_request(p_event, p_code, p_captain_email)->>'masked'; END $$;

-- The mail worker: code emails now last an hour.
CREATE OR REPLACE FUNCTION public.team_code_claim(p_secret text, p_limit int DEFAULT 3)
 RETURNS TABLE (id uuid, event_slug text, team_name text, captain_name text, captain_email text, member_name text, code text, attempts int)
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
BEGIN
  IF p_secret IS NULL OR p_secret IS DISTINCT FROM (SELECT value FROM app_secrets WHERE name = 'inbound') THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
  WITH picked AS (
    UPDATE team_codes t SET mail_status = 'sending', mail_claimed_at = now(), mail_attempts = t.mail_attempts + 1
     WHERE t.id IN (SELECT x.id FROM team_codes x
                     WHERE x.code_plain IS NOT NULL AND x.expires_at > now()
                       AND (x.mail_status = 'pending' OR (x.mail_status = 'sending' AND x.mail_claimed_at < now() - interval '3 minutes'))
                     ORDER BY x.created_at LIMIT greatest(1, least(coalesce(p_limit, 3), 5)) FOR UPDATE SKIP LOCKED)
    RETURNING t.id, t.registration_id, t.member_name, t.code_plain, t.mail_attempts, t.expires_at)
  SELECT p.id, r.event_slug, r.team_name, r.captain_name, r.captain_email, to_char(p.expires_at AT TIME ZONE 'Asia/Kolkata', 'HH12:MI AM') || ' IST', p.code_plain, p.mail_attempts
    FROM picked p JOIN event_registrations r ON r.id = p.registration_id;
END $$;

REVOKE ALL ON FUNCTION public.team_code_request(text, text, text) FROM public;
REVOKE ALL ON FUNCTION public.team_code_check(text, text, text, text) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.team_delete_confirm(text, text, text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.team_code_request(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.team_delete_confirm(text, text, text, text) TO anon, authenticated;

-- Admin -> Registrations -> Teams: delete a team (owner and event roles).
CREATE OR REPLACE FUNCTION public.admin_team_delete(p_id uuid)
 RETURNS text LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_team text;
BEGIN
  IF NOT can('registrations') THEN RAISE EXCEPTION 'You do not have access to registrations.' USING ERRCODE = '42501'; END IF;
  SELECT team_name INTO v_team FROM event_registrations WHERE id = p_id;
  IF v_team IS NULL THEN RAISE EXCEPTION 'This team was already deleted.' USING ERRCODE = 'P0001'; END IF;
  DELETE FROM referral_codes WHERE registration_id = p_id;
  DELETE FROM event_registrations WHERE id = p_id;
  RETURN v_team;
END $$;
REVOKE ALL ON FUNCTION public.admin_team_delete(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_team_delete(uuid) TO authenticated;
