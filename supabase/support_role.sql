-- ============================================================
-- Team role 'support': the contact inbox and meetings only.
-- For shared mailboxes such as sales@ that answer enquiries and book calls, and nothing else.
-- Safe to run again.
-- ============================================================
ALTER TABLE public.admin_roles DROP CONSTRAINT IF EXISTS admin_roles_role_check;
ALTER TABLE public.admin_roles ADD CONSTRAINT admin_roles_role_check
  CHECK (role IN ('owner','hr','campaign','event','outreach','support','none'));

CREATE OR REPLACE FUNCTION public.can(p_area text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE staff_role()
    WHEN 'owner'    THEN true
    WHEN 'hr'       THEN p_area IN ('applications','meetings','availability','emails')
    WHEN 'campaign' THEN p_area IN ('campaigns','subscribers','blog')
    WHEN 'event'    THEN p_area IN ('ctf','inbox','meetings','campaigns','payments','registrations')
    WHEN 'outreach' THEN p_area IN ('outreach')
    WHEN 'support'  THEN p_area IN ('inbox','meetings')
    ELSE false END;
$$;

CREATE OR REPLACE FUNCTION public.staff_set(p_email text, p_role text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid; e text := lower(trim(coalesce(p_email, '')));
BEGIN
  IF staff_role() IS DISTINCT FROM 'owner' THEN RAISE EXCEPTION 'Only owners can manage the team' USING ERRCODE = '42501'; END IF;
  IF p_role NOT IN ('owner','hr','campaign','event','outreach','support') THEN RAISE EXCEPTION 'Unknown role'; END IF;
  SELECT id INTO uid FROM auth.users WHERE lower(email) = e LIMIT 1;
  IF uid IS NULL THEN
    RAISE EXCEPTION 'No login exists for %. Create it first in Supabase -> Authentication -> Add user (tick Auto Confirm), then add the role here.', e USING ERRCODE = 'P0002';
  END IF;
  IF EXISTS (SELECT 1 FROM admins WHERE user_id = uid) THEN RAISE EXCEPTION '% is a main owner already.', e; END IF;
  INSERT INTO admin_roles (user_id, email, role, added_by) VALUES (uid, e, p_role, auth.uid())
  ON CONFLICT (user_id) DO UPDATE SET role = excluded.role, email = excluded.email;
  RETURN jsonb_build_object('user_id', uid, 'email', e, 'role', p_role);
END $$;
