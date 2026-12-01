import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, Loader2, Plus, Search, Trash2, Users, Link2, Percent, Ticket } from 'lucide-react';
import { SUPABASE_KEY, SUPABASE_URL, getAdminToken, sbSelect, timeAgo } from './adminApi';
import { eventBySlug } from '../../data/events';

// Event registrations and referral tracking (supabase/event_registrations.sql).
// Teams come straight from the table (RLS: can('registrations')); per-code totals come from referral_summary().

const EVENTS = ['beyond-the-earth'];
const SITE = 'https://cyberhx.com';

type Reg = { id: string; team_name: string; country: string; organization: string; captain_name: string; captain_email: string; captain_phone: string; members: { name: string; email: string }[]; referral_code: string; referred_by: string | null; created_at: string; mail_status?: string; team_no?: number | null; team_changes?: number; codes_sent?: number };
type Code = { code: string; owner_name: string; organization: string; kind: 'player' | 'ambassador' | 'partner'; created_at: string; opens: number; teams: number; players: number };

async function rpc<T>(fn: string, body: object): Promise<{ data: T | null; error: string }> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${getAdminToken() || SUPABASE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  return res.ok ? { data: json as T, error: '' } : { data: null, error: json?.message || `Request failed (${res.status})` };
}

const KIND: Record<Code['kind'], { label: string; cls: string }> = {
  ambassador: { label: 'Ambassador', cls: 'bg-[#30D158]/15 text-[#30D158]' },
  partner: { label: 'Partner', cls: 'bg-[#BF5AF2]/20 text-[#d4a0f7]' },
  player: { label: 'Player', cls: 'bg-[#0A84FF]/20 text-[#64aaff]' },
};

const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
const download = (name: string, text: string) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
};
const refLink = (slug: string, code: string) => `${SITE}/${slug}?registrationform&ref=${code}`;

