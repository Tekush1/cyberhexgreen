-- Event registrations with referral codes (cyberhx.com/<event>?registrationform&ref=CODE).
-- Visitors never touch the tables: they go through the SECURITY DEFINER functions below.
-- Staff read everything through RLS with public.can('registrations') (owner, event manager).

CREATE TABLE IF NOT EXISTS public.event_registrations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_slug    text NOT NULL,
  team_name     text NOT NULL,
  country       text NOT NULL DEFAULT '',
  organization  text NOT NULL DEFAULT '',
  captain_name  text NOT NULL,
  captain_email text NOT NULL,
  captain_phone text NOT NULL DEFAULT '',
  members       jsonb NOT NULL DEFAULT '[]'::jsonb,
  referral_code text NOT NULL UNIQUE,
  referred_by   text,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS event_registrations_team_uq  ON public.event_registrations (event_slug, lower(team_name));
CREATE UNIQUE INDEX IF NOT EXISTS event_registrations_email_uq ON public.event_registrations (event_slug, lower(captain_email));
CREATE INDEX IF NOT EXISTS event_registrations_ref_idx    ON public.event_registrations (referred_by) WHERE referred_by IS NOT NULL;
CREATE INDEX IF NOT EXISTS event_registrations_event_idx  ON public.event_registrations (event_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS public.referral_codes (
  code            text PRIMARY KEY,
  event_slug      text NOT NULL,
  owner_name      text NOT NULL,
  organization    text NOT NULL DEFAULT '',
  kind            text NOT NULL DEFAULT 'player' CHECK (kind IN ('player', 'ambassador', 'partner')),
  registration_id uuid REFERENCES public.event_registrations (id) ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS referral_codes_event_idx ON public.referral_codes (event_slug);
CREATE INDEX IF NOT EXISTS referral_codes_reg_idx   ON public.referral_codes (registration_id);

CREATE TABLE IF NOT EXISTS public.referral_opens (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code      text NOT NULL REFERENCES public.referral_codes (code) ON DELETE CASCADE ON UPDATE CASCADE,
  opened_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS referral_opens_code_idx ON public.referral_opens (code);

ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_codes      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_opens      ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS event_registrations_staff ON public.event_registrations;
CREATE POLICY event_registrations_staff ON public.event_registrations FOR ALL TO authenticated
  USING ((SELECT public.can('registrations'))) WITH CHECK ((SELECT public.can('registrations')));
DROP POLICY IF EXISTS referral_codes_staff ON public.referral_codes;
CREATE POLICY referral_codes_staff ON public.referral_codes FOR ALL TO authenticated
  USING ((SELECT public.can('registrations'))) WITH CHECK ((SELECT public.can('registrations')));
DROP POLICY IF EXISTS referral_opens_staff ON public.referral_opens;
CREATE POLICY referral_opens_staff ON public.referral_opens FOR SELECT TO authenticated
  USING ((SELECT public.can('registrations')));

REVOKE ALL ON public.event_registrations, public.referral_codes, public.referral_opens FROM anon;

-- Owner sees everything; the event manager also gets registrations.
CREATE OR REPLACE FUNCTION public.can(p_area text)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT CASE staff_role()
    WHEN 'owner'    THEN true
    WHEN 'hr'       THEN p_area IN ('applications','meetings','availability','emails')
    WHEN 'campaign' THEN p_area IN ('campaigns','subscribers','blog')
    WHEN 'event'    THEN p_area IN ('ctf','inbox','meetings','campaigns','payments','registrations')
    WHEN 'outreach' THEN p_area IN ('outreach')
    ELSE false END;
$$;

-- Events that take registrations through this form.
CREATE OR REPLACE FUNCTION public.registration_open(p_event text)
 RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $$ SELECT p_event IN ('beyond-the-earth') $$;

-- A new code: 2–6 letters from the name, a dash, 3 random characters (no 0/O/1/I).
CREATE OR REPLACE FUNCTION public.referral_new_code(p_name text)
 RETURNS text LANGUAGE plpgsql VOLATILE SET search_path TO 'public'
AS $$
DECLARE
  base text := upper(left(regexp_replace(coalesce(p_name, ''), '[^A-Za-z0-9]', '', 'g'), 6));
  abc  text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c    text;
BEGIN
  IF length(base) < 2 THEN base := 'TEAM'; END IF;
  LOOP
    c := base || '-' || substr(abc, 1 + floor(random() * 32)::int, 1)
                     || substr(abc, 1 + floor(random() * 32)::int, 1)
                     || substr(abc, 1 + floor(random() * 32)::int, 1);
    EXIT WHEN NOT EXISTS (SELECT 1 FROM referral_codes WHERE code = c);
  END LOOP;
  RETURN c;
END $$;

-- Public: who invited you (the team or person behind a code), or nothing.
CREATE OR REPLACE FUNCTION public.referral_lookup(p_event text, p_code text)
 RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT owner_name FROM referral_codes WHERE code = upper(trim(p_code)) AND event_slug = p_event;
$$;

-- Public: count one open of a referral link.
CREATE OR REPLACE FUNCTION public.referral_open(p_event text, p_code text)
 RETURNS void LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
  INSERT INTO referral_opens (code)
  SELECT code FROM referral_codes WHERE code = upper(trim(p_code)) AND event_slug = p_event;
$$;

-- Public: a code's own totals, shown to the team after registering.
CREATE OR REPLACE FUNCTION public.referral_stats(p_code text)
 RETURNS TABLE (opens bigint, teams bigint) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT (SELECT count(*) FROM referral_opens o WHERE o.code = upper(trim(p_code))),
         (SELECT count(*) FROM event_registrations r WHERE r.referred_by = upper(trim(p_code)));
$$;

-- Public: register a team. Returns the team's own referral code.
CREATE OR REPLACE FUNCTION public.register_team(
  p_event text, p_team text, p_country text, p_org text,
  p_name text, p_email text, p_phone text, p_members jsonb, p_ref text)
 RETURNS TABLE (team_name text, referral_code text)
 LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE
  v_team text := trim(coalesce(p_team, ''));
  v_name text := trim(coalesce(p_name, ''));
  v_email text := lower(trim(coalesce(p_email, '')));
  v_ref text := nullif(upper(trim(coalesce(p_ref, ''))), '');
  v_members jsonb := '[]'::jsonb;
  m jsonb;
  v_code text;
  v_id uuid;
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
  IF EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.team_name) = lower(v_team)) THEN
    RAISE EXCEPTION 'That team name is taken' USING ERRCODE = 'P0001';
  END IF;
  IF EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.captain_email) = v_email) THEN
    RAISE EXCEPTION 'This email has already registered a team' USING ERRCODE = 'P0001';
  END IF;
  IF v_ref IS NOT NULL AND NOT EXISTS (SELECT 1 FROM referral_codes c WHERE c.code = v_ref AND c.event_slug = p_event) THEN
    v_ref := NULL; -- unknown codes are ignored, never an error
  END IF;

  v_code := referral_new_code(v_team);
  INSERT INTO event_registrations (event_slug, team_name, country, organization, captain_name, captain_email, captain_phone, members, referral_code, referred_by)
  VALUES (p_event, v_team, left(trim(coalesce(p_country, '')), 60), left(trim(coalesce(p_org, '')), 120), v_name, v_email,
          left(trim(coalesce(p_phone, '')), 30), v_members, v_code, v_ref)
  RETURNING id INTO v_id;
  INSERT INTO referral_codes (code, event_slug, owner_name, organization, kind, registration_id)
  VALUES (v_code, p_event, v_team, left(trim(coalesce(p_org, '')), 120), 'player', v_id);
  RETURN QUERY SELECT v_team, v_code;
