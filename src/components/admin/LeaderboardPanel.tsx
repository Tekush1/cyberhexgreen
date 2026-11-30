import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { sbRemove, sbSelect, sbUpdate, sbUpsert } from './adminApi';
import { EVENT_COUNTRIES as COUNTRIES } from '../../data/eventCountries';
import { eventBySlug } from '../../data/events';

// Admin -> Leaderboard: the public honour roll at cyberhx.com/<event>/leaderboard, filled in by hand.
// Tables leaderboard_people (students, faculty) and leaderboard_unis (supabase/event_leaderboard.sql).

const EVENTS = ['beyond-the-earth'];
type Tab = 'student' | 'faculty' | 'unis';
type Person = { id: string; event_slug: string; kind: 'student' | 'faculty'; name: string; institution: string; country: string; all_time: number; this_week: number; visible: boolean };
type Uni = { id: string; event_slug: string; name: string; country: string; hackers: number; teams: number; visible: boolean };
type Row = (Person | Uni) & { _dirty?: boolean; _new?: boolean };

const input = 'min-h-9 w-full rounded-[9px] border border-white/10 bg-black/30 px-2.5 text-[13.5px] text-white focus:border-[#0A84FF] focus:outline-none';
const num = `${input} text-right tabular-nums`;

export const LeaderboardPanel = () => {
  const [event, setEvent] = useState(EVENTS[0]);
  const [tab, setTab] = useState<Tab>('student');
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const isUni = tab === 'unis';

  const load = useCallback(async () => {
    setLoading(true); setMsg('');
    const r = isUni
      ? await sbSelect<Uni>('leaderboard_unis', { event_slug: `eq.${event}`, order: 'hackers.desc' })
      : await sbSelect<Person>('leaderboard_people', { event_slug: `eq.${event}`, kind: `eq.${tab}`, order: 'all_time.desc' });
    if (!r.ok) setMsg(r.error);
    setRows((r.data as Row[]) || []);
    setLoading(false);
  }, [event, tab, isUni]);
  useEffect(() => { load(); }, [load]);

  const edit = (id: string, patch: Partial<Person & Uni>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch, _dirty: true } : r)));
  const add = () => {
    const id = crypto.randomUUID();
    const base = isUni
      ? { id, event_slug: event, name: '', country: 'IN', hackers: 0, teams: 0, visible: true }
      : { id, event_slug: event, kind: tab as 'student' | 'faculty', name: '', institution: '', country: 'IN', all_time: 0, this_week: 0, visible: true };
    setRows((rs) => [base as Row & { _new: boolean }, ...rs].map((r) => (r.id === id ? { ...r, _new: true, _dirty: true } : r)));
  };
  const remove = async (r: Row) => {
    if (!r._new && !window.confirm(`Remove ${r.name || 'this row'} from the leaderboard?`)) return;
    if (!r._new) {
      const res = await sbRemove(isUni ? 'leaderboard_unis' : 'leaderboard_people', r.id);
      if (!res.ok) { setMsg(res.error); return; }
    }
    setRows((rs) => rs.filter((x) => x.id !== r.id));
  };
  const save = async () => {
    const dirty = rows.filter((r) => r._dirty);
    const bad = dirty.find((r) => !r.name.trim());
    if (bad) { setMsg('Every row needs a name.'); return; }
    setSaving(true); setMsg('');
    const table = isUni ? 'leaderboard_unis' : 'leaderboard_people';
    for (const r of dirty) {
      const { _dirty, _new, ...body } = r;
      void _dirty;
      const clean = { ...body, name: body.name.trim(), updated_at: new Date().toISOString() };
      const res = _new ? await sbUpsert(table, clean) : await sbUpdate(table, r.id, clean);
      if (!res.ok) { setMsg(res.error); setSaving(false); return; }
    }
    setSaving(false);
    setMsg(`Saved ${dirty.length} row${dirty.length === 1 ? '' : 's'}. The public page shows it right away.`);
    load();
  };
  const resetWeek = async () => {
    if (!window.confirm('Set "This week" to 0 for every student and faculty row of this event?')) return;
    setSaving(true);
    const all = await sbSelect<Person>('leaderboard_people', { event_slug: `eq.${event}`, select: 'id' });
    for (const p of all.data || []) await sbUpdate('leaderboard_people', p.id, { this_week: 0, updated_at: new Date().toISOString() });
    setSaving(false);
    setMsg('Weekly numbers reset.');
    load();
  };

  const seg = (on: boolean) => `min-h-8 rounded-[9px] px-3 text-[13px] font-medium ${on ? 'bg-white/[0.16] text-white' : 'text-white/55 hover:text-white/85'}`;
  const dirtyCount = rows.filter((r) => r._dirty).length;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select value={event} onChange={(e) => setEvent(e.target.value)} aria-label="Event" className="min-h-9 rounded-[10px] border border-white/10 bg-white/5 px-2.5 text-[14px] text-white">
            {EVENTS.map((s) => <option key={s} value={s} className="bg-black">{eventBySlug(s)?.title || s}</option>)}
          </select>
          <div role="group" aria-label="Board" className="flex gap-0.5 rounded-[11px] bg-[#1c1c1e]/70 p-0.5">
            <button type="button" aria-pressed={tab === 'student'} onClick={() => setTab('student')} className={seg(tab === 'student')}>Students</button>
            <button type="button" aria-pressed={tab === 'faculty'} onClick={() => setTab('faculty')} className={seg(tab === 'faculty')}>Faculty</button>
            <button type="button" aria-pressed={tab === 'unis'} onClick={() => setTab('unis')} className={seg(tab === 'unis')}>Universities</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/${event}/leaderboard`} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-[14px] text-white hover:bg-white/10"><ExternalLink size={14} aria-hidden />View page</a>
          {!isUni && <button type="button" onClick={resetWeek} disabled={saving} className="min-h-9 rounded-full border border-white/10 px-3.5 text-[14px] text-white hover:bg-white/10 disabled:opacity-50">Reset this week</button>}
          <button type="button" onClick={add} className="flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 text-[14px] text-white hover:bg-white/10"><Plus size={15} aria-hidden />Add {isUni ? 'university' : tab === 'student' ? 'student' : 'faculty member'}</button>
          <button type="button" onClick={save} disabled={saving || !dirtyCount} className="flex min-h-9 items-center gap-1.5 rounded-full bg-[#0A84FF] px-4 text-[14px] font-medium text-white disabled:opacity-40">
            {saving ? <Loader2 size={15} className="animate-spin" aria-hidden /> : <Save size={15} aria-hidden />}Save{dirtyCount ? ` (${dirtyCount})` : ''}
          </button>
        </div>
      </div>

      <p className="rounded-xl border border-[#0A84FF]/25 bg-[#0A84FF]/[0.07] px-4 py-2.5 text-[13.5px] text-gray-300">The public page now counts referrals by itself: every team or ambassador whose link brought a team shows up there with live numbers. Add rows here only for extras, such as faculty. A row here with the same name replaces the live one.</p>

      {msg && <p role="status" className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[13.5px] text-gray-300">{msg}</p>}

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[#0a0f1a]">
        <div className="overflow-x-auto">
          {loading ? <p className="flex items-center gap-2 p-6 text-[13px] text-gray-500"><Loader2 size={16} className="animate-spin" aria-hidden />Loading…</p>
            : rows.length === 0 ? <p className="p-6 text-[13px] text-gray-500">Nothing here yet. Use “Add” to put the first {isUni ? 'university' : 'name'} on the board.</p>
            : (
              <table className="w-full min-w-[900px] text-[13px]">
                <thead className="text-left text-gray-500"><tr>
                  <th className="p-3 font-medium">#</th>
                  <th className="p-3 font-medium">{isUni ? 'University' : 'Name'}</th>
                  {!isUni && <th className="p-3 font-medium">Institution</th>}
                  <th className="p-3 font-medium">Country</th>
                  <th className="p-3 text-right font-medium">{isUni ? 'Hackers' : 'All time'}</th>
                  <th className="p-3 text-right font-medium">{isUni ? 'Teams' : 'This week'}</th>
                  <th className="p-3 font-medium">Shown</th>
                  <th className="p-3"><span className="sr-only">Remove</span></th>
                </tr></thead>
                <tbody>
                  {rows.map((r, i) => {
                    const p = r as Person; const u = r as Uni;
                    return (
                      <tr key={r.id} className={`border-t border-white/[0.06] ${r._dirty ? 'bg-[#0A84FF]/[0.06]' : ''}`}>
                        <td className="p-3 text-gray-500">{i + 1}</td>
                        <td className="p-2"><input aria-label="Name" className={input} maxLength={isUni ? 120 : 80} value={r.name} onChange={(e) => edit(r.id, { name: e.target.value })} placeholder={isUni ? 'e.g. VIT Vellore' : 'Full name'} /></td>
                        {!isUni && <td className="p-2"><input aria-label="Institution" className={input} maxLength={120} value={p.institution} onChange={(e) => edit(r.id, { institution: e.target.value })} placeholder="University or college" /></td>}
                        <td className="p-2">
                          <select aria-label="Country" className={input} value={r.country} onChange={(e) => edit(r.id, { country: e.target.value })}>
                            <option value="" className="bg-black">—</option>
                            {COUNTRIES.map((c) => <option key={c.code} value={c.code} className="bg-black">{c.name}</option>)}
                          </select>
                        </td>
                        <td className="w-28 p-2"><input aria-label={isUni ? 'Hackers' : 'All-time teams'} type="number" min={0} className={num} value={isUni ? u.hackers : p.all_time} onChange={(e) => edit(r.id, isUni ? { hackers: Math.max(0, Number(e.target.value) || 0) } : { all_time: Math.max(0, Number(e.target.value) || 0) })} /></td>
                        <td className="w-28 p-2"><input aria-label={isUni ? 'Teams' : 'Teams this week'} type="number" min={0} className={num} value={isUni ? u.teams : p.this_week} onChange={(e) => edit(r.id, isUni ? { teams: Math.max(0, Number(e.target.value) || 0) } : { this_week: Math.max(0, Number(e.target.value) || 0) })} /></td>
                        <td className="p-3"><input type="checkbox" aria-label="Shown on the public page" checked={r.visible} onChange={(e) => edit(r.id, { visible: e.target.checked })} className="h-4 w-4 accent-[#0A84FF]" /></td>
                        <td className="p-2 text-right"><button type="button" onClick={() => remove(r)} aria-label={`Remove ${r.name || 'row'}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-[#FF453A]/15 hover:text-[#FF453A]"><Trash2 size={15} /></button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
        </div>
      </section>
      <p className="text-[12.5px] text-gray-500">{isUni ? 'Hackers = registered players from that university. Ranked by hackers on the public page.' : '“All time” and “This week” are teams referred. The public page ranks by whichever period the visitor picks.'} Unticked rows stay hidden.</p>
    </div>
  );
};
