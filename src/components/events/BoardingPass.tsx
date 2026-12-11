import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { ArrowUpRight, Check, Copy, Download, Loader2, MessagesSquare, QrCode, Share2, X } from 'lucide-react';
import { DISCORD_URL } from '../../data/community';
import { COUNTRIES, flagUrl } from '../../data/countries';
import { EVENT_COUNTRIES } from '../../data/eventCountries';
import { alpha3 } from '../../data/alpha3';
import { supabase } from '../../lib/supabase';

/* The personal "Mission Boarding Pass" shown right after a team registers.
   Drawn on a canvas over /events/bte-pass-template.jpg (1254 x 1254) so people can save it and post it.
   The QR opens cyberhx.com/<event>/verify, which checks the pass against the database (supabase/boarding_pass.sql). */

const SITE = 'https://cyberhx.com';
export const PASS_TAGS = ['cyberhx', 'nulloriginctf', 'beyondtheearth', 'cyberhxspacechallenge2027'];
const FONT = 'Archivo, Inter, system-ui, sans-serif';

export type PassInfo = { slug: string; team: string; code: string; name: string; country: string; players: string[]; date: string; teamNo?: number | null };
/** Flight number from the team's registration number: team 7 flies HX-0007. */
export const flightNo = (n?: number | null) => (n ? `HX-${String(n).padStart(4, '0')}` : 'HX-0000');

export const countryCode = (name: string) => {
  const n = (name || '').trim().toLowerCase();
  return (EVENT_COUNTRIES.find((c) => c.name.toLowerCase() === n) || COUNTRIES.find((c) => c.name.toLowerCase() === n))?.code || '';
};
/** Team code from a mission ID: BTE27-IND-KALI-PUW -> KALI-PUW (team codes can contain a hyphen). */
export const codeFromMissionId = (id: string) => { const parts = (id || '').trim().toUpperCase().split('-'); return parts.length > 2 && /^BTE\d+$/.test(parts[0]) ? parts.slice(2).join('-') : parts.join('-'); };
export const missionId = (country: string, code: string) => `BTE27-${alpha3(countryCode(country)) || 'INT'}-${code}`;
export const verifyUrl = (slug: string, id: string, name: string) => `${SITE}/${slug}/verify?id=${encodeURIComponent(id)}&n=${encodeURIComponent(name)}`;
export const refUrl = (slug: string, code: string) => `${SITE}/${slug}?registrationform&ref=${encodeURIComponent(code)}`;

export const passCaption = (team: string, link: string) =>
  `I'm on board for Null Origin: Beyond the Earth 2027 🚀\n`
  + `CyberHx's International Cybersecurity Space Challenge. ${team} is registered, and this is my mission boarding pass.\n\n`
  + `Register your team with my link 👇\n${link}\n\n`
  + PASS_TAGS.map((t) => `#${t}`).join(' ');

const loadImg = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
  const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = src;
});

/** Text with letter spacing, left-aligned or centred. */
const spaced = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number, center = false) => {
  const widths = [...text].map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
  let cx = center ? x - total / 2 : x;
  [...text].forEach((ch, i) => { ctx.fillText(ch, cx, y); cx += widths[i] + gap; });
};
/** Largest font size (<= max) at which text fits in width. */
const fit = (ctx: CanvasRenderingContext2D, text: string, weight: number, max: number, width: number) => {
  let s = max;
  for (; s > 12; s--) { ctx.font = `${weight} ${s}px ${FONT}`; if (ctx.measureText(text).width <= width) break; }
  return s;
};