END $$;

-- Staff: one row per code with its opens, teams and players.
CREATE OR REPLACE FUNCTION public.referral_summary(p_event text)
 RETURNS TABLE (code text, owner_name text, organization text, kind text, created_at timestamptz, opens bigint, teams bigint, players bigint)
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF NOT can('registrations') THEN RAISE EXCEPTION 'not authorized'; END IF;
  RETURN QUERY
  SELECT c.code, c.owner_name, c.organization, c.kind, c.created_at,
         (SELECT count(*) FROM referral_opens o WHERE o.code = c.code),
         (SELECT count(*) FROM event_registrations r WHERE r.referred_by = c.code),
         (SELECT coalesce(sum(1 + jsonb_array_length(r.members)), 0)::bigint FROM event_registrations r WHERE r.referred_by = c.code)
  FROM referral_codes c WHERE c.event_slug = p_event;
END $$;

-- Staff: create an ambassador or partner code.
CREATE OR REPLACE FUNCTION public.referral_create(p_event text, p_owner text, p_org text, p_kind text)
 RETURNS text LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_code text;
BEGIN
  IF NOT can('registrations') THEN RAISE EXCEPTION 'not authorized'; END IF;
  IF length(trim(coalesce(p_owner, ''))) < 2 THEN RAISE EXCEPTION 'Name is required' USING ERRCODE = 'P0001'; END IF;
  IF p_kind NOT IN ('ambassador', 'partner', 'player') THEN RAISE EXCEPTION 'Unknown type' USING ERRCODE = 'P0001'; END IF;
  v_code := referral_new_code(p_owner);
  INSERT INTO referral_codes (code, event_slug, owner_name, organization, kind)
  VALUES (v_code, p_event, left(trim(p_owner), 80), left(trim(coalesce(p_org, '')), 120), p_kind);
  RETURN v_code;
