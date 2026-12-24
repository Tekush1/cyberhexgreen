// Team roles in the admin panel. Must match public.can() in supabase/team_roles.sql
// (the database is what actually enforces this; the tabs just hide what a role can't open).

export type Role = 'owner' | 'hr' | 'campaign' | 'event' | 'outreach' | 'support';
export type TabId =
  | 'inbox' | 'santa' | 'feedback' | 'submissions' | 'posts' | 'meetings' | 'applications' | 'ctf'
  | 'availability' | 'emails' | 'vouchers' | 'campaigns' | 'subscribers' | 'payments' | 'outreach' | 'contacts' | 'team' | 'registrations' | 'leaderboard';

export const ROLES: Record<Role, { label: string; short: string; about: string; tabs: TabId[] }> = {
  owner: {
    label: 'Owner',
    short: 'Owner',
    about: 'Everything, plus adding and removing team members.',
    tabs: ['inbox', 'santa', 'feedback', 'submissions', 'posts', 'meetings', 'applications', 'ctf', 'registrations', 'leaderboard', 'payments', 'availability', 'emails', 'vouchers', 'campaigns', 'subscribers', 'outreach', 'contacts', 'team'],
  },
  hr: {
    label: 'HR',
    short: 'HR',
    about: 'Job applications, interview meetings, availability and emails to candidates.',
    tabs: ['applications', 'meetings', 'availability', 'emails'],
  },
  campaign: {
    label: 'Campaign & newsletter manager',
    short: 'Campaigns',
    about: 'Campaigns, newsletters, the subscriber list and the blog.',
    tabs: ['campaigns', 'subscribers', 'submissions', 'posts'],
  },
  event: {
    label: 'Event manager',
    short: 'Events',
    about: 'CTF requests, event registrations and referrals, payments, the contact inbox, event feedback, leaderboard vouchers, meetings and event campaigns.',
    tabs: ['ctf', 'registrations', 'leaderboard', 'payments', 'inbox', 'santa', 'feedback', 'vouchers', 'meetings', 'campaigns'],
  },
  outreach: {
    label: 'Outreach',
    short: 'Outreach',
    about: 'Outreach only: CTF organiser leads, pitch emails and their history, Contacts and bulk emails, CTF-call booking links and the hours for those calls.',
    tabs: ['outreach', 'contacts'], // call hours live inside Outreach now (each person has their own)
  },
  support: {
    label: 'Meetings & inbox',
    short: 'Inbox',
    about: 'Only the contact inbox and meetings. Nothing else.',
    tabs: ['inbox', 'santa', 'meetings'],
  },
};

export const isRole = (r: unknown): r is Role => typeof r === 'string' && r in ROLES;
