-- Dashboard "Your team": the captain removes a teammate, confirmed with a 6-digit code emailed to the captain.
-- Limits per team: 2 removals ("changes") and 2 verification emails, ever. Codes last 15 minutes, 5 wrong tries.
-- Only a SHA-256 hash of the code is kept; the plain code is held just until the email is sent (team_code_done clears it).
ALTER TABLE public.event_registrations
  ADD COLUMN IF NOT EXISTS team_changes int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS codes_sent int NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS public.team_codes (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id uuid NOT NULL REFERENCES public.event_registrations (id) ON DELETE CASCADE,
  member_name     text NOT NULL,
  code_hash       text NOT NULL,
  code_plain      text,
  expires_at      timestamptz NOT NULL DEFAULT now() + interval '15 minutes',
  used_at         timestamptz,
  tries           int NOT NULL DEFAULT 0,
  mail_status     text NOT NULL DEFAULT 'pending' CHECK (mail_status IN ('pending', 'sending', 'sent', 'failed')),
  mail_claimed_at timestamptz,
  mail_attempts   int NOT NULL DEFAULT 0,
  mail_error      text NOT NULL DEFAULT '',
  created_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS team_codes_reg_idx ON public.team_codes (registration_id, created_at DESC);
CREATE INDEX IF NOT EXISTS team_codes_mail_idx ON public.team_codes (created_at) WHERE mail_status IN ('pending', 'sending');
ALTER TABLE public.team_codes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.team_codes FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.mask_email(p text) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE WHEN position('@' in p) > 1 THEN left(p, 1) || repeat('•', greatest(position('@' in p) - 2, 2)) || substr(p, position('@' in p)) ELSE p END;
$$;

-- Step 1: send the code.
CREATE OR REPLACE FUNCTION public.team_remove_request(p_event text, p_code text, p_captain_email text, p_member text)
 RETURNS text LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        r event_registrations%ROWTYPE;
        v_otp text;
        v_id uuid := gen_random_uuid();
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  SELECT * INTO r FROM event_registrations WHERE event_slug = p_event AND referral_code = upper(trim(coalesce(p_code, ''))) FOR UPDATE;
  IF NOT FOUND OR lower(r.captain_email) <> lower(trim(coalesce(p_captain_email, ''))) THEN
    RAISE EXCEPTION 'Only the team captain can remove players. Enter the email the captain registered with.' USING ERRCODE = 'P0001';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM jsonb_array_elements(r.members) m WHERE lower(trim(m->>'name')) = lower(trim(coalesce(p_member, '')))) THEN
    RAISE EXCEPTION 'That player is not in your team.' USING ERRCODE = 'P0001';
  END IF;
  IF r.team_changes >= 2 THEN
    RAISE EXCEPTION 'Your team has already removed players 2 times. That is the limit.' USING ERRCODE = 'P0001';
  END IF;
  IF EXISTS (SELECT 1 FROM team_codes c WHERE c.registration_id = r.id AND c.used_at IS NULL AND c.expires_at > now()
              AND lower(c.member_name) = lower(trim(p_member))) THEN
    RETURN mask_email(r.captain_email);  -- a code for this player is already on its way: don't spend another email
  END IF;
  IF r.codes_sent >= 2 THEN
    RAISE EXCEPTION 'Your team has used both verification emails. Write to mail@cyberhx.com for help.' USING ERRCODE = 'P0001';
  END IF;
  v_otp := lpad(((('x' || encode(gen_random_bytes(4), 'hex'))::bit(32)::bigint) % 1000000)::text, 6, '0');
  INSERT INTO team_codes (id, registration_id, member_name, code_hash, code_plain)
  VALUES (v_id, r.id, trim(p_member), encode(digest(v_otp || ':' || v_id::text, 'sha256'), 'hex'), v_otp);
  UPDATE event_registrations SET codes_sent = codes_sent + 1 WHERE id = r.id;
  RETURN mask_email(r.captain_email);
END $$;

-- Step 2: check the code and remove the player.
CREATE OR REPLACE FUNCTION public.team_remove_confirm(p_event text, p_code text, p_captain_email text, p_member text, p_otp text)
 RETURNS text[] LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE v_ip text := coalesce(request_ip()::text, '');
        r event_registrations%ROWTYPE;
        c team_codes%ROWTYPE;
        v_left jsonb := '[]'::jsonb;
        m jsonb;
        v_done boolean := false;