export async function drawPass(canvas: HTMLCanvasElement, p: PassInfo) {
  const W = 1254;
  canvas.width = W; canvas.height = W;
  const ctx = canvas.getContext('2d')!;
  try { await Promise.all([document.fonts.load(`800 40px Archivo`), document.fonts.load(`700 20px Archivo`)]); } catch { /* system font */ }
  const id = missionId(p.country, p.code);
  const iso2 = countryCode(p.country);
  const [bg, qr, flag] = await Promise.all([
    loadImg('/events/bte-pass-template.jpg'),
    QRCode.toDataURL(verifyUrl(p.slug, id, p.name), { margin: 0, width: 340, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } }).then(loadImg),
    flagUrl(iso2) ? loadImg(flagUrl(iso2)).catch(() => null) : Promise.resolve(null),
  ]);
  ctx.drawImage(bg, 0, 0, W, W);
  ctx.fillStyle = '#000'; ctx.textBaseline = 'alphabetic';

  // Origin: IND + flag, country name under it
  const a3 = alpha3(iso2) || 'INT';
  // Code + flag must end before the flight path (x ~ 355): shrink the code for wide ones like "BEN".
  let cs = 66;
  for (; cs > 40; cs--) { ctx.font = `800 ${cs}px ${FONT}`; if (126 + ctx.measureText(a3).width + 12 + 66 <= 350) break; }
  ctx.fillText(a3, 126, 743);
  const aw = ctx.measureText(a3).width;
  if (flag) {
    const fx = 126 + aw + 12, fh = 44, fw = 66;
    ctx.save(); ctx.beginPath(); ctx.roundRect(fx, 699, fw, fh, 5); ctx.clip(); ctx.drawImage(flag, fx, 699, fw, fh); ctx.restore();
  }
  const cname = (p.country || 'International').toUpperCase();
  ctx.font = `700 ${fit(ctx, cname, 700, 18, 190)}px ${FONT}`;
  spaced(ctx, cname, 128, 776, cname.length > 10 ? 2 : 5);

  // Flight / name / team / date
  const val = (text: string, x: number, width: number) => {
    const t = text.toUpperCase();
    ctx.font = `800 ${fit(ctx, t, 800, 23, width)}px ${FONT}`;
    ctx.fillText(t, x, 870, width);
  };
  val(flightNo(p.teamNo), 121, 115);
  val(p.name, 274, 196);
  val(p.team, 512, 126);
  val(p.date, 676, 196);

  // QR + mission id
  ctx.drawImage(qr, 966, 648, 156, 156);
  ctx.beginPath(); ctx.roundRect(925, 843, 244, 44, 22); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = `800 ${fit(ctx, id, 800, 21, 212)}px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText(id, 1047, 873); ctx.textAlign = 'left';
}

const toBlob = (c: HTMLCanvasElement) => new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'));

/** People took the QR for a private ticket and didn't post their pass. A one-time note says it is made to be shared.
    What it promises matches the verify page: public.pass_verify returns no email or phone number. */
const QR_NOTE_KEY = 'cyberhx-qr-note-seen';

export const BoardingPassModal = ({ info, onClose, onAttending }: { info: PassInfo; onClose: () => void; onAttending?: () => void }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState(info.name);
  const [src, setSrc] = useState('');
  const [busy, setBusy] = useState(true);
  const [toast, setToast] = useState('');
  const link = refUrl(info.slug, info.code);
  const caption = useMemo(() => passCaption(info.team, link), [info.team, link]);
  const players = useMemo(() => [...new Set([info.name, ...info.players].map((s) => s.trim()).filter(Boolean))], [info.name, info.players]);
  const file = `${info.team.replace(/[^\w-]+/g, '-')}-boarding-pass.png`;

  // The team's own flight number (registration order), read once.
  const [teamNo, setTeamNo] = useState<number | null | undefined>(info.teamNo);
  useEffect(() => {
    if (teamNo !== undefined) return;
    supabase.rpc('pass_team_no', { p_event: info.slug, p_code: info.code }).then(({ data }) => setTeamNo(typeof data === 'number' ? data : null));
  }, [info.slug, info.code, teamNo]);

  useEffect(() => {
    if (teamNo === undefined) return;
    let live = true;
    setBusy(true);
    const c = canvas.current!;
    drawPass(c, { ...info, name, teamNo }).then(() => { if (live) { setSrc(c.toDataURL('image/png')); setBusy(false); } }).catch(() => setBusy(false));
    return () => { live = false; };
  }, [info, name, teamNo]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    const o = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o; };
  }, [onClose]);

  // The QR note: once per browser, shortly after the pass is drawn, until "Got it".
  const [qrNote, setQrNote] = useState(false);
  useEffect(() => {
    if (!src) return;
    let seen = false;
    try { seen = localStorage.getItem(QR_NOTE_KEY) === '1'; } catch { /* storage blocked: show it */ }
    if (seen) return;
    const t = window.setTimeout(() => setQrNote(true), 700);
    return () => window.clearTimeout(t);
  }, [src]);
  const closeQrNote = () => { setQrNote(false); try { localStorage.setItem(QR_NOTE_KEY, '1'); } catch { /* storage blocked */ } };

  const flash = (m: string) => { setToast(m); window.setTimeout(() => setToast(''), 2600); };
  const copyCaption = async (msg = 'Caption copied') => { try { await navigator.clipboard.writeText(caption); flash(msg); } catch { /* blocked */ } };
  const download = () => { const a = document.createElement('a'); a.href = src; a.download = file; a.click(); };
  const share = async () => {
    const blob = canvas.current && await toBlob(canvas.current);
    const f = blob ? new File([blob], file, { type: 'image/png' }) : null;
    await copyCaption('Caption copied. Paste it when you post.');
    if (f && navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f], text: caption }); return; } catch { return; }
    }
    download();
  };
  const instagram = async () => {
    const blob = canvas.current && await toBlob(canvas.current);
    const f = blob ? new File([blob], file, { type: 'image/png' }) : null;
    await copyCaption('Caption copied. Pick Instagram and paste it.');
    if (f && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch { /* closed */ } return; }
    download(); flash('Pass saved and caption copied. Post it on Instagram.');
  };
  const xText = `I'm on board for Null Origin: Beyond the Earth 2027 🚀 CyberHx's International Cybersecurity Space Challenge. Register your team with my link:`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xText)}&url=${encodeURIComponent(link)}&hashtags=${PASS_TAGS.join(',')}`;
  const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  const withPass = (url: string) => () => { download(); copyCaption('Pass saved. Attach it to your post.'); window.open(url, '_blank', 'noopener'); };

  return (
    <div className="bp-scrim" role="dialog" aria-modal="true" aria-label="Your mission boarding pass" onClick={onClose}>
      <style>{CSS}</style>
      <div className="bp-sheet" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="bp-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <div className="bp-art">
          <canvas ref={canvas} hidden />
          {src ? <img src={src} alt={`Mission boarding pass for ${name}, team ${info.team}`} /> : <div className="bp-ph"><Loader2 size={26} className="animate-spin" aria-hidden /></div>}
          {busy && src && <div className="bp-redraw"><Loader2 size={20} className="animate-spin" aria-hidden /></div>}
        </div>
        <div className="bp-side">
          <p className="bp-eyebrow">Mission boarding pass</p>
          <h2>You're cleared for launch.</h2>
          <p className="bp-lead">This is your pass for Null Origin: Beyond the Earth 2027. Its QR code proves you're registered. Post it and bring your friends in with your link.</p>

          {players.length > 1 && (
            <label className="bp-field">Name on the pass
              <select value={name} onChange={(e) => setName(e.target.value)}>{players.map((p) => <option key={p}>{p}</option>)}</select>
            </label>
          )}

          <div className="bp-primary">
            <button type="button" className="bp-btn dark" onClick={share} disabled={!src}><Share2 size={17} aria-hidden />Share pass</button>
            <button type="button" className="bp-btn" onClick={download} disabled={!src}><Download size={17} aria-hidden />Download</button>
          </div>

          <div className="bp-socials">
            <button type="button" className="ig" onClick={instagram} disabled={!src}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.1 1.1 0 1 0 0 2.3 1.1 1.1 0 0 0 0-2.3Z" /></svg>Instagram</button>
            <button type="button" className="xx" onClick={withPass(xUrl)} disabled={!src}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" /></svg>X</button>
            <button type="button" className="li" onClick={withPass(liUrl)} disabled={!src}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.7 13 12.7 14.3V19h-3V9.5h2.8v1.3h.1c.4-.7 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.6V19Z" /></svg>LinkedIn</button>
            <a href={waUrl} className="wa" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7-2.8-1.2-4.5-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4Z" /></svg>WhatsApp</a>
          </div>

          {onAttending && (
            <button type="button" className="bp-attend" onClick={onAttending}>
              <img src="/events/attend-thumb.webp" alt="" width={52} height={52} />
              <span><b>Make your "I'm attending" photo</b><small>Your photo in the Beyond the Earth frame, for posts and stories</small></span>
            </button>
          )}

          <div className="bp-cap">
            <div className="bp-cap-head"><span>Caption</span><button type="button" onClick={() => copyCaption()}><Copy size={14} aria-hidden />Copy</button></div>
            <p>{caption}</p>
          </div>
          <FollowCyberHx />
          <p className="bp-fine">On a phone, “Share pass” opens Instagram, X and WhatsApp with the image attached. The caption is copied for you to paste. Your pass is always at <a href={`/${info.slug}/pass?code=${encodeURIComponent(info.code)}`} style={{ color: '#1d1d1f', fontWeight: 600 }}>cyberhx.com/{info.slug}/pass?code={info.code}</a>, and the link is in your confirmation email.</p>
        </div>
        {toast && <div className="bp-toast" role="status"><Check size={15} aria-hidden />{toast}</div>}
      </div>
      {qrNote && src && (
        <div className="bp-qrnote" role="status" onClick={(e) => e.stopPropagation()}>
          <span className="bp-qrnote-ic"><QrCode size={20} aria-hidden /></span>
          <div className="bp-qrnote-txt">
            <b>This QR code isn't secret</b>
            <p>It's made to be shared. When someone scans it, they only see that you're registered: your name, team, country and college. No email or phone number.</p>
          </div>
          <button type="button" className="bp-qrnote-ok" onClick={closeQrNote}>Got it</button>
        </div>
      )}
    </div>
  );
};

