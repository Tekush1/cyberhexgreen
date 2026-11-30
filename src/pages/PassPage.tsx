import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Loader2, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { eventBySlug } from '../data/events';
import { Seo } from '../features/seo/Seo';
import { BoardingPassModal, type PassInfo } from '../components/events/BoardingPass';
import NotFoundPage from './NotFoundPage';

/* cyberhx.com/<event>/pass?code=CODE : a team's boarding pass, any time after registering.
   Linked from the confirmation email and remembered in the browser that registered.
   Uses the same public check as the QR (public.pass_verify), so it shows only what a pass shows. */

const PassPage = () => {
  const { eventSlug = '' } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const event = eventBySlug(eventSlug);
  const code = (params.get('code') || params.get('id')?.split('-').pop() || '').trim().toUpperCase().slice(0, 20);
  const [info, setInfo] = useState<PassInfo | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'bad'>('loading');

  useEffect(() => {
    if (!code || !event) { setState('bad'); return; }
    supabase.rpc('pass_verify', { p_event: eventSlug, p_code: code }).then(({ data }) => {
      const r = Array.isArray(data) ? data[0] : null;
      if (!r) { setState('bad'); return; }
      const players: string[] = (r.players || []).filter(Boolean);
      const wanted = (params.get('n') || '').trim().toLowerCase();
      const name = players.find((p) => p.toLowerCase() === wanted) || r.captain_name;
      setInfo({ slug: eventSlug, team: r.team_name, code, name, country: r.country, players: players.filter((p) => p !== name), date: event.date });
      setState('ok');
    });
  }, [eventSlug, code, event, params]);

  if (!event) return <NotFoundPage />;
  return (
    <div style={{ minHeight: '100vh', background: '#fff', color: '#1d1d1f', padding: '140px 18px 80px', fontFamily: "Inter, 'Archivo', system-ui, sans-serif" }}>
      <Seo title={`Boarding pass · ${event.title} | CyberHx`} description={`Your ${event.title} mission boarding pass.`} path={`/${eventSlug}/pass`} noindex />
      {state === 'loading' && <p style={{ display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center', color: '#6e6e73' }}><Loader2 size={20} className="animate-spin" aria-hidden />Loading your pass…</p>}
      {state === 'bad' && (
        <div style={{ maxWidth: 460, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 60, height: 60, borderRadius: '50%', display: 'grid', placeItems: 'center', background: '#fff1f0', color: '#d70015' }}><ShieldAlert size={28} aria-hidden /></span>
          <h1 style={{ margin: 0, fontSize: 28, letterSpacing: '-.03em', fontWeight: 800 }}>We couldn't find this pass.</h1>
          <p style={{ margin: 0, color: '#6e6e73', lineHeight: 1.55 }}>Open the link in your registration email, or reply to that email and we'll send it again.</p>
          <Link to={`/${eventSlug}?registrationform`} style={{ marginTop: 10, display: 'inline-flex', gap: 8, alignItems: 'center', height: 50, padding: '0 22px', borderRadius: 14, background: '#111317', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>Register a team<ArrowRight size={17} aria-hidden /></Link>
        </div>
      )}
      {state === 'ok' && info && <BoardingPassModal info={info} onClose={() => navigate(`/events/${eventSlug}`)} />}
    </div>
  );
};

export default PassPage;
