import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../features/seo/Seo';
import { MeetingsPanel, type MeetingKind, type MeetingPrefill } from '../components/admin/MeetingsPanel';
import { ApplicationsPanel, CtfRequestsPanel, InboxPanel, SantaPanel, NOT_SANTA, ONLY_SANTA } from '../components/admin/RequestsPanels';
import { FeedbackPanel } from '../components/admin/FeedbackPanel';
import { VouchersPanel } from '../components/admin/VouchersPanel';
import { AvailabilityPanel } from '../components/admin/AvailabilityPanel';
import { EmailsPanel } from '../components/admin/EmailsPanel';
import { CampaignsPanel } from '../components/admin/CampaignsPanel';
import { SubscribersPanel } from '../components/admin/SubscribersPanel';
import { TeamPanel } from '../components/admin/TeamPanel';
import { PaymentsPanel } from '../components/admin/PaymentsPanel';
import { OutreachPanel } from '../components/admin/OutreachPanel';
import { ContactsPanel } from '../components/admin/ContactsPanel';
import { RegistrationsPanel } from '../components/admin/RegistrationsPanel';
import { LeaderboardPanel } from '../components/admin/LeaderboardPanel';
import { ROLES, isRole, type Role, type TabId } from '../components/admin/roles';
import { sbCount } from '../components/admin/adminApi';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle, XCircle, Clock, Eye, Search,
  Newspaper, Users, TrendingUp,
  ChevronDown, ChevronUp, Loader2, AlertTriangle,
  Trash2
} from 'lucide-react';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

// ─── Auth: Supabase Auth (email + password). Access token lives in sessionStorage. ───
const TOKEN_KEY = 'cyberhx_admin_token';
export const getAdminToken = () => sessionStorage.getItem(TOKEN_KEY) || '';

/** Sign-in log (Admin → Team). Fire-and-forget: never slows down or blocks signing in. */
const logSignIn = (body: object, token?: string) => {
  try {
    fetch('/api/staff', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
    }).catch(() => {});
  } catch { /* ignore */ }
};

async function adminSignIn(email: string, password: string): Promise<string> {
  // Through our API: two wrong passwords from one IP lock sign-in from it for an hour (api/staff.ts, action signin).
  const res = await fetch('/api/staff', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'signin', email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    if (res.status !== 429) logSignIn({ action: 'failed', email });
    throw new Error(data.error || 'Invalid email or password.');
  }
  // Confirm this user is on the admins allow-list (server-side check via RLS function)
  const chk = await fetch(`${SUPABASE_URL}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${data.access_token}`, 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (!chk.ok || (await chk.json()) !== true) { logSignIn({ action: 'failed', email }); throw new Error('This account has no admin access. Ask the owner to add you in Admin → Team.'); }
  return data.access_token as string;
}

/* Second step: a 6-digit code from an authenticator app (Supabase Auth MFA, TOTP), through the Auth REST API.
   First sign-in: enroll (scan a QR). Later: challenge + verify. Verifying returns an aal2 access token. */
const authFetch = async (path: string, token: string, init: RequestInit = {}) => {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    ...init,
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.msg || data.message || data.error_description || 'Something went wrong. Try again.');
  return data;
};
type Factor = { id: string; factor_type: string; status: string };
type MfaStep = { token: string; factorId: string; qr?: string; secret?: string };
async function mfaStart(token: string): Promise<MfaStep> {
  const user = await authFetch('user', token);
  const factors: Factor[] = (user.factors || []).filter((f: Factor) => f.factor_type === 'totp');
  const ready = factors.find((f) => f.status === 'verified');
  if (ready) return { token, factorId: ready.id };
  for (const f of factors) await authFetch(`factors/${f.id}`, token, { method: 'DELETE' }).catch(() => {}); // an unfinished setup
  const en = await authFetch('factors', token, { method: 'POST', body: JSON.stringify({ factor_type: 'totp', friendly_name: `CyberHx admin ${Date.now()}`, issuer: 'CyberHx' }) });
  // Draw the QR ourselves from the otpauth:// URI: the SVG Supabase sends is not URL-encoded and Safari won't show it.
  const qr = en.totp?.uri ? await QRCode.toDataURL(en.totp.uri, { margin: 1, width: 360, errorCorrectionLevel: 'M' }) : en.totp?.qr_code;
  return { token, factorId: en.id, qr, secret: en.totp?.secret };
}
async function mfaVerify(step: MfaStep, code: string): Promise<string> {
  const ch = await authFetch(`factors/${step.factorId}/challenge`, step.token, { method: 'POST', body: '{}' });
  const v = await authFetch(`factors/${step.factorId}/verify`, step.token, { method: 'POST', body: JSON.stringify({ challenge_id: ch.id, code }) });
  if (!v.access_token) throw new Error('That code is not right. Check the app and try again.');
  return v.access_token as string;
}