export const RegistrationsPanel = () => {
  const [event, setEvent] = useState(EVENTS[0]);
  const [view, setView] = useState<'referrals' | 'teams' | 'people'>('referrals');
  const [regs, setRegs] = useState<Reg[]>([]);
  const [codes, setCodes] = useState<Code[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<'all' | Code['kind']>('all');
  const [copied, setCopied] = useState('');
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ owner: '', org: '', kind: 'ambassador' as Code['kind'] });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState('');
  const [note, setNote] = useState('');

  // Delete a team (public.admin_team_delete): its players can register again; its flight number is not reused.
  const removeTeam = async (r: Reg) => {
    const players = 1 + (r.members?.length || 0);
    if (!window.confirm(`Delete the team "${r.team_name}"?\n\n${players} player${players === 1 ? '' : 's'} will be removed, its boarding passes and referral link stop working, and it leaves the leaderboard. This can't be undone.`)) return;
    setDeleting(r.id); setNote('');
    const res = await rpc<string>('admin_team_delete', { p_id: r.id });
    setDeleting('');
    if (res.error) { setNote(res.error); return; }
    setRegs((rs) => rs.filter((x) => x.id !== r.id));
    setNote(`Deleted the team "${res.data || r.team_name}".`);
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [r, c] = await Promise.all([
      sbSelect<Reg>('event_registrations', { event_slug: `eq.${event}`, order: 'created_at.desc', limit: '5000' }),
      rpc<Code[]>('referral_summary', { p_event: event }),
    ]);
    if (!r.ok) setError(r.error);
    else if (c.error) setError(c.error);
    setRegs(r.data || []);
    setCodes((c.data || []).map((x) => ({ ...x, opens: Number(x.opens), teams: Number(x.teams), players: Number(x.players) })));
    setLoading(false);
  }, [event]);
  useEffect(() => { load(); }, [load]);

  const players = regs.reduce((n, r) => n + 1 + (r.members?.length || 0), 0);
  const referred = regs.filter((r) => r.referred_by).length;
  const opens = codes.reduce((n, c) => n + c.opens, 0);
  const referredFromOpens = codes.reduce((n, c) => n + (c.opens ? c.teams : 0), 0);
  const conv = opens ? Math.round((referredFromOpens / opens) * 100) : 0;
  const active = codes.filter((c) => c.teams > 0).length;

  const shownCodes = useMemo(() => {
    const s = q.trim().toLowerCase();
    return codes
      .filter((c) => (kind === 'all' || c.kind === kind) && (!s || `${c.owner_name} ${c.organization} ${c.code}`.toLowerCase().includes(s)))
      .sort((a, b) => b.teams - a.teams || b.opens - a.opens || a.owner_name.localeCompare(b.owner_name));
  }, [codes, q, kind]);
  const shownRegs = useMemo(() => {
    const s = q.trim().toLowerCase();
    return regs.filter((r) => !s || `${r.team_name} ${r.captain_name} ${r.captain_email} ${r.captain_phone} ${r.organization} ${r.country} ${r.referral_code} ${r.referred_by || ''} ${(r.members || []).map((m) => `${m.name} ${m.email}`).join(' ')}`.toLowerCase().includes(s));
  }, [regs, q]);

  // One row per player: the captain and every teammate.
  const people = useMemo(() => shownRegs.flatMap((r) => [
    { key: `${r.id}-c`, name: r.captain_name, role: 'Captain', email: r.captain_email, phone: r.captain_phone, r },
    ...(r.members || []).map((m, i) => ({ key: `${r.id}-${i}`, name: m.name, role: 'Teammate', email: m.email, phone: '', r })),
  ]), [shownRegs]);
  const fullDate = (iso: string) => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  // Last 14 days, split into referral and direct sign-ups.
  const days = useMemo(() => {
    const out: { label: string; ref: number; direct: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
      const key = d.toDateString();
      const day = regs.filter((r) => new Date(r.created_at).toDateString() === key);
      out.push({ label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), ref: day.filter((r) => r.referred_by).length, direct: day.filter((r) => !r.referred_by).length });
    }
    return out;
  }, [regs]);
  const maxDay = Math.max(1, ...days.map((d) => d.ref + d.direct));

  const copy = async (code: string) => {
    try { await navigator.clipboard.writeText(refLink(event, code)); setCopied(code); setTimeout(() => setCopied(''), 1500); } catch { /* blocked */ }
  };

  const createCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { data, error: err } = await rpc<string>('referral_create', { p_event: event, p_owner: draft.owner, p_org: draft.org, p_kind: draft.kind });
    setSaving(false);
    if (err || !data) { setError(err || 'Could not create the code'); return; }
    setDraft({ owner: '', org: '', kind: draft.kind });
    setAdding(false);
    await load();
    copy(data);
  };

  const exportCsv = () => {
    if (view === 'referrals') {
      download(`${event}-referrals.csv`, csv([['Code', 'Referrer', 'Organisation', 'Type', 'Link opens', 'Teams', 'Players', 'Link'], ...shownCodes.map((c) => [c.code, c.owner_name, c.organization, c.kind, c.opens, c.teams, c.players, refLink(event, c.code)])]));
    } else if (view === 'people') {
      download(`${event}-participants.csv`, csv([['Name', 'Role', 'Email', 'Phone', 'Team', 'College/company', 'Country', 'Team code', 'Referred by', 'Registered'], ...people.map((p) => [p.name, p.role, p.email, p.phone, p.r.team_name, p.r.organization, p.r.country, p.r.referral_code, p.r.referred_by || '', p.r.created_at])]));
    } else {
      download(`${event}-teams.csv`, csv([['Registered', 'Team', 'Captain', 'Email', 'Phone', 'Country', 'College/company', 'Teammates', 'Own code', 'Referred by'], ...shownRegs.map((r) => [r.created_at, r.team_name, r.captain_name, r.captain_email, r.captain_phone, r.country, r.organization, (r.members || []).map((m) => `${m.name} <${m.email}>`).join('; '), r.referral_code, r.referred_by || ''])]));
    }
  };

  const seg = (on: boolean) => `min-h-8 rounded-[9px] px-3 text-[13px] font-medium transition-colors ${on ? 'bg-white/[0.16] text-white' : 'text-white/55 hover:text-white/85'}`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-[13px] text-gray-500">Event
            <select value={event} onChange={(e) => setEvent(e.target.value)} className="min-h-9 rounded-[10px] border border-white/10 bg-white/5 px-2.5 text-[14px] text-white">
              {EVENTS.map((s) => <option key={s} value={s} className="bg-black">{eventBySlug(s)?.title || s}</option>)}
            </select>
          </label>
          <div role="group" aria-label="View" className="flex gap-0.5 rounded-[11px] bg-[#1c1c1e]/70 p-0.5">
            <button type="button" aria-pressed={view === 'referrals'} onClick={() => setView('referrals')} className={seg(view === 'referrals')}>Referrals</button>
            <button type="button" aria-pressed={view === 'teams'} onClick={() => setView('teams')} className={seg(view === 'teams')}>Teams</button>
            <button type="button" aria-pressed={view === 'people'} onClick={() => setView('people')} className={seg(view === 'people')}>Participants</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setAdding((a) => !a)} className="flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 text-[14px] text-white hover:bg-white/10"><Plus size={15} aria-hidden />New code</button>
          <button type="button" onClick={exportCsv} className="min-h-9 rounded-full bg-[#0A84FF] px-3.5 text-[14px] font-medium text-white hover:bg-[#409CFF]">Export CSV</button>
        </div>
      </div>

      {adding && (
        <form onSubmit={createCode} className="flex flex-wrap items-end gap-2.5 rounded-2xl border border-white/8 bg-[#0a0f1a] p-4">
          <label className="flex min-w-[180px] flex-1 flex-col gap-1 text-[12.5px] text-gray-400">Name
            <input required value={draft.owner} onChange={(e) => setDraft({ ...draft, owner: e.target.value })} placeholder="e.g. Aarav Sharma" className="min-h-10 rounded-[10px] border border-white/10 bg-black/30 px-3 text-[14px] text-white" />
          </label>
          <label className="flex min-w-[180px] flex-1 flex-col gap-1 text-[12.5px] text-gray-400">College or organisation
            <input value={draft.org} onChange={(e) => setDraft({ ...draft, org: e.target.value })} placeholder="Optional" className="min-h-10 rounded-[10px] border border-white/10 bg-black/30 px-3 text-[14px] text-white" />
          </label>
          <label className="flex flex-col gap-1 text-[12.5px] text-gray-400">Type
            <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as Code['kind'] })} className="min-h-10 rounded-[10px] border border-white/10 bg-black/30 px-2.5 text-[14px] text-white">
              <option value="ambassador" className="bg-black">Ambassador</option>
              <option value="partner" className="bg-black">Partner</option>
              <option value="player" className="bg-black">Player</option>
            </select>
          </label>
          <button type="submit" disabled={saving} className="flex min-h-10 items-center gap-1.5 rounded-full bg-[#0A84FF] px-4 text-[14px] font-medium text-white disabled:opacity-60">
            {saving && <Loader2 size={15} className="animate-spin" aria-hidden />}Create and copy link</button>
        </form>
      )}

      {error && <p role="alert" className="rounded-xl border border-[#FF453A]/30 bg-[#FF453A]/10 px-4 py-2.5 text-[13.5px] text-[#ff8a82]">{error}</p>}
      {note && <p role="status" className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[13.5px] text-gray-300">{note}</p>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Teams registered', value: `${regs.length}`, sub: `${players} players`, tint: '#0A84FF', icon: <Users size={16} /> },
          { label: 'Through a referral', value: `${referred}`, sub: regs.length ? `${Math.round((referred / regs.length) * 100)}% of teams` : '—', tint: '#30D158', icon: <Ticket size={16} /> },
          { label: 'Codes with sign-ups', value: `${active}`, sub: `${codes.length} codes in total`, tint: '#FF9F0A', icon: <Link2 size={16} /> },
          { label: 'Link opens → sign-ups', value: `${conv}%`, sub: `${opens} link opens`, tint: '#BF5AF2', icon: <Percent size={16} /> },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#0a0f1a] p-4 sm:block">
            <span aria-hidden className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: s.tint }}>{s.icon}</span>
            <span className="block">
              <p className="text-[26px] font-semibold leading-none tabular-nums text-white sm:mt-3">{loading ? '…' : s.value}</p>
              <p className="mt-1 text-[12.5px] text-gray-500">{s.label} · {s.sub}</p>
            </span>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[#0a0f1a]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3.5">
          <h2 className="text-[16px] font-semibold text-white">{view === 'referrals' ? 'Referral codes' : view === 'people' ? `Participants (${people.length})` : 'Registered teams'}</h2>
          <div className="flex flex-wrap items-center gap-2">
            {view === 'referrals' && (
              <div role="group" aria-label="Filter by type" className="flex gap-0.5 rounded-[11px] bg-[#1c1c1e]/70 p-0.5">
                {(['all', 'ambassador', 'player', 'partner'] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={seg(kind === k)}>{k === 'all' ? 'All' : KIND[k].label + 's'}</button>
                ))}
              </div>
            )}
            <label className="flex min-h-9 items-center gap-2 rounded-[10px] border border-white/10 bg-black/30 px-3 text-gray-500">
              <Search size={14} aria-hidden />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={view === 'referrals' ? 'Search name or code' : 'Search team, name, email'} aria-label="Search" className="w-48 bg-transparent text-[13px] text-white focus:outline-none" />
            </label>
          </div>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <p className="flex items-center gap-2 p-6 text-[13px] text-gray-500"><Loader2 size={16} className="animate-spin" aria-hidden />Loading…</p>
          ) : view === 'referrals' ? (
            shownCodes.length === 0 ? <p className="p-6 text-[13px] text-gray-500">No referral codes yet. Each registered team gets one, and you can add ambassador or partner codes with New code.</p> : (
              <table className="w-full min-w-[760px] text-[13px]">
                <thead className="text-left text-gray-500"><tr>
                  <th className="p-3 font-medium">Referrer</th><th className="p-3 font-medium">Code</th><th className="p-3 font-medium">Type</th>
                  <th className="p-3 text-right font-medium">Link opens</th><th className="p-3 text-right font-medium">Teams</th><th className="p-3 text-right font-medium">Players</th><th className="p-3 text-right font-medium">Conversion</th>
                  <th className="p-3 font-medium"><span className="sr-only">Actions</span></th>
                </tr></thead>
                <tbody>
                  {shownCodes.map((c) => (
                    <tr key={c.code} className="border-t border-white/[0.06]">
                      <td className="p-3"><span className="block text-[14px] font-medium text-white">{c.owner_name}</span><span className="block text-gray-500">{c.organization || '—'}</span></td>
                      <td className="p-3 font-mono text-gray-300">{c.code}</td>
                      <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-[11.5px] ${KIND[c.kind].cls}`}>{KIND[c.kind].label}</span></td>
                      <td className="p-3 text-right tabular-nums text-gray-300">{c.opens}</td>
                      <td className="p-3 text-right text-[14px] font-semibold tabular-nums text-white">{c.teams}</td>
                      <td className="p-3 text-right tabular-nums text-gray-300">{c.players}</td>
                      <td className="p-3 text-right tabular-nums text-gray-300">{c.opens ? `${((c.teams / c.opens) * 100).toFixed(1)}%` : '—'}</td>
                      <td className="p-3 text-right">
                        <button type="button" onClick={() => copy(c.code)} className="inline-flex items-center gap-1 text-[#0A84FF] hover:text-[#409CFF]">
                          {copied === c.code ? <><Check size={13} aria-hidden />Copied</> : <><Copy size={13} aria-hidden />Copy link</>}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : view === 'people' ? (
            people.length === 0 ? <p className="p-6 text-[13px] text-gray-500">No participants yet.</p> : (
              <table className="w-full min-w-[1100px] text-[13px]">
                <thead className="text-left text-gray-500"><tr>
                  <th className="p-3 font-medium">#</th><th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Role</th><th className="p-3 font-medium">Email</th><th className="p-3 font-medium">Phone</th>
                  <th className="p-3 font-medium">Team</th><th className="p-3 font-medium">College / company</th><th className="p-3 font-medium">Country</th><th className="p-3 font-medium">Registered</th>
                </tr></thead>
                <tbody>
                  {people.map((p, i) => (
                    <tr key={p.key} className="border-t border-white/[0.06] align-top">
                      <td className="p-3 tabular-nums text-gray-500">{i + 1}</td>
                      <td className="p-3 text-[14px] font-medium text-white">{p.name}</td>
                      <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-[11.5px] ${p.role === 'Captain' ? 'bg-[#0A84FF]/15 text-[#409CFF]' : 'bg-white/10 text-gray-300'}`}>{p.role}</span></td>
                      <td className="p-3">{p.email ? <a href={`mailto:${p.email}`} className="text-[#0A84FF]">{p.email}</a> : <span className="text-gray-600">—</span>}</td>
                      <td className="p-3 text-gray-300">{p.phone || <span className="text-gray-600">—</span>}</td>
                      <td className="p-3"><span className="block text-gray-200">{p.r.team_name}</span><span className="block font-mono text-gray-500">{p.r.referral_code}</span></td>
                      <td className="p-3 text-gray-300">{p.r.organization || '—'}</td>
                      <td className="p-3 text-gray-300">{p.r.country || '—'}</td>
                      <td className="whitespace-nowrap p-3 text-gray-500">{fullDate(p.r.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : (
            shownRegs.length === 0 ? <p className="p-6 text-[13px] text-gray-500">No teams yet. The form is at cyberhx.com/{event}?registrationform</p> : (
              <table className="w-full min-w-[1100px] text-[13px]">
                <thead className="text-left text-gray-500"><tr>
                  <th className="p-3 font-medium">Team</th><th className="p-3 font-medium">Captain</th><th className="p-3 font-medium">Teammates</th><th className="p-3 font-medium">Country</th><th className="p-3 font-medium">Codes</th><th className="p-3 font-medium">Email</th><th className="p-3 font-medium">Registered</th><th className="p-3"><span className="sr-only">Delete</span></th>
                </tr></thead>
                <tbody>
                  {shownRegs.map((r) => (
                    <tr key={r.id} className="border-t border-white/[0.06] align-top">
                      <td className="p-3"><span className="block text-[14px] font-medium text-white">{r.team_name}</span><span className="block text-gray-500">{r.organization || '—'}</span></td>
                      <td className="p-3"><span className="block text-gray-200">{r.captain_name}</span><a href={`mailto:${r.captain_email}`} className="block text-[#0A84FF]">{r.captain_email}</a>{r.captain_phone && <span className="block text-gray-500">{r.captain_phone}</span>}</td>
                      <td className="p-3 text-gray-300">
                        {r.members?.length ? r.members.map((m, i) => (
                          <span key={i} className="block pb-1"><span className="text-gray-200">{m.name}</span>{m.email ? <a href={`mailto:${m.email}`} className="block text-[#0A84FF]">{m.email}</a> : <span className="block text-gray-600">no email</span>}</span>
                        )) : <span className="text-gray-500">Solo</span>}
                      </td>
                      <td className="p-3 text-gray-300">{r.country || '—'}</td>
                      <td className="p-3"><span className="block font-mono text-gray-300">{r.team_no ? `HX-${String(r.team_no).padStart(4, '0')} · ` : ''}{r.referral_code}</span><span className="block text-gray-500">via {r.referred_by ? <span className="font-mono">{r.referred_by}</span> : 'direct'}</span>{!!r.team_changes && <span className="block text-[#ff9f0a]">{r.team_changes}/2 player changes</span>}</td>
                      <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-[11.5px] ${r.mail_status === 'sent' ? 'bg-[#30D158]/15 text-[#30D158]' : r.mail_status === 'failed' ? 'bg-[#FF453A]/15 text-[#ff8a82]' : 'bg-white/10 text-gray-300'}`}>{r.mail_status || '—'}</span></td>
                      <td className="whitespace-nowrap p-3 text-gray-500" title={fullDate(r.created_at)}>{fullDate(r.created_at)}<span className="block">{timeAgo(r.created_at)}</span></td>
                      <td className="p-2 text-right"><button type="button" onClick={() => removeTeam(r)} disabled={deleting === r.id} aria-label={`Delete team ${r.team_name}`} title="Delete team" className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-[#FF453A]/15 hover:text-[#FF453A] disabled:opacity-50">{deleting === r.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        <section className="flex flex-col gap-2.5 rounded-2xl border border-white/8 bg-[#0a0f1a] px-4 py-3.5">
          <h2 className="text-[16px] font-semibold text-white">Latest sign-ups</h2>
          {regs.slice(0, 6).map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-2.5 text-[13px]">
              <span><span className="block text-[14px] font-medium text-white">{r.team_name}</span><span className="block text-gray-500">{r.country || '—'} · {1 + (r.members?.length || 0)} players</span></span>
              <span className="text-right"><span className="block font-mono text-gray-300">{r.referred_by || 'Direct'}</span><span className="block text-gray-500">{timeAgo(r.created_at)}</span></span>
            </div>
          ))}
          {!loading && regs.length === 0 && <p className="text-[13px] text-gray-500">Nothing yet.</p>}
        </section>
        <section className="flex flex-col gap-3 rounded-2xl border border-white/8 bg-[#0a0f1a] px-4 py-3.5">
          <h2 className="text-[16px] font-semibold text-white">Sign-ups per day (last 14 days)</h2>
          <div className="grid h-[150px] grid-cols-[repeat(14,minmax(0,1fr))] items-end gap-1.5">
            {days.map((d) => (
              <div key={d.label} className="flex h-full flex-col justify-end gap-0.5" title={`${d.label}: ${d.ref} referral, ${d.direct} direct`}>
                <div className="rounded-t-[3px] bg-[#0A84FF]" style={{ height: `${(d.ref / maxDay) * 100}%` }} />
                <div className="rounded-b-[3px] bg-[#48484a]" style={{ height: `${(d.direct / maxDay) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-4 text-[12.5px] text-gray-500">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#0A84FF]" />Through referral</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#48484a]" />Direct</span>
          </div>
        </section>
      </div>
    </div>
  );
};
