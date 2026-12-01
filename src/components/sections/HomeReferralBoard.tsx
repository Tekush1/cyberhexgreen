import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { flagUrl } from '../../data/countries';
import { COMMUNITY, COMMUNITY_COUNTRIES } from '../../data/communityStats';
import { countryCode } from '../events/BoardingPass';

/* Home, under "REGISTER NOW.": the live referral leaderboard (top 3 referrers, from public.leaderboard_auto),
   with the community's size and flags. Inline colours: a white card in both site themes, like the leaderboard page. */

type Ref = { id: string; kind: string; name: string; institution: string; country: string; all_time: number };
const EVENT = 'beyond-the-earth';
const PLACES = [
  { label: '1st', bg: '#fbefcf', fg: '#8a6110' },
  { label: '2nd', bg: '#eceef2', fg: '#4a4f57' },
  { label: '3rd', bg: '#f6e3d3', fg: '#8a4b1c' },
];
const F = "Inter, 'Archivo', system-ui, sans-serif";

export const HomeReferralBoard = () => {
  const [top, setTop] = useState<Ref[] | null>(null);
  useEffect(() => {
    supabase.rpc('leaderboard_auto', { p_event: EVENT }).then(({ data }) => {
      const people = ((data as { people?: Ref[] } | null)?.people || []).filter((p) => p.kind === 'student');
      setTop(people.sort((a, b) => b.all_time - a.all_time || a.name.localeCompare(b.name)).slice(0, 3));
    });
  }, []);

  return (
    <section aria-labelledby="hrb-h" style={{ padding: '0 0 72px', fontFamily: F }} className="bg-[#070b15]">
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ borderRadius: 28, background: '#ffffff', color: '#1d1d1f', border: '1px solid #ececf0', boxShadow: '0 30px 70px -40px rgba(0,0,0,.35)', padding: 'clamp(22px, 4vw, 40px)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#3f6212' }}>Referral leaderboard · live</p>
              <h2 id="hrb-h" style={{ margin: '6px 0 0', fontSize: 'clamp(28px, 4vw, 46px)', lineHeight: 1.04, letterSpacing: '-0.04em', fontWeight: 800 }}>Who's bringing the most teams?</h2>
            </div>
            <Link to={`/${EVENT}/leaderboard`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 50, padding: '0 22px', borderRadius: 999, background: '#111317', color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>
              See the leaderboard <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          {top && top.length > 0 ? (
            <ol style={{ listStyle: 'none', margin: '24px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 12 }}>
              {top.map((p, i) => {
                const code = countryCode(p.country);
                return (
                  <li key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 18, background: '#f5f5f7', minWidth: 0 }}>
                    <span style={{ padding: '3px 10px', borderRadius: 999, background: PLACES[i].bg, color: PLACES[i].fg, fontSize: 12.5, fontWeight: 700, flex: 'none' }}>{PLACES[i].label}</span>
                    <span style={{ minWidth: 0, flex: 1 }}>
                      <b style={{ display: 'block', fontSize: 15.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</b>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: '#6e6e73', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {code && <img src={flagUrl(code)} alt="" width={16} height={11} style={{ borderRadius: 2, flex: 'none' }} />}{p.institution || p.country}
                      </span>
                    </span>
                    <span style={{ textAlign: 'right', flex: 'none' }}><b style={{ display: 'block', fontSize: 24, lineHeight: 1, fontWeight: 800 }}>{p.all_time}</b><span style={{ fontSize: 12, color: '#6e6e73' }}>teams</span></span>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, padding: '18px 20px', borderRadius: 18, background: '#f5f5f7' }}>
              <span aria-hidden style={{ width: 46, height: 46, borderRadius: 14, display: 'grid', placeItems: 'center', background: '#fbefcf', color: '#8a6110', fontWeight: 800, fontSize: 16, flex: 'none' }}>#1</span>
              <p style={{ margin: 0, flex: '1 1 260px', fontSize: 15.5, lineHeight: 1.5 }}>
                <b>The #1 spot is open.</b> Register your team, share your referral link, and every team that joins through it puts you higher on the board.
              </p>
              <Link to={`/${EVENT}?registrationform`} style={{ color: '#1d1d1f', fontWeight: 700, fontSize: 15, textDecoration: 'none', whiteSpace: 'nowrap' }}>Get your link →</Link>
            </div>
          )}

          <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 22px', paddingTop: 20, borderTop: '1px solid #ececf0' }}>
            <p style={{ margin: 0, fontSize: 15, color: '#3a3a3c' }}>
              <b style={{ color: '#1d1d1f' }}>8,300+ hackers</b> from <b style={{ color: '#1d1d1f' }}>{COMMUNITY.countries} countries</b> have played CyberHx CTFs
            </p>
            <div aria-hidden style={{ flex: '1 1 240px', minWidth: 0, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)', maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)' }}>
              <div className="hrb-flags" style={{ display: 'flex', gap: 8, width: 'max-content' }}>
                {[...COMMUNITY_COUNTRIES, ...COMMUNITY_COUNTRIES].map((c, i) => (
                  <img key={`${c.code}${i}`} src={flagUrl(c.code)} alt="" width={30} height={21} loading="lazy" style={{ width: 30, height: 21, objectFit: 'cover', borderRadius: 4, boxShadow: '0 0 0 1px rgba(0,0,0,.08)' }} />
                ))}
              </div>
            </div>
          </div>
          <style>{'@keyframes hrbScroll{to{transform:translateX(-50%)}}.hrb-flags{animation:hrbScroll 90s linear infinite}@media (prefers-reduced-motion: reduce){.hrb-flags{animation:none}}'}</style>
        </div>
      </div>
    </section>
  );
};
