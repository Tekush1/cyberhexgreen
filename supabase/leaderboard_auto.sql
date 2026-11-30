-- Referral leaderboard, worked out live from registrations (cyberhx.com/<event>/leaderboard).
--   people: everyone whose referral code brought at least one team. Team codes count for the team captain
--           (Students); ambassador codes count as Students, partner codes as Faculty.
--           all_time = teams referred; this_week = teams referred since Monday 00:00 IST.
--   unis:   colleges / organisations of registered teams: hackers = players, teams = teams.
-- Public on purpose: only names, institutions, countries and counts. No emails or phone numbers.
-- Rows added by hand in Admin -> Leaderboard are still shown (they win when the name matches).
CREATE OR REPLACE FUNCTION public.leaderboard_auto(p_event text)
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  WITH regs AS (
    SELECT r.*, 1 + jsonb_array_length(coalesce(r.members, '[]'::jsonb)) AS players
    FROM event_registrations r WHERE r.event_slug = p_event
  ),
  week AS (SELECT (date_trunc('week', now() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata') AS since),
  refs AS (
    SELECT c.code,
           CASE WHEN c.kind = 'partner' THEN 'faculty' ELSE 'student' END AS kind,
           coalesce(owner.captain_name, c.owner_name) AS name,
           coalesce(nullif(owner.organization, ''), c.organization, '') AS institution,
           coalesce(owner.country, '') AS country,
           count(x.id) AS all_time,
           count(x.id) FILTER (WHERE x.created_at >= (SELECT since FROM week)) AS this_week
    FROM referral_codes c
    LEFT JOIN regs owner ON owner.id = c.registration_id
    JOIN regs x ON x.referred_by = c.code
    WHERE c.event_slug = p_event
    GROUP BY c.code, c.kind, owner.captain_name, c.owner_name, owner.organization, c.organization, owner.country
  ),
  orgs AS (
    SELECT lower(regexp_replace(trim(organization), '\s+', ' ', 'g')) AS k,
           (array_agg(regexp_replace(trim(organization), '\s+', ' ', 'g') ORDER BY created_at))[1] AS name,
           mode() WITHIN GROUP (ORDER BY country) AS country,
           sum(players)::int AS hackers, count(*)::int AS teams
    FROM regs WHERE length(trim(organization)) >= 2
    GROUP BY 1
  )
  SELECT jsonb_build_object(
    'people', coalesce((SELECT jsonb_agg(jsonb_build_object('id', code, 'kind', kind, 'name', name, 'institution', institution, 'country', country, 'all_time', all_time, 'this_week', this_week)) FROM refs), '[]'::jsonb),
    'unis', coalesce((SELECT jsonb_agg(jsonb_build_object('id', k, 'name', name, 'country', country, 'hackers', hackers, 'teams', teams) ORDER BY hackers DESC, teams DESC) FROM orgs), '[]'::jsonb)
  );
$$;
REVOKE ALL ON FUNCTION public.leaderboard_auto(text) FROM public;
GRANT EXECUTE ON FUNCTION public.leaderboard_auto(text) TO anon, authenticated;
