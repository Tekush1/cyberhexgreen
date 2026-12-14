import { events, hasCount, type Event } from './events';

/* /ctf-calendar (src/pages/CtfCalendarPage.tsx): CTFs that CyberHx runs or sponsors. Owner decision, 14 Dec 2026:
   only CyberHx events and partner CTFs, added by hand (no submission form). CTFtime's API terms forbid copying its
   event list ("You can not use this API to run CTFtime clones"), so nothing here comes from CTFtime; the page links
   to CTFtime for every other CTF.
   - CyberHx events come from src/data/events.ts automatically (status 'upcoming' or 'live' = upcoming; 'completed' = past).
   - A sponsored CTF goes in PARTNER_CTFS only after the organizer has announced the partnership publicly. */

export type CalendarCtf = {
  key: string;
  title: string;
  /** ISO with offset, e.g. 2027-02-27T10:00:00+05:30 */
  startDate: string;
  endDate?: string;
  /** e.g. "12 hours" (shown before `where`) */
  format: string;
  where: string;
  entry?: string;
  team?: string;
  categories: string[];
  register?: string;
  /** internal path (/events/...) or external URL */
  page?: string;
  organizer: string;
  kind: 'cyberhx' | 'partner';
};

/** CTFs sponsored through cyberhx.com/partnership, added after the organizer's announcement. Example:
 *  { key: 'example-ctf-2027', title: 'Example CTF 2027', startDate: '2027-01-10T10:00:00+05:30', endDate: '2027-01-10T22:00:00+05:30',
 *    format: 'Online · individual', where: 'Online', entry: 'Free', categories: ['Web', 'Crypto'], register: 'https://…',
 *    page: 'https://…', organizer: 'Example Club', kind: 'partner' } */
export const PARTNER_CTFS: CalendarCtf[] = [];

const teamOf = (e: Event) => {
  const a = e.faq?.find((x) => /how many players/i.test(x.q))?.a ?? '';
  const m = a.match(/(\d+)\s*to\s*(\d+)\s*players/i);
  return m ? `Teams of ${m[1]} to ${m[2]}` : undefined;
};

const fromEvent = (e: Event): CalendarCtf => ({
  key: e.slug,
  title: e.title,
  startDate: e.startDate,
  endDate: e.endDate,
  format: e.duration ? e.duration.toLowerCase() : (/online/i.test(e.location) ? 'Online' : 'Onsite'),
  where: e.location,
  entry: e.entry && e.entry !== 'Private' ? e.entry : undefined,
  team: teamOf(e),
  categories: e.tags,
  register: e.register,
  page: `/events/${e.slug}`,
  organizer: e.organizers?.[0]?.name ?? 'CyberHx',
  kind: 'cyberhx',
});

const sortKey = (c: CalendarCtf) => Date.parse(c.startDate) || 0;

export const UPCOMING_CTFS: CalendarCtf[] = [
  ...events.filter((e) => e.status !== 'completed').map(fromEvent),
  ...PARTNER_CTFS,
].sort((a, b) => sortKey(a) - sortKey(b));

export type PastCtf = { key: string; title: string; date: string; where: string; players?: string; page: string };

export const PAST_CTFS: PastCtf[] = events
  .filter((e) => e.status === 'completed')
  .map((e) => ({ key: e.slug, title: e.title, date: e.date, where: e.location, players: hasCount(e) ? e.participants : undefined, page: `/events/${e.slug}` }));

/* ---- dates: rendered the same on the server and in the browser (fixed zones), so the prerendered HTML matches ---- */

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions, timeZone: string) =>
  new Intl.DateTimeFormat('en-GB', { ...opts, timeZone }).format(new Date(iso));

/** Date-only events ("2026-06") have no time of day. */
export const hasTime = (iso: string) => /T\d{2}:\d{2}/.test(iso);

export const dayParts = (iso: string) => ({
  day: fmt(iso, { day: 'numeric' }, 'Asia/Kolkata'),
  month: fmt(iso, { month: 'short' }, 'Asia/Kolkata'),
  weekday: fmt(iso, { weekday: 'short' }, 'Asia/Kolkata'),
  year: fmt(iso, { year: 'numeric' }, 'Asia/Kolkata'),
});

export const timeRange = (start: string, end: string | undefined, timeZone: string) => {
  if (!hasTime(start)) return '';
  const t = (iso: string) => fmt(iso, { hour: '2-digit', minute: '2-digit', hour12: false }, timeZone);
  return end ? `${t(start)} to ${t(end)}` : t(start);
};

export const longDate = (iso: string) => fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, 'Asia/Kolkata');

/* ---- add to calendar ---- */

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const absolute = (u?: string) => (!u ? '' : u.startsWith('http') ? u : `https://cyberhx.com${u}`);

export const googleCalendarUrl = (c: CalendarCtf) => {
  const end = c.endDate ?? new Date(Date.parse(c.startDate) + 2 * 3600e3).toISOString();
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: c.title,
    dates: `${stamp(c.startDate)}/${stamp(end)}`,
    details: [c.format, absolute(c.page), c.register ? `Register: ${c.register}` : ''].filter(Boolean).join('\n'),
    location: c.where,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
};

const icsEscape = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

export const icsFile = (c: CalendarCtf) => {
  const end = c.endDate ?? new Date(Date.parse(c.startDate) + 2 * 3600e3).toISOString();
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CyberHx//CTF calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${c.key}@cyberhx.com`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(c.startDate)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${icsEscape(c.title)}`,
    `DESCRIPTION:${icsEscape([c.format, absolute(c.page), c.register ? `Register: ${c.register}` : ''].filter(Boolean).join('\n'))}`,
    `LOCATION:${icsEscape(c.where)}`,
    `URL:${absolute(c.page) || absolute(c.register)}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
};
