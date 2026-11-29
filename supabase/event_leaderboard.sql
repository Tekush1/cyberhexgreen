-- Public referral leaderboard (cyberhx.com/<event>/leaderboard). Admin fills it in by hand (Admin -> Leaderboard).
-- Applied 2026-11-30.
CREATE TABLE IF NOT EXISTS public.leaderboard_people (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_slug  text NOT NULL,
  kind        text NOT NULL CHECK (kind IN ('student', 'faculty')),
  name        text NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  institution text NOT NULL DEFAULT '' CHECK (length(institution) <= 120),
  country     text NOT NULL DEFAULT '' CHECK (country ~ '^([A-Z]{2})?$'),
  all_time    int  NOT NULL DEFAULT 0 CHECK (all_time BETWEEN 0 AND 100000),
  this_week   int  NOT NULL DEFAULT 0 CHECK (this_week BETWEEN 0 AND 100000),
  visible     boolean NOT NULL DEFAULT true,
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS leaderboard_people_event_idx ON public.leaderboard_people (event_slug, kind);

CREATE TABLE IF NOT EXISTS public.leaderboard_unis (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_slug  text NOT NULL,
  name        text NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  country     text NOT NULL DEFAULT '' CHECK (country ~ '^([A-Z]{2})?$'),
  hackers     int  NOT NULL DEFAULT 0 CHECK (hackers BETWEEN 0 AND 1000000),
  teams       int  NOT NULL DEFAULT 0 CHECK (teams BETWEEN 0 AND 100000),
  visible     boolean NOT NULL DEFAULT true,
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS leaderboard_unis_event_idx ON public.leaderboard_unis (event_slug);

ALTER TABLE public.leaderboard_people ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard_unis   ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS leaderboard_people_public ON public.leaderboard_people;
CREATE POLICY leaderboard_people_public ON public.leaderboard_people FOR SELECT TO anon, authenticated USING (visible);
DROP POLICY IF EXISTS leaderboard_people_staff ON public.leaderboard_people;
CREATE POLICY leaderboard_people_staff ON public.leaderboard_people FOR ALL TO authenticated
  USING ((SELECT public.can('registrations'))) WITH CHECK ((SELECT public.can('registrations')));

DROP POLICY IF EXISTS leaderboard_unis_public ON public.leaderboard_unis;
CREATE POLICY leaderboard_unis_public ON public.leaderboard_unis FOR SELECT TO anon, authenticated USING (visible);
DROP POLICY IF EXISTS leaderboard_unis_staff ON public.leaderboard_unis;
CREATE POLICY leaderboard_unis_staff ON public.leaderboard_unis FOR ALL TO authenticated
  USING ((SELECT public.can('registrations'))) WITH CHECK ((SELECT public.can('registrations')));

REVOKE ALL ON public.leaderboard_people, public.leaderboard_unis FROM anon;
GRANT SELECT ON public.leaderboard_people, public.leaderboard_unis TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.leaderboard_people, public.leaderboard_unis TO authenticated;