export const ICONS = {
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7-2.8-1.2-4.5-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4Z',
  ig: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.1 1.1 0 1 0 0 2.3 1.1 1.1 0 0 0 0-2.3Z',
  xx: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z',
  li: 'M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.7 13 12.7 14.3V19h-3V9.5h2.8v1.3h.1c.4-.7 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.6V19Z',
};
export const CYBERHX_SOCIALS = [
  { key: 'li' as const, label: 'LinkedIn', handle: 'CyberHx', href: 'https://www.linkedin.com/company/cyberhx' },
  { key: 'ig' as const, label: 'Instagram', handle: '@cyberhx__', href: 'https://www.instagram.com/cyberhx__' },
  { key: 'xx' as const, label: 'X', handle: '@cyberhxofficial', href: 'https://x.com/cyberhxofficial' },
];

/** "Follow CyberHx" row with the brand icons in their own colours. Used in the pass popup, success page and verify page. */
export const FollowCyberHx = ({ title = 'Make sure to follow CyberHx', sub = 'Start times, hints and results are posted here first.' }: { title?: string; sub?: string }) => (
  <div className="fx">
    <style>{FX_CSS}</style>
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden><defs><linearGradient id="bp-ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FEDA75" /><stop offset=".3" stopColor="#FA7E1E" /><stop offset=".55" stopColor="#D62976" /><stop offset=".8" stopColor="#962FBF" /><stop offset="1" stopColor="#4F5BD5" /></linearGradient></defs></svg>
    <p className="fx-t">{title}</p>
    <p className="fx-s">{sub}</p>
    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="fx-dc">
      <span className="fx-dc-ic"><MessagesSquare size={19} aria-hidden /></span>
      <span className="fx-dc-txt"><b>Join the CyberHx Discord</b><small>Our main channel for start times, hints and help</small></span>
      <ArrowUpRight size={17} aria-hidden />
    </a>
    <div className="fx-row">
      {CYBERHX_SOCIALS.map((s) => (
        <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" className={s.key} aria-label={`Follow CyberHx on ${s.label}`}>
          <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS[s.key]} /></svg>
          <span><b>Follow</b><small>{s.label}</small></span>
        </a>
      ))}
    </div>
  </div>
);