/** Who is signed in and with which team role (owner / hr / campaign / event). */
async function fetchMe(): Promise<{ role: Role | null; email: string }> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/staff_me`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${getAdminToken()}`, 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (res.status === 401) return { role: null, email: '' };
  const d = await res.json().catch(() => ({}));
  return { role: isRole(d?.role) ? d.role : null, email: String(d?.email || '') };
}

// Session expired (JWT lives ~1h) → force re-login
const guard = (res: Response) => {
  if (res.status === 401) { sessionStorage.removeItem(TOKEN_KEY); window.location.reload(); }
  return res;
};

const sbHeaders = () => ({
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${getAdminToken() || SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  Prefer: 'return=representation',
});

async function sbGet(table: string, params: Record<string, string> = {}) {
  const url = new URL(`${SUPABASE_URL}/rest/v1/${table}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = guard(await fetch(url.toString(), { headers: sbHeaders() }));
  return res.json();
}

async function sbRpc(fn: string, body: object) {
  const res = guard(await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: sbHeaders(),
    body: JSON.stringify(body),
  }));
  return { ok: res.ok };
}

async function sbDelete(table: string, id: string) {
  const res = guard(await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
    method: 'DELETE',
    headers: sbHeaders(),
  }));
  return { ok: res.ok };
}

async function sbPatch(table: string, id: string, body: object) {
  const res = guard(await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
    method: 'PATCH',
    headers: sbHeaders(),
    body: JSON.stringify(body),
  }));
  return { ok: res.ok };
}

interface Submission {
  id: string; title: string; excerpt: string; content: string;
  category: string; tags: string[]; author_name: string;
  author_email: string; author_role: string; cover_image: string;
  status: 'pending' | 'approved' | 'rejected';
  submitted_at: string;
  author_bio?: string; author_url?: string; difficulty?: string | null; event_slug?: string | null;
}

interface BlogPost {
  id: string; title: string; slug: string; category: string;
  author_name: string; published_at: string | null; views: number;
  likes: number; featured: boolean; status: string;
}

const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

const STATUS_COLORS = {
  pending:  'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  approved: 'bg-green-500/15 text-green-400 border-green-500/30',
  rejected: 'bg-red-500/15 text-red-400 border-red-500/30',
};

// ─── Login Screen ─────────────────────────────────────────────
const LoginScreen = ({ onLogin, notice = '' }: { onLogin: () => void; notice?: string }) => {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState(notice);
  const [loading, setLoading] = useState(false);

  const [mfa, setMfa] = useState<MfaStep | null>(null);
  const [otp, setOtp] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    try {
      const token = await adminSignIn(email.trim(), pw);
      setMfa(await mfaStart(token));
      setPw('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed.');
    }
    setLoading(false);
  };

  const handleCode = async () => {
    if (!mfa) return;
    if (!/^\d{6}$/.test(otp)) { setError('Enter the 6-digit code from your authenticator app.'); return; }
    setLoading(true);
    try {
      const token = await mfaVerify(mfa, otp);
      sessionStorage.setItem(TOKEN_KEY, token);
      logSignIn({ action: 'login' }, token);
      onLogin();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That code is not right.');
      setOtp('');
    }
    setLoading(false);
  };

  return (
    <div className="ios-admin relative min-h-screen flex items-center justify-center p-4">
      <div className="ios-admin-glow" aria-hidden><i /></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative bg-[#0a0f1a] border border-white/10 rounded-[28px] p-8 w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-white">Sign in</h1>
          <p className="text-gray-500 text-[15px] mt-1">CyberHx team</p>
        </div>
        {mfa ? (
          <div className="space-y-4">
            {mfa.qr ? (
              <>
                <p className="text-[15px] leading-6 text-gray-300">Set up two-step sign-in once. Scan this with Google Authenticator, Microsoft Authenticator or Authy, then enter the 6-digit code it shows.</p>
                <div className="flex justify-center rounded-2xl bg-white p-3"><img src={mfa.qr} alt="QR code for your authenticator app" width={180} height={180} /></div>
                {mfa.secret && <p className="text-center text-xs text-gray-500">Can't scan? Enter this key: <span className="select-all break-all font-mono text-gray-300">{mfa.secret}</span></p>}
              </>
            ) : (
              <p className="text-[15px] leading-6 text-gray-300">Enter the 6-digit code from your authenticator app.</p>
            )}
            <input inputMode="numeric" autoComplete="one-time-code" autoFocus maxLength={6} value={otp}
              onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleCode()} placeholder="000000" aria-label="6-digit code"
              className="w-full bg-[#05080f] border border-white/10 rounded-xl px-4 py-3 text-center text-2xl tracking-[0.4em] text-white placeholder-gray-700 focus:outline-none focus:border-[#a3e635]/50" />
            {error && <p className="text-red-400 text-sm flex items-center gap-1.5"><AlertTriangle size={14} />{error}</p>}
            <button onClick={handleCode} disabled={loading}
              className="w-full py-3 bg-[#a3e635] text-[#05080f] text-[17px] rounded-xl hover:bg-[#bef264] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
              {loading && <Loader2 size={18} className="animate-spin" />}{loading ? 'Checking…' : 'Verify'}
            </button>
            <button type="button" onClick={() => { setMfa(null); setOtp(''); setError(''); }} className="w-full text-sm text-gray-500 hover:text-gray-300">Use a different account</button>
          </div>
        ) : (
        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-xs font-medium mb-1.5 block">Email</label>
            <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
              placeholder="admin@example.com" autoComplete="username"
              className="w-full bg-[#05080f] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#a3e635]/50 transition-colors" />
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium mb-1.5 block">Password</label>
            <input type="password" value={pw} onChange={e => { setPw(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="Enter password" autoComplete="current-password"
              className="w-full bg-[#05080f] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#a3e635]/50 transition-colors" />
          </div>
          {error && <p className="text-red-400 text-sm flex items-center gap-1.5"><AlertTriangle size={14} />{error}</p>}
          <button onClick={handleLogin} disabled={loading}
            className="w-full py-3 bg-[#a3e635] text-[#05080f] text-[17px] rounded-xl hover:bg-[#bef264] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </div>
        )}
      </motion.div>
    </div>
  );
};

// ─── Submission Card ──────────────────────────────────────────
const SubmissionCard = ({ sub, onApprove, onReject, onDelete, loading }: {
  sub: Submission; onApprove: () => void; onReject: () => void;
  onDelete: () => void; loading: string | null;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="bg-[#0a0f1a] border border-white/8 rounded-2xl overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${STATUS_COLORS[sub.status]}`}>
                {sub.status}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/8">{sub.category}</span>
            </div>
            <h3 className="text-white font-semibold text-base leading-tight">{sub.title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
          <span className="flex items-center gap-1"><Users size={13} />{sub.author_name}</span>
          <span>•</span>
          <span>{sub.author_role}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock size={13} />{fmtDate(sub.submitted_at)}</span>
        </div>

        <p className="text-gray-400 text-sm line-clamp-2 mb-4">{sub.excerpt}</p>

        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 bg-[#05080f] rounded-xl p-4 border border-white/5">
            <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">{sub.content}</p>
            {sub.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {sub.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-[#a3e635]/10 text-[#a3e635] border border-[#a3e635]/20">#{t}</span>)}
              </div>
            )}
            {sub.author_email && (
              <p className="text-gray-500 text-xs mt-3">📧 {sub.author_email}</p>
            )}
            {(sub.author_bio || sub.author_url || sub.difficulty || sub.event_slug) && (
              <div className="mt-2 space-y-1 text-xs text-gray-500">
                {sub.author_bio && <p>Bio: {sub.author_bio}</p>}
                {sub.author_url && <p>Link: <a href={sub.author_url} target="_blank" rel="noopener noreferrer nofollow" className="text-[#0A84FF] hover:underline">{sub.author_url}</a></p>}
                {sub.difficulty && <p>Difficulty: {sub.difficulty}</p>}
                {sub.event_slug && <p>Event: {sub.event_slug}</p>}
              </div>
            )}
          </motion.div>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          {sub.status === 'pending' && (
            <>
              <button onClick={onApprove} disabled={!!loading}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-colors text-sm font-medium disabled:opacity-50">
                {loading === 'approve' ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                Approve & Publish
              </button>
              <button onClick={onReject} disabled={!!loading}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 transition-colors text-sm font-medium disabled:opacity-50">
                {loading === 'reject' ? <Loader2 size={14} className="animate-spin" /> : <XCircle size={14} />}
                Reject
              </button>
            </>
          )}
          <button onClick={() => setExpanded(e => !e)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/8 transition-colors text-sm">
            {expanded ? <><ChevronUp size={14} />Less</> : <><ChevronDown size={14} />Read Full</>}
          </button>
          <button onClick={onDelete} disabled={!!loading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors text-sm ml-auto">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};


// ─── Main Admin Panel ─────────────────────────────────────────
const AdminPage: React.FC = () => {
  const [authed, setAuthed] = useState(() => !!getAdminToken());
  const [tab, setTab] = useState<TabId>('inbox');
  const [me, setMe] = useState<{ role: Role; email: string } | null>(null);
  const [meErr, setMeErr] = useState('');
  const [newCounts, setNewCounts] = useState({ inbox: 0, santa: 0, applications: 0, ctf: 0 });
  const [prefill, setPrefill] = useState<MeetingPrefill | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<Record<string, string | null>>({});
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, published: 0 });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const allowed = me ? ROLES[me.role].tabs : [];
  const canBlog = allowed.includes('submissions');

  // Ends the session on Supabase too (all devices), so a copied token stops working right away.
  const logout = () => {
    const t = getAdminToken();
    if (t) fetch(`${SUPABASE_URL}/auth/v1/logout?scope=global`, { method: 'POST', headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${t}` } }).catch(() => undefined);
    sessionStorage.removeItem(TOKEN_KEY); setMe(null); setAuthed(false);
  };

  const loadData = async () => {
    if (!canBlog) { setLoading(false); return; }
    setLoading(true);
    try {
      const [subs, ps] = await Promise.all([
        sbGet('article_submissions', { select: '*', order: 'submitted_at.desc' }),
        sbGet('blog_posts', { select: 'id,title,slug,category,author_name,published_at,views,likes,featured,status', order: 'published_at.desc', limit: '50' }),
      ]);
      if (Array.isArray(subs)) {
        setSubmissions(subs);
        setStats({
          total: subs.length,
          pending: subs.filter((s: Submission) => s.status === 'pending').length,
          approved: subs.filter((s: Submission) => s.status === 'approved').length,
          published: Array.isArray(ps) ? ps.length : 0,
        });
      }
      if (Array.isArray(ps)) setPosts(ps);
    } catch (e) { showToast('Failed to load data'); }
    finally { setLoading(false); }
  };

  const loadCounts = async () => {
    const has = (t: TabId) => allowed.includes(t);
    const [inbox, santa, applications, ctf] = await Promise.all([
      has('inbox') ? sbCount('form_submissions', { status: 'eq.new', ...NOT_SANTA }) : 0,
      has('santa') ? sbCount('form_submissions', { status: 'eq.new', ...ONLY_SANTA }) : 0,
      has('applications') ? sbCount('job_applications', { status: 'eq.new' }) : 0,
      has('ctf') ? sbCount('ctf_requests', { status: 'eq.new' }) : 0,
    ]);
    setNewCounts({ inbox, santa, applications, ctf });
  };

  const goSchedule = (name: string, email: string, kind: MeetingKind) => {
    if (!allowed.includes('meetings')) return;
    setPrefill({ name, email, kind, nonce: Date.now() });
    setTab('meetings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // After login: find out the role, then open the first tab that role can use.
  useEffect(() => {
    if (!authed) return;
    let live = true;
    fetchMe().then((m) => {
      if (!live) return;
      if (!m.role) { setMeErr('This account has no admin access any more. Ask the owner to add you in Admin → Team.'); logout(); return; }
      setMe({ role: m.role, email: m.email });
      setTab((t) => (ROLES[m.role!].tabs.includes(t) ? t : ROLES[m.role!].tabs[0]));
    }).catch(() => live && setMeErr('Could not check your access. Refresh the page.'));
    return () => { live = false; };
  }, [authed]);

  useEffect(() => { if (me) { loadData(); loadCounts(); } }, [me]);

  const handleApprove = async (id: string) => {
    setActionLoading(a => ({ ...a, [id]: 'approve' }));
    const { ok } = await sbRpc('approve_submission', { sub_id: id });
    if (ok) { showToast('✅ Article published!'); loadData(); }
    else showToast('❌ Failed to approve');
    setActionLoading(a => ({ ...a, [id]: null }));
  };

  const handleReject = async (id: string) => {
    setActionLoading(a => ({ ...a, [id]: 'reject' }));
    const { ok } = await sbRpc('reject_submission', { sub_id: id });
    if (ok) { showToast('Article rejected'); loadData(); }
    else showToast('❌ Failed to reject');
    setActionLoading(a => ({ ...a, [id]: null }));
  };

  const handleDeleteSub = async (id: string) => {
    if (!confirm('Delete this submission?')) return;
    setActionLoading(a => ({ ...a, [id]: 'delete' }));
    const { ok } = await sbDelete('article_submissions', id);
    if (ok) { showToast('Deleted'); loadData(); }
    setActionLoading(a => ({ ...a, [id]: null }));
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Delete this published post? This cannot be undone.')) return;
    const { ok } = await sbDelete('blog_posts', id);
    if (ok) { showToast('Post deleted'); loadData(); }
  };

  const handleToggleFeatured = async (post: BlogPost) => {
    const { ok } = await sbPatch('blog_posts', post.id, { featured: !post.featured });
    if (ok) { showToast(post.featured ? 'Removed from featured' : '⭐ Added to featured'); loadData(); }
  };

  const filteredSubs = submissions.filter(s => {
    const matchStatus = filterStatus === 'all' || s.status === filterStatus;
    const matchSearch = !search || s.title.toLowerCase().includes(search.toLowerCase()) || s.author_name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  if (!authed) return <LoginScreen onLogin={() => { setMeErr(''); setAuthed(true); }} notice={meErr} />;
  if (!me) {
    return (
      <div className="ios-admin min-h-screen flex items-center justify-center" role="status" aria-live="polite">
        {meErr ? <p className="text-red-400 text-sm">{meErr}</p> : <Loader2 size={32} className="text-[#a3e635] animate-spin" aria-label="Loading" />}
      </div>
    );
  }
  const go = (t: TabId) => (allowed.includes(t) ? t : null);

  return (
    <div className="ios-admin relative min-h-screen pt-14 sm:pt-16">
      <div className="ios-admin-glow" aria-hidden><i /></div>
      <Seo title="Admin · CyberHx" description="CyberHx admin." path="/admin" noindex />
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#0a0f1a] border border-white/10 text-white px-5 py-2.5 rounded-full text-[14px] z-50">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-[1] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 gap-3">
          <div>
            <h1 className="text-[22px] sm:text-[26px] leading-none font-semibold tracking-[-0.02em] text-white">Admin</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-gray-500">
              <span className="truncate max-w-[60vw] sm:max-w-none">{me.email || 'staff'}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11.5px] font-medium text-gray-300">{ROLES[me.role].label}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            {me.role !== 'outreach' && allowed.length > 1 && (
              <button onClick={() => { loadData(); loadCounts(); }} className="px-3 py-2 rounded-full text-[15px] text-[#0A84FF] hover:bg-white/5 transition-colors">
                Refresh
              </button>
            )}
            <button onClick={logout} className="px-3 py-2 rounded-full text-[15px] text-[#FF453A] hover:bg-white/5 transition-colors whitespace-nowrap">
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats (blog roles only) */}
        {canBlog && (tab === 'submissions' || tab === 'posts') && <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Submissions', value: stats.total, tint: '#0A84FF', icon: <Newspaper size={16} /> },
            { label: 'Pending review', value: stats.pending, tint: '#FF9F0A', icon: <Clock size={16} /> },
            { label: 'Approved', value: stats.approved, tint: '#30D158', icon: <CheckCircle size={16} /> },
            { label: 'Published', value: stats.published, tint: '#BF5AF2', icon: <TrendingUp size={16} /> },
          ].map(s => (
            <div key={s.label} className="bg-[#0a0f1a] border border-white/8 rounded-2xl p-4 flex items-center gap-3 sm:block">
              <span aria-hidden className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: s.tint }}>{s.icon}</span>
              <span className="block">
                <p className="sm:mt-3 text-[26px] font-semibold leading-none tabular-nums text-white">{s.value}</p>
                <p className="mt-1 text-[12.5px] text-gray-500">{s.label}</p>
              </span>
            </div>
          ))}
        </div>}

        {/* Tabs: only the ones this role can use */}
        <div role="tablist" aria-label="Admin sections"
          className={`${allowed.length < 2 ? 'hidden' : 'flex'} ios-noscroll sticky top-[70px] sm:top-[86px] z-30 mb-6 w-fit max-w-full gap-0.5 overflow-x-auto rounded-[14px] border border-white/[0.08] bg-[#1c1c1e]/70 p-[3px] backdrop-blur-2xl`}>
          {([
            { id: 'inbox', label: 'Inbox', badge: newCounts.inbox },
            { id: 'santa', label: 'Santa wishes', badge: newCounts.santa },
            { id: 'feedback', label: 'Feedback', badge: 0 },
            { id: 'submissions', label: 'Blog submissions', badge: stats.pending },
            { id: 'posts', label: 'Published Posts', badge: 0 },
            { id: 'meetings', label: 'Meetings', badge: 0 },
            { id: 'applications', label: 'Applications', badge: newCounts.applications },
            { id: 'ctf', label: 'CTF Requests', badge: newCounts.ctf },
            { id: 'registrations', label: 'Registrations', badge: 0 },
            { id: 'leaderboard', label: 'Leaderboard', badge: 0 },
            { id: 'payments', label: 'Payments', badge: 0 },
            { id: 'availability', label: me?.role === 'outreach' ? 'Call hours' : 'Availability', badge: 0 },
            { id: 'emails', label: 'Emails', badge: 0 },
            { id: 'vouchers', label: 'Vouchers', badge: 0 },
            { id: 'campaigns', label: 'Campaigns', badge: 0 },
            { id: 'subscribers', label: 'Subscribers', badge: 0 },
            { id: 'outreach', label: 'Outreach', badge: 0 },
            { id: 'contacts', label: 'Contacts', badge: 0 },
            { id: 'team', label: 'Team', badge: 0 },
          ] as { id: TabId; label: string; badge: number }[]).filter(t => allowed.includes(t.id)).sort((a, b) => allowed.indexOf(a.id) - allowed.indexOf(b.id)).map(t => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`shrink-0 px-3.5 sm:px-4 py-1.5 rounded-[11px] text-[13.5px] font-medium whitespace-nowrap flex items-center gap-1.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF]/80 ${tab === t.id ? 'bg-white/[0.16] text-white shadow-[0_2px_8px_rgba(0,0,0,.35),inset_0_0.5px_0_rgba(255,255,255,.25)]' : 'text-white/55 hover:text-white/85'}`}>
              {t.label}
              {t.badge > 0 && (
                <span className="text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center bg-[#FF453A] text-white">{t.badge}</span>
              )}
            </button>
          ))}
        </div>

        {go(tab) === 'submissions' && (
          <div>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search submissions…"
                  className="w-full bg-[#0a0f1a] border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#a3e635]/40" />
              </div>
              <div className="flex gap-2">
                {(['all', 'pending', 'approved', 'rejected'] as const).map(s => (
                  <button key={s} onClick={() => setFilterStatus(s)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-all capitalize border ${filterStatus === s ? 'bg-[#a3e635] text-[#05080f] border-[#a3e635]' : 'bg-[#0a0f1a] border-white/8 text-gray-400 hover:text-white'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24"><Loader2 size={32} className="text-[#a3e635] animate-spin" /></div>
            ) : filteredSubs.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                <CheckCircle size={48} className="mx-auto mb-4 text-gray-700" />
                <p className="font-medium">No {filterStatus !== 'all' ? filterStatus : ''} submissions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSubs.map(sub => (
                  <SubmissionCard key={sub.id} sub={sub}
                    onApprove={() => handleApprove(sub.id)}
                    onReject={() => handleReject(sub.id)}
                    onDelete={() => handleDeleteSub(sub.id)}
                    loading={actionLoading[sub.id] ?? null} />
                ))}
              </div>
            )}
          </div>
        )}

        {go(tab) === 'meetings' && <MeetingsPanel prefill={prefill} />}
        {go(tab) === 'inbox' && <InboxPanel key="inbox" onSchedule={goSchedule} onChanged={loadCounts} />}
        {go(tab) === 'santa' && <SantaPanel key="santa" onSchedule={goSchedule} onChanged={loadCounts} />}
        {go(tab) === 'feedback' && <FeedbackPanel />}
        {go(tab) === 'applications' && <ApplicationsPanel onSchedule={goSchedule} onChanged={loadCounts} />}
        {go(tab) === 'ctf' && <CtfRequestsPanel onSchedule={goSchedule} onChanged={loadCounts} />}
        {go(tab) === 'availability' && (me.role === 'outreach' ? <AvailabilityPanel row={2} /> : <AvailabilityPanel canSwitch={me.role === 'owner'} />)}
        {go(tab) === 'registrations' && <RegistrationsPanel />}
        {go(tab) === 'leaderboard' && <LeaderboardPanel />}
        {go(tab) === 'emails' && <EmailsPanel />}
        {go(tab) === 'vouchers' && <VouchersPanel />}
        {go(tab) === 'campaigns' && <CampaignsPanel />}
        {go(tab) === 'subscribers' && <SubscribersPanel />}

        {go(tab) === 'team' && <TeamPanel />}
        {go(tab) === 'payments' && <PaymentsPanel />}
        {go(tab) === 'outreach' && <OutreachPanel role={me.role} />}
        {go(tab) === 'contacts' && <ContactsPanel role={me.role} />}

        {go(tab) === 'posts' && (
          <div>
            {loading ? (
              <div className="flex items-center justify-center py-24"><Loader2 size={32} className="text-[#a3e635] animate-spin" /></div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
                  <p className="text-sm text-gray-400">Write, edit and publish posts. Images upload as you paste or drop them.</p>
                  <Link to="/blog/write" className="inline-flex items-center gap-2 rounded-xl bg-[#c6f135] px-4 py-2 text-sm font-semibold text-[#060a16] transition hover:bg-[#d4f75a]">
                    + New post
                  </Link>
                </div>
                {posts.length === 0 && <p className="py-10 text-center text-sm text-gray-500">No posts yet. Click "New post" to write the first one.</p>}
                {posts.map(post => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-[#0a0f1a] border border-white/8 rounded-2xl p-4 flex items-center gap-4 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${post.status === 'published' ? 'bg-green-500/15 text-green-400 border-green-500/30' : 'bg-white/5 text-gray-400 border-white/10'}`}>{post.status || 'published'}</span>
                        <span className="text-xs text-gray-600">{post.category}</span>
                        {post.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/30">⭐ Featured</span>}
                      </div>
                      <h3 className="text-white font-medium text-sm truncate">{post.title}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{post.author_name} · {post.published_at ? fmtDate(post.published_at) : 'Not published yet'}</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 flex-shrink-0">
                      <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link to={`/blog/edit/${post.id}`}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all border bg-white/5 text-gray-300 border-white/8 hover:text-white hover:border-white/20">
                        Edit
                      </Link>
                      {post.status === 'published' && (
                        <Link to={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all border bg-white/5 text-gray-300 border-white/8 hover:text-white hover:border-white/20">
                          View
                        </Link>
                      )}
                      <button onClick={() => handleToggleFeatured(post)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${post.featured ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/25' : 'bg-white/5 text-gray-400 border-white/8 hover:text-yellow-400'}`}>
                        {post.featured ? 'Unfeature' : '⭐ Feature'}
                      </button>
                      <button onClick={() => handleDeletePost(post.id)}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
