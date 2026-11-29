-- Admin sign-in: two wrong passwords from one IP within an hour lock that IP for the rest of the hour.
-- Used by api/staff.ts (action signin) (PAYMENTS_DB_SECRET). Applied 2026-11-30.
CREATE TABLE IF NOT EXISTS public.admin_login_fails (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ip text NOT NULL,
  at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_login_fails_ip_at ON public.admin_login_fails (ip, at DESC);
ALTER TABLE public.admin_login_fails ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.admin_login_fails FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_login_gate(p_secret text, p_ip text, p_action text)
 RETURNS integer LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_ip text := left(coalesce(nullif(trim(p_ip), ''), 'unknown'), 64); n int; first_at timestamptz;
BEGIN
  PERFORM pay_check(p_secret);
  IF p_action = 'fail' THEN
    INSERT INTO admin_login_fails (ip) VALUES (v_ip);
  ELSIF p_action IS DISTINCT FROM 'check' THEN
    RAISE EXCEPTION 'unknown action';
  END IF;
  DELETE FROM admin_login_fails WHERE at < now() - interval '2 hours';
  SELECT count(*), min(at) INTO n, first_at FROM admin_login_fails WHERE ip = v_ip AND at > now() - interval '1 hour';
  IF n >= 2 THEN
    RETURN greatest(1, ceil(extract(epoch FROM (first_at + interval '1 hour' - now())))::int);
  END IF;
  RETURN 0;
END $$;
REVOKE ALL ON FUNCTION public.admin_login_gate(text, text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.admin_login_gate(text, text, text) TO anon, authenticated;