const FX_CSS = `
.fx{border-radius:18px;border:1px solid #ececf0;padding:16px;background:#fff;text-align:left}
.fx-t{margin:0;font-size:15px;font-weight:750;letter-spacing:-.01em;color:#1d1d1f}
.fx-s{margin:3px 0 12px;font-size:13px;color:#86868b}
.fx-dc{display:flex;align-items:center;gap:11px;margin:0 0 8px;padding:10px 14px 10px 10px;border-radius:14px;background:linear-gradient(135deg,#5865F2,#4650c9);color:#fff;text-decoration:none;transition:transform .12s}
.fx-dc:hover{transform:translateY(-1px)}
.fx-dc-ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:rgba(255,255,255,.18);flex:none}
.fx-dc-txt{display:flex;flex-direction:column;line-height:1.2;flex:1;min-width:0}.fx-dc-txt b{font-size:14px}.fx-dc-txt small{font-size:12px;color:rgba(255,255,255,.82)}
.fx-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.fx-row a{display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:12px;background:#f5f5f7;text-decoration:none;color:#1d1d1f;transition:background .15s,transform .12s}
.fx-row a:hover{background:#ececf0;transform:translateY(-1px)}
.fx-row svg{width:22px;height:22px;flex:none}
.fx-row span{display:flex;flex-direction:column;line-height:1.15;min-width:0}.fx-row b{font-size:13.5px}.fx-row small{font-size:12px;color:#6e6e73}
.fx .wa svg{color:#25D366}.fx .li svg{color:#0A66C2}.fx .xx svg{color:#000}.fx .ig svg path{fill:url(#bp-ig)}
@media(max-width:420px){.fx-row a{flex-direction:column;text-align:center;gap:6px}.fx-row span{align-items:center}}
`;