END $$;

REVOKE ALL ON FUNCTION public.register_team(text, text, text, text, text, text, text, jsonb, text) FROM public;
REVOKE ALL ON FUNCTION public.referral_lookup(text, text) FROM public;
REVOKE ALL ON FUNCTION public.referral_open(text, text) FROM public;
REVOKE ALL ON FUNCTION public.referral_stats(text) FROM public;
REVOKE ALL ON FUNCTION public.referral_summary(text) FROM public;
REVOKE ALL ON FUNCTION public.referral_create(text, text, text, text) FROM public;
REVOKE ALL ON FUNCTION public.referral_new_code(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_team(text, text, text, text, text, text, text, jsonb, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_lookup(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_open(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_stats(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_summary(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.referral_create(text, text, text, text) TO authenticated;

-- ───────── Confirmation emails + one registration per IP / browser every 5 minutes ─────────
ALTER TABLE public.event_registrations
  ADD COLUMN IF NOT EXISTS ip text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS device text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS mail_status text NOT NULL DEFAULT 'pending' CHECK (mail_status IN ('pending', 'sending', 'sent', 'failed')),
  ADD COLUMN IF NOT EXISTS mail_attempts int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS mail_not_before timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS mail_claimed_at timestamptz,
  ADD COLUMN IF NOT EXISTS mail_error text NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS event_registrations_mail_idx ON public.event_registrations (mail_not_before) WHERE mail_status IN ('pending', 'sending');
CREATE INDEX IF NOT EXISTS event_registrations_ip_idx ON public.event_registrations (ip, created_at DESC) WHERE ip <> '';
CREATE INDEX IF NOT EXISTS event_registrations_device_idx ON public.event_registrations (device, created_at DESC) WHERE device <> '';

-- The caller's IP as the edge saw it.
CREATE OR REPLACE FUNCTION public.request_ip()
 RETURNS text LANGUAGE sql STABLE SET search_path TO 'public'
AS $$
  SELECT left(trim(coalesce(
    nullif(h->>'cf-connecting-ip', ''), nullif(h->>'x-real-ip', ''), nullif(split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1), ''), '')), 64)
  FROM (SELECT coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json AS h) s;
$$;

DROP FUNCTION IF EXISTS public.register_team(text, text, text, text, text, text, text, jsonb, text);
CREATE OR REPLACE FUNCTION public.register_team(
  p_event text, p_team text, p_country text, p_org text,
  p_name text, p_email text, p_phone text, p_members jsonb, p_ref text, p_device text DEFAULT '')
 RETURNS TABLE (team_name text, referral_code text)
 LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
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
BEGIN
  IF NOT registration_open(p_event) THEN RAISE EXCEPTION 'Registration is not open for this event' USING ERRCODE = 'P0001'; END IF;
  IF length(v_team) < 2 OR length(v_team) > 40 THEN RAISE EXCEPTION 'Team name must be 2 to 40 characters' USING ERRCODE = 'P0001'; END IF;
  IF length(v_name) < 2 OR length(v_name) > 80 THEN RAISE EXCEPTION 'Please enter your full name' USING ERRCODE = 'P0001'; END IF;
  IF length(trim(coalesce(p_org, ''))) < 2 THEN RAISE EXCEPTION 'Please enter your college or organisation' USING ERRCODE = 'P0001'; END IF;
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(v_email) > 120 THEN RAISE EXCEPTION 'Please enter a valid email' USING ERRCODE = 'P0001'; END IF;
  IF jsonb_typeof(coalesce(p_members, '[]'::jsonb)) <> 'array' OR jsonb_array_length(coalesce(p_members, '[]'::jsonb)) > 3 THEN
    RAISE EXCEPTION 'A team has at most 4 players' USING ERRCODE = 'P0001';
  END IF;
  -- One registration per IP and per browser every 5 minutes.
  IF EXISTS (SELECT 1 FROM event_registrations r
              WHERE r.created_at > now() - interval '5 minutes'
                AND ((v_ip <> '' AND r.ip = v_ip) OR (v_device <> '' AND r.device = v_device))) THEN
    RAISE EXCEPTION 'A team was just registered from this network or browser. Please wait 5 minutes and try again.' USING ERRCODE = 'P0001';
  END IF;
  FOR m IN SELECT * FROM jsonb_array_elements(coalesce(p_members, '[]'::jsonb)) LOOP
    IF length(trim(coalesce(m->>'name', ''))) > 0 THEN
      v_members := v_members || jsonb_build_array(jsonb_build_object(
        'name', left(trim(m->>'name'), 80), 'email', left(lower(trim(coalesce(m->>'email', ''))), 120)));
    END IF;
  END LOOP;
  IF EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.team_name) = lower(v_team)) THEN
    RAISE EXCEPTION 'That team name is taken' USING ERRCODE = 'P0001';
  END IF;
  IF EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_slug = p_event AND lower(r.captain_email) = v_email) THEN
    RAISE EXCEPTION 'This email has already registered a team' USING ERRCODE = 'P0001';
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
END $$;
REVOKE ALL ON FUNCTION public.register_team(text, text, text, text, text, text, text, jsonb, text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.register_team(text, text, text, text, text, text, text, jsonb, text, text) TO anon, authenticated;

-- Worker (api/voucher-queue.ts, every minute): claim confirmation emails, then report back.
CREATE OR REPLACE FUNCTION public.registration_mail_claim(p_secret text, p_limit int DEFAULT 3)
 RETURNS TABLE (id uuid, event_slug text, team_name text, organization text, captain_name text, captain_email text, members jsonb, referral_code text, attempts int)
 LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
BEGIN
  IF p_secret IS NULL OR p_secret IS DISTINCT FROM (SELECT value FROM app_secrets WHERE name = 'inbound') THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
  UPDATE event_registrations r SET mail_status = 'sending', mail_claimed_at = now(), mail_attempts = r.mail_attempts + 1
   WHERE r.id IN (SELECT x.id FROM event_registrations x
                   WHERE (x.mail_status = 'pending' AND x.mail_not_before <= now()) OR (x.mail_status = 'sending' AND x.mail_claimed_at < now() - interval '5 minutes')
                   ORDER BY x.mail_not_before LIMIT greatest(1, least(coalesce(p_limit, 3), 5)) FOR UPDATE SKIP LOCKED)
  RETURNING r.id, r.event_slug, r.team_name, r.organization, r.captain_name, r.captain_email, r.members, r.referral_code, r.mail_attempts;
END $$;

CREATE OR REPLACE FUNCTION public.registration_mail_done(p_secret text, p_results jsonb)
 RETURNS int LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE r jsonb; n int := 0;
BEGIN
  IF p_secret IS NULL OR p_secret IS DISTINCT FROM (SELECT value FROM app_secrets WHERE name = 'inbound') THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  FOR r IN SELECT * FROM jsonb_array_elements(coalesce(p_results, '[]')) LOOP
    IF (r->>'ok')::boolean THEN
      UPDATE event_registrations SET mail_status = 'sent', mail_error = '' WHERE id = (r->>'id')::uuid AND mail_status = 'sending';
    ELSIF coalesce((r->>'retry_minutes')::int, 0) > 0 THEN
      UPDATE event_registrations SET
        mail_status = CASE WHEN mail_attempts >= 8 THEN 'failed' ELSE 'pending' END,
        mail_not_before = now() + make_interval(mins => least((r->>'retry_minutes')::int, 1500)),
        mail_error = left(coalesce(r->>'error', ''), 500)
       WHERE id = (r->>'id')::uuid AND mail_status = 'sending';
    ELSE
      UPDATE event_registrations SET mail_status = 'failed', mail_error = left(coalesce(r->>'error', 'failed'), 500) WHERE id = (r->>'id')::uuid AND mail_status = 'sending';
    END IF;
    n := n + 1;
  END LOOP;
  RETURN n;
END $$;
REVOKE ALL ON FUNCTION public.registration_mail_claim(text, int) FROM public;
REVOKE ALL ON FUNCTION public.registration_mail_done(text, jsonb) FROM public;
GRANT EXECUTE ON FUNCTION public.registration_mail_claim(text, int) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.registration_mail_done(text, jsonb) TO anon, authenticated;

-- Wake the worker for confirmation emails too.
CREATE OR REPLACE FUNCTION public.voucher_queue_tick()
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'extensions', 'pg_temp'
AS $function$
BEGIN
  IF EXISTS (SELECT 1 FROM voucher_queue WHERE (status = 'pending' AND not_before <= now()) OR (status = 'sending' AND claimed_at < now() - interval '5 minutes'))
     OR EXISTS (SELECT 1 FROM outreach_queue WHERE (status = 'pending' AND not_before <= now()) OR (status = 'sending' AND claimed_at < now() - interval '5 minutes'))
     OR EXISTS (SELECT 1 FROM event_registrations WHERE (mail_status = 'pending' AND mail_not_before <= now()) OR (mail_status = 'sending' AND mail_claimed_at < now() - interval '5 minutes')) THEN
    PERFORM net.http_post(
      url := 'https://cyberhx.com/api/voucher-queue',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-queue-secret', (SELECT value FROM app_secrets WHERE name = 'inbound')),
      body := '{}'::jsonb, timeout_milliseconds := 55000);
  END IF;
END $function$;
REVOKE ALL ON FUNCTION public.request_ip() FROM public, anon, authenticated;