BEGIN
  IF (SELECT count(*) FROM pass_lookups WHERE ip = v_ip AND at > now() - interval '10 minutes') >= 8 THEN
    RAISE EXCEPTION 'Too many tries. Please wait 10 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  INSERT INTO pass_lookups (ip) VALUES (v_ip);
  SELECT * INTO r FROM event_registrations WHERE event_slug = p_event AND referral_code = upper(trim(coalesce(p_code, ''))) FOR UPDATE;
  IF NOT FOUND OR lower(r.captain_email) <> lower(trim(coalesce(p_captain_email, ''))) THEN
    RAISE EXCEPTION 'Only the team captain can remove players.' USING ERRCODE = 'P0001';
  END IF;
  SELECT * INTO c FROM team_codes x WHERE x.registration_id = r.id AND x.used_at IS NULL AND x.expires_at > now()
     AND lower(x.member_name) = lower(trim(coalesce(p_member, ''))) ORDER BY x.created_at DESC LIMIT 1 FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'This code has expired. Ask for a new one.' USING ERRCODE = 'P0001'; END IF;
  IF c.tries >= 5 THEN RAISE EXCEPTION 'Too many wrong codes. Write to mail@cyberhx.com for help.' USING ERRCODE = 'P0001'; END IF;
  IF encode(digest(regexp_replace(coalesce(p_otp, ''), '\D', '', 'g') || ':' || c.id::text, 'sha256'), 'hex') <> c.code_hash THEN
    UPDATE team_codes SET tries = tries + 1 WHERE id = c.id;
    RETURN NULL;  -- wrong code (NULL so the try is counted; an exception would roll it back)
  END IF;
  FOR m IN SELECT * FROM jsonb_array_elements(r.members) LOOP
    IF NOT v_done AND lower(trim(m->>'name')) = lower(c.member_name) THEN v_done := true; CONTINUE; END IF;
    v_left := v_left || jsonb_build_array(m);
  END LOOP;
  UPDATE event_registrations SET members = v_left, team_changes = team_changes + 1 WHERE id = r.id;
  UPDATE team_codes SET used_at = now(), code_plain = NULL WHERE id = c.id;
  RETURN ARRAY[r.captain_name] || ARRAY(SELECT x->>'name' FROM jsonb_array_elements(v_left) x);
END $$;

-- Mail worker (api/voucher-queue.ts), same secret as the other queues.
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
    RETURNING t.id, t.registration_id, t.member_name, t.code_plain, t.mail_attempts)
  SELECT p.id, r.event_slug, r.team_name, r.captain_name, r.captain_email, p.member_name, p.code_plain, p.mail_attempts
    FROM picked p JOIN event_registrations r ON r.id = p.registration_id;
END $$;

CREATE OR REPLACE FUNCTION public.team_code_done(p_secret text, p_results jsonb)
 RETURNS int LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE x jsonb; n int := 0;
BEGIN
  IF p_secret IS NULL OR p_secret IS DISTINCT FROM (SELECT value FROM app_secrets WHERE name = 'inbound') THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  FOR x IN SELECT * FROM jsonb_array_elements(coalesce(p_results, '[]')) LOOP
    IF (x->>'ok')::boolean THEN
      UPDATE team_codes SET mail_status = 'sent', mail_error = '', code_plain = NULL WHERE id = (x->>'id')::uuid AND mail_status = 'sending';
    ELSE
      UPDATE team_codes SET mail_status = CASE WHEN mail_attempts >= 4 THEN 'failed' ELSE 'pending' END,
             mail_error = left(coalesce(x->>'error', 'failed'), 500),
             code_plain = CASE WHEN mail_attempts >= 4 THEN NULL ELSE code_plain END
       WHERE id = (x->>'id')::uuid AND mail_status = 'sending';
    END IF;
    n := n + 1;
  END LOOP;
  RETURN n;
END $$;

REVOKE ALL ON FUNCTION public.team_remove_request(text, text, text, text) FROM public;
REVOKE ALL ON FUNCTION public.team_remove_confirm(text, text, text, text, text) FROM public;
REVOKE ALL ON FUNCTION public.team_code_claim(text, int) FROM public;
REVOKE ALL ON FUNCTION public.team_code_done(text, jsonb) FROM public;
REVOKE ALL ON FUNCTION public.mask_email(text) FROM public;
GRANT EXECUTE ON FUNCTION public.team_remove_request(text, text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.team_remove_confirm(text, text, text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.team_code_claim(text, int) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.team_code_done(text, jsonb) TO anon, authenticated;

-- Wake the mail worker for team codes too.
CREATE OR REPLACE FUNCTION public.voucher_queue_tick()
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'extensions', 'pg_temp'
AS $function$
BEGIN
  IF EXISTS (SELECT 1 FROM voucher_queue WHERE (status = 'pending' AND not_before <= now()) OR (status = 'sending' AND claimed_at < now() - interval '5 minutes'))
     OR EXISTS (SELECT 1 FROM outreach_queue WHERE (status = 'pending' AND not_before <= now()) OR (status = 'sending' AND claimed_at < now() - interval '5 minutes'))
     OR EXISTS (SELECT 1 FROM event_registrations WHERE (mail_status = 'pending' AND mail_not_before <= now()) OR (mail_status = 'sending' AND mail_claimed_at < now() - interval '5 minutes'))
     OR EXISTS (SELECT 1 FROM team_codes WHERE code_plain IS NOT NULL AND expires_at > now() AND (mail_status = 'pending' OR (mail_status = 'sending' AND mail_claimed_at < now() - interval '3 minutes'))) THEN
    PERFORM net.http_post(
      url := 'https://cyberhx.com/api/voucher-queue',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-queue-secret', (SELECT value FROM app_secrets WHERE name = 'inbound')),
      body := '{}'::jsonb, timeout_milliseconds := 55000);
  END IF;
END $function$;
