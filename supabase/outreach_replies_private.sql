-- Outreach inbox is per person (owner's decision, 2026-12-12).
-- An outreach person sees and marks only the replies to their own mail: replies matched to them (owner_id),
-- replies about a lead they own, or mail addressed to their own sending address.
-- Owners still see every reply, including mail from new senders that matches no lead or person.
-- Safe to run again.

DROP POLICY IF EXISTS outreach_replies_read ON public.outreach_replies;
CREATE POLICY outreach_replies_read ON public.outreach_replies FOR SELECT TO authenticated USING (
  (SELECT can('outreach')) AND (
    (SELECT staff_role()) = 'owner'
    OR owner_id = (SELECT auth.uid())
    OR EXISTS (SELECT 1 FROM public.outreach_leads l WHERE l.id = lead_id AND l.owner_id = (SELECT auth.uid()))
    OR to_email = (SELECT p.send_as FROM public.outreach_people p WHERE p.user_id = (SELECT auth.uid()))
  )
);

DROP POLICY IF EXISTS outreach_replies_mark ON public.outreach_replies;
CREATE POLICY outreach_replies_mark ON public.outreach_replies FOR UPDATE TO authenticated USING (
  (SELECT can('outreach')) AND (
    (SELECT staff_role()) = 'owner'
    OR owner_id = (SELECT auth.uid())
    OR EXISTS (SELECT 1 FROM public.outreach_leads l WHERE l.id = lead_id AND l.owner_id = (SELECT auth.uid()))
    OR to_email = (SELECT p.send_as FROM public.outreach_people p WHERE p.user_id = (SELECT auth.uid()))
  )
) WITH CHECK ((SELECT can('outreach')));