const CSS = `
.bp-scrim{position:fixed;inset:0;z-index:100;background:rgba(10,10,12,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:16px;
  font-family:Inter,'Archivo',system-ui,sans-serif;color:#1d1d1f;animation:bpIn .25s ease}
@keyframes bpIn{from{opacity:0}to{opacity:1}}
@keyframes bpUp{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}
.bp-sheet{position:relative;width:100%;max-width:1060px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:28px;display:grid;
  box-shadow:0 40px 100px -30px rgba(0,0,0,.5);animation:bpUp .35s cubic-bezier(.2,.8,.2,1)}
@media(min-width:900px){.bp-sheet{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}}
.bp-close{position:absolute;right:14px;top:14px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 2px 10px rgba(0,0,0,.12);display:grid;place-items:center;cursor:pointer;color:#1d1d1f}
.bp-art{position:relative;background:#f5f5f7;padding:18px}
@media(min-width:900px){.bp-art{padding:28px;display:flex;align-items:center}}
.bp-art img{display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 24px 50px -24px rgba(0,0,0,.35)}
.bp-ph{aspect-ratio:1;display:grid;place-items:center;color:#86868b;width:100%}
.bp-redraw{position:absolute;inset:0;display:grid;place-items:center;color:#1d1d1f;background:rgba(245,245,247,.4)}
.bp-side{padding:26px 22px 24px;display:flex;flex-direction:column;gap:16px;min-width:0}
@media(min-width:900px){.bp-side{padding:40px 34px 30px}}
.bp-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86868b}
.bp-side h2{margin:-6px 0 0;font-size:32px;line-height:1.05;letter-spacing:-.04em;font-weight:800}
.bp-lead{margin:0;font-size:15px;line-height:1.55;color:#6e6e73}
.bp-field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#3a3a3c}
.bp-field select{height:46px;border-radius:12px;border:1px solid #e5e5ea;background:#f5f5f7;padding:0 12px;font:inherit;font-size:15px;color:#1d1d1f}
.bp-primary{display:grid;grid-template-columns:1.3fr 1fr;gap:10px}
.bp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:14px;border:1px solid #d2d2d7;background:#fff;font:inherit;font-size:15.5px;font-weight:700;color:#1d1d1f;cursor:pointer;transition:transform .12s}
.bp-btn.dark{border:0;color:#fff;background:linear-gradient(180deg,#24282f,#111317);box-shadow:0 12px 24px -12px rgba(17,19,23,.6)}
.bp-btn:hover{transform:translateY(-1px)}.bp-btn:disabled{opacity:.5;transform:none}
.bp-socials{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.bp-socials button,.bp-socials a{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:14px;border:1px solid #ececf0;background:#fff;font:inherit;font-size:12.5px;font-weight:600;color:#1d1d1f;text-decoration:none;cursor:pointer}
.bp-socials button:hover,.bp-socials a:hover{background:#f5f5f7}
.bp-socials svg{width:22px;height:22px}
.bp-socials .wa svg,.fx .wa svg{color:#25D366}.bp-socials .li svg,.fx .li svg{color:#0A66C2}.bp-socials .xx svg,.fx .xx svg{color:#000}.bp-socials .ig svg path,.fx .ig svg path{fill:url(#bp-ig)}
.bp-attend{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 14px 10px 10px;border-radius:16px;border:0;cursor:pointer;font:inherit;color:#fff;background:linear-gradient(160deg,#1c1f26,#0b0c0f);transition:transform .12s}
.bp-attend:hover{transform:translateY(-1px)}
.bp-attend img{width:52px;height:52px;border-radius:12px;flex:none;object-fit:cover}
.bp-attend span{display:flex;flex-direction:column;gap:2px;min-width:0}.bp-attend b{font-size:15px}.bp-attend small{font-size:12.5px;color:#a1a1a6}
.bp-cap{border-radius:16px;background:#f5f5f7;padding:14px 16px}
.bp-cap-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.bp-cap-head span{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.bp-cap-head button{display:inline-flex;align-items:center;gap:5px;border:0;background:#fff;border-radius:999px;padding:5px 11px;font:inherit;font-size:12.5px;font-weight:650;color:#1d1d1f;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.bp-cap p{margin:0;white-space:pre-wrap;font-size:13.5px;line-height:1.5;color:#3a3a3c;word-break:break-word}
.bp-fine{margin:0;font-size:12.5px;color:#86868b;line-height:1.5}
.bp-qrnote{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));z-index:101;width:min(560px,calc(100vw - 28px));transform:translateX(-50%);
  display:flex;align-items:center;gap:14px;padding:14px 14px 14px 14px;border-radius:20px;color:#fff;
  background:linear-gradient(160deg,#1f232b,#0d0e11);box-shadow:0 24px 60px -18px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.06) inset;
  animation:bpNote .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes bpNote{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translate(-50%,0)}}
.bp-qrnote-ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#e8f7ee;color:#15803d}
.bp-qrnote-txt{flex:1;min-width:0}
.bp-qrnote-txt b{display:block;font-size:15px;font-weight:750;letter-spacing:-.01em}
.bp-qrnote-txt p{margin:3px 0 0;font-size:13px;line-height:1.5;color:rgba(255,255,255,.75)}
.bp-qrnote-ok{flex:none;height:40px;padding:0 18px;border:0;border-radius:999px;background:#fff;color:#111317;font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.bp-qrnote-ok:hover{background:#f0f0f3}
@media(max-width:520px){.bp-qrnote{flex-wrap:wrap;align-items:flex-start;gap:10px 12px;padding:14px}.bp-qrnote-txt{flex:1 1 calc(100% - 56px)}.bp-qrnote-ok{width:100%}}
@media (prefers-reduced-motion:reduce){.bp-qrnote{animation:none}}
.bp-toast{position:sticky;bottom:14px;grid-column:1/-1;justify-self:center;display:inline-flex;align-items:center;gap:7px;background:#1d1d1f;color:#fff;border-radius:999px;padding:10px 16px;font-size:13.5px;font-weight:600;margin:0 0 14px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)}
`;
