import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, ImagePlus, Loader2, Share2, X } from 'lucide-react';
import { flagUrl } from '../../data/countries';
import { alpha3 } from '../../data/alpha3';
import { countryCode, FollowCyberHx, ICONS, missionId, PASS_TAGS, refUrl, type PassInfo } from './BoardingPass';

/* "I'm attending" photo: the player's own photo inside CyberHx's frame, in two sizes.
   Templates are the design team's artwork with the photo circle cut out (transparent) and the sample text removed:
     /events/attend-square.webp  1254 x 1254  (photo circle sits under the plane)
     /events/attend-story.webp    942 x 1670  (drawn at 1080 x 1915 for stories)
   The photo never leaves the browser: it is drawn on a canvas here and saved or shared from the device. */

type Format = 'square' | 'story';
const SPEC = {
  square: { src: '/events/attend-square.webp', w: 1254, h: 1254, out: 1, cx: 624, cy: 563, r: 211 },
  story: { src: '/events/attend-story.webp', w: 942, h: 1670, out: 1080 / 942, cx: 467, cy: 831, r: 213 },
} as const;
const FONT = 'Montserrat, Inter, system-ui, sans-serif';

const cache = new Map<string, Promise<HTMLImageElement>>();
const loadImg = (src: string) => {
  if (!cache.has(src)) cache.set(src, new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = src; }));
  return cache.get(src)!;
};
let fontsReady: Promise<unknown> | null = null;
const loadFonts = () => {
  if (!fontsReady) {
    if (!document.querySelector('link[data-montserrat]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap'; l.dataset.montserrat = '1';
      document.head.appendChild(l);
    }
    fontsReady = Promise.all([document.fonts.load(`700 40px Montserrat`), document.fonts.load(`600 20px Montserrat`)]).catch(() => null);
  }
  return fontsReady;
};

const fit = (ctx: CanvasRenderingContext2D, text: string, weight: number, max: number, width: number) => {
  let s = max;
  for (; s > 12; s--) { ctx.font = `${weight} ${s}px ${FONT}`; if (ctx.measureText(text).width <= width) break; }
  return s;
};

/** Pan/zoom of the photo inside the circle: zoom >= 1, x/y in units of the circle radius. */
export type Crop = { zoom: number; x: number; y: number };

/** Where the photo is drawn for a given crop, clamped so it always fills the circle. */
const place = (img: CanvasImageSource & { width: number; height: number }, cx: number, cy: number, r: number, c: Crop) => {
  const s = Math.max((2 * r) / img.width, (2 * r) / img.height) * c.zoom;
  const w = img.width * s, h = img.height * s;
  const mx = Math.max(0, w / 2 - r), my = Math.max(0, h / 2 - r);
  const dx = Math.min(mx, Math.max(-mx, c.x * r)), dy = Math.min(my, Math.max(-my, c.y * r));
  return { x: cx - w / 2 + dx, y: cy - h / 2 + dy, w, h };
};

/** Before a photo is picked: the default masked hacker on a soft backdrop. */
const DEFAULT_SRC = '/events/attend-default.webp';
const placeholder = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, dark: boolean, img: HTMLImageElement | null) => {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  g.addColorStop(0, dark ? '#dfe6f0' : '#eef0f3'); g.addColorStop(1, dark ? '#9fb2cc' : '#b9bfc9');
  ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  if (img) ctx.drawImage(img, cx - r, cy - r, 2 * r, 2 * r);
  ctx.restore();
};

export async function drawAttending(canvas: HTMLCanvasElement, f: Format, p: PassInfo, photo: (CanvasImageSource & { width: number; height: number }) | null, crop: Crop) {
  const S = SPEC[f];
  await loadFonts();
  const iso2 = countryCode(p.country);
  const [tpl, flag, def] = await Promise.all([
    loadImg(S.src),
    f === 'square' && flagUrl(iso2) ? loadImg(flagUrl(iso2)).catch(() => null) : Promise.resolve(null),
    photo ? Promise.resolve(null) : loadImg(DEFAULT_SRC).catch(() => null),
  ]);
  const W = Math.round(S.w * S.out), H = Math.round(S.h * S.out);
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(S.out, 0, 0, S.out, 0, 0);
  ctx.clearRect(0, 0, S.w, S.h);

  // Photo first, the frame on top (the plane flies over the photo on the square one).
  if (photo) {
    const b = place(photo, S.cx, S.cy, S.r, crop);
    ctx.save(); ctx.beginPath(); ctx.arc(S.cx, S.cy, S.r, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#111'; ctx.fillRect(S.cx - S.r, S.cy - S.r, 2 * S.r, 2 * S.r);
    ctx.drawImage(photo, b.x, b.y, b.w, b.h); ctx.restore();
  } else placeholder(ctx, S.cx, S.cy, S.r, f === 'story', def);
  ctx.drawImage(tpl, 0, 0, S.w, S.h);
  ctx.textBaseline = 'alphabetic';

  if (f === 'story') {
    const name = p.name.trim() || 'Your name';
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = `700 ${fit(ctx, name, 700, 46, 760)}px ${FONT}`;
    ctx.fillText(name, 471, 1470);
    ctx.textAlign = 'left';
  } else {
    ctx.fillStyle = '#111';
    const team = p.team.toUpperCase();
    ctx.font = `700 ${fit(ctx, team, 700, 27, 128)}px ${FONT}`;
    ctx.fillText(team, 188, 1112);
    const a3 = alpha3(iso2) || 'INT';
    let x = 370;
    if (flag) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(370, 1072, 56, 40, 4); ctx.clip(); ctx.drawImage(flag, 370, 1072, 56, 40); ctx.restore();
      ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(370.5, 1072.5, 55, 39, 4); ctx.stroke();
      x = 446;
    }
    ctx.font = `700 ${fit(ctx, a3, 700, 44, 520 - x)}px ${FONT}`;
    ctx.fillText(a3, x, 1107);
    const id = missionId(p.country, p.code);
    ctx.font = `600 ${fit(ctx, id, 600, 23, 214)}px ${FONT}`;
    ctx.fillText(id, 936, 1112);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

export const attendCaption = (team: string, link: string) =>
  `I'm attending Null Origin: Beyond the Earth 2027 🚀\n`
  + `CyberHx's International Cybersecurity Space Challenge. I'm flying with ${team}.\n\n`
  + `Register your team with my link 👇\n${link}\n\n`
  + PASS_TAGS.map((t) => `#${t}`).join(' ');

const toBlob = (c: HTMLCanvasElement) => new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'));

export const AttendingModal = ({ info, onClose }: { info: PassInfo; onClose: () => void }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [format, setFormat] = useState<Format>('square');
  const [name, setName] = useState(info.name);
  const [photo, setPhoto] = useState<ImageBitmap | HTMLImageElement | null>(null);
  const [crop, setCrop] = useState<Crop>({ zoom: 1, x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState('');
  const link = refUrl(info.slug, info.code);
  const caption = useMemo(() => attendCaption(info.team, link), [info.team, link]);
  const players = useMemo(() => [...new Set([info.name, ...info.players].map((s) => s.trim()).filter(Boolean))], [info.name, info.players]);
  const file = `${(name || info.team).replace(/[^\w-]+/g, '-')}-attending-${format}.png`;

  useEffect(() => {
    let live = true;
    const c = canvas.current; if (!c) return;
    drawAttending(c, format, { ...info, name }, photo, crop).then(() => { if (live) setReady(true); }).catch(() => undefined);
    return () => { live = false; };
  }, [format, info, name, photo, crop]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    const o = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o; };
  }, [onClose]);

  const pick = async (f?: File | null) => {
    if (!f || !f.type.startsWith('image/')) return;
    try {
      const bmp = await createImageBitmap(f, { imageOrientation: 'from-image' } as ImageBitmapOptions);
      setPhoto(bmp);
    } catch {
      const url = URL.createObjectURL(f);
      const img = await loadImg(url).catch(() => null); cache.delete(url);
      if (img) setPhoto(img);
    }
    setCrop({ zoom: 1, x: 0, y: 0 });
  };

  // Drag the photo to move it inside the circle.
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!photo) { fileInput.current?.click(); return; }
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, x: crop.x, y: crop.y };
  };
  const onMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current; const c = canvas.current;
    if (!d || !c || !photo) return;
    const S = SPEC[format];
    const unit = (c.clientWidth / S.w) * S.r; // screen pixels per radius
    const b = place(photo, S.cx, S.cy, S.r, { ...crop, x: 0, y: 0 });
    const mx = Math.max(0, b.w / 2 - S.r) / S.r, my = Math.max(0, b.h / 2 - S.r) / S.r;
    const x = Math.min(mx, Math.max(-mx, d.x + (e.clientX - d.px) / unit));
    const y = Math.min(my, Math.max(-my, d.y + (e.clientY - d.py) / unit));
    setCrop((c0) => ({ ...c0, x, y }));
  }, [crop, format, photo]);
  const onUp = () => { drag.current = null; };

  const flash = (m: string) => { setToast(m); window.setTimeout(() => setToast(''), 2600); };
  const copyCaption = async (msg = 'Caption copied') => { try { await navigator.clipboard.writeText(caption); flash(msg); } catch { /* blocked */ } };
  const download = async () => {
    const blob = canvas.current && await toBlob(canvas.current); if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = file; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  const shareFile = async (withText: boolean, msg: string) => {
    const blob = canvas.current && await toBlob(canvas.current);
    const f = blob ? new File([blob], file, { type: 'image/png' }) : null;
    await copyCaption(msg);
    if (f && navigator.canShare?.({ files: [f] })) { try { await navigator.share(withText ? { files: [f], text: caption } : { files: [f] }); } catch { /* closed */ } return; }
    await download();
  };
  const xText = `I'm attending Null Origin: Beyond the Earth 2027 🚀 CyberHx's International Cybersecurity Space Challenge. Register your team with my link:`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xText)}&url=${encodeURIComponent(link)}&hashtags=${PASS_TAGS.join(',')}`;
  const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  const withPhoto = (url: string) => async () => { await download(); copyCaption('Photo saved. Attach it to your post.'); window.open(url, '_blank', 'noopener'); };
  const off = !photo || !ready;

  return (
    <div className="at-scrim" role="dialog" aria-modal="true" aria-label="Make your I'm attending photo" onClick={onClose}>
      <style>{CSS}</style>
      <div className="at-sheet" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="at-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <div className={`at-art ${format}`}>
          <div className="at-tabs" role="tablist" aria-label="Size">
            <button type="button" role="tab" aria-selected={format === 'square'} onClick={() => setFormat('square')}>Post <small>1:1</small></button>
            <button type="button" role="tab" aria-selected={format === 'story'} onClick={() => setFormat('story')}>Story <small>9:16</small></button>
          </div>
          <div className="at-canvas">
            <canvas ref={canvas} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
              aria-label={photo ? 'Your photo in the frame. Drag to move it.' : 'Frame preview. Tap to add your photo.'} className={photo ? 'grab' : 'pick'} />
            {!ready && <div className="at-ph"><Loader2 size={26} className="animate-spin" aria-hidden /></div>}
          </div>
          {photo && <p className="at-hint">Drag the photo to move it</p>}
        </div>

        <div className="at-side">
          <p className="at-eyebrow">I'm attending</p>
          <h2>Tell everyone you're going.</h2>
          <p className="at-lead">Add your photo and we'll put it in the Beyond the Earth frame. Your photo stays on your device; it is never uploaded.</p>

          <input ref={fileInput} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ''; }} />
          <button type="button" className={`at-btn ${photo ? '' : 'dark'}`} onClick={() => fileInput.current?.click()}>
            <ImagePlus size={18} aria-hidden />{photo ? 'Change photo' : 'Add your photo'}
          </button>

          {photo && (
            <label className="at-field">Zoom
              <input type="range" min={1} max={3} step={0.01} value={crop.zoom} onChange={(e) => setCrop((c) => ({ ...c, zoom: Number(e.target.value) }))} />
            </label>
          )}
          {format === 'story' && players.length > 1 && (
            <label className="at-field">Name on the photo
              <select value={name} onChange={(e) => setName(e.target.value)}>{players.map((p) => <option key={p}>{p}</option>)}</select>
            </label>
          )}

          <div className="at-primary">
            <button type="button" className={`at-btn ${photo ? 'dark' : ''}`} onClick={() => shareFile(true, 'Caption copied. Paste it when you post.')} disabled={off}><Share2 size={17} aria-hidden />Share photo</button>
            <button type="button" className="at-btn" onClick={download} disabled={off}><Download size={17} aria-hidden />Download</button>
          </div>

          <div className="at-socials">
            <button type="button" className="ig" onClick={() => shareFile(false, 'Caption copied. Pick Instagram and paste it.')} disabled={off}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS.ig} /></svg>Instagram</button>
            <button type="button" className="xx" onClick={withPhoto(xUrl)} disabled={off}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS.xx} /></svg>X</button>
            <button type="button" className="li" onClick={withPhoto(liUrl)} disabled={off}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS.li} /></svg>LinkedIn</button>
            <a href={waUrl} className="wa" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS.wa} /></svg>WhatsApp</a>
          </div>

          <div className="at-cap">
            <div className="at-cap-head"><span>Caption</span><button type="button" onClick={() => copyCaption()}><Copy size={14} aria-hidden />Copy</button></div>
            <p>{caption}</p>
          </div>
          <FollowCyberHx />
        </div>
        {toast && <div className="at-toast" role="status"><Check size={15} aria-hidden />{toast}</div>}
      </div>
    </div>
  );
};

const CSS = `
.at-scrim{position:fixed;inset:0;z-index:100;background:rgba(10,10,12,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:16px;
  font-family:Inter,'Archivo',system-ui,sans-serif;color:#1d1d1f;animation:atIn .25s ease}
@keyframes atIn{from{opacity:0}to{opacity:1}}
@keyframes atUp{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}
.at-sheet{position:relative;width:100%;max-width:1060px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:28px;display:grid;
  box-shadow:0 40px 100px -30px rgba(0,0,0,.5);animation:atUp .35s cubic-bezier(.2,.8,.2,1)}
@media(min-width:900px){.at-sheet{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}}
.at-close{position:absolute;right:14px;top:14px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 2px 10px rgba(0,0,0,.12);display:grid;place-items:center;cursor:pointer;color:#1d1d1f}
.at-art{position:relative;background:#f5f5f7;padding:18px;display:flex;flex-direction:column;align-items:center;gap:14px}
@media(min-width:900px){.at-art{padding:28px;justify-content:center}}
.at-tabs{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#fff;border:1px solid #e5e5ea}
.at-tabs button{border:0;background:transparent;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;font-weight:650;color:#6e6e73;cursor:pointer}
.at-tabs button small{font-size:11.5px;font-weight:600;opacity:.7;margin-left:3px}
.at-tabs button[aria-selected=true]{background:linear-gradient(180deg,#24282f,#111317);color:#fff;box-shadow:0 6px 14px -6px rgba(17,19,23,.6)}
.at-canvas{position:relative;width:100%}
.at-art.story .at-canvas{max-width:330px}
@media(min-width:900px){.at-art.story .at-canvas{max-width:340px}}
.at-canvas canvas{display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 24px 50px -24px rgba(0,0,0,.35);touch-action:none;background:#fff}
.at-canvas canvas.grab{cursor:grab}.at-canvas canvas.grab:active{cursor:grabbing}.at-canvas canvas.pick{cursor:pointer}
.at-ph{position:absolute;inset:0;display:grid;place-items:center;color:#86868b}
.at-hint{margin:-4px 0 0;font-size:12.5px;color:#86868b}
.at-side{padding:26px 22px 24px;display:flex;flex-direction:column;gap:16px;min-width:0}
@media(min-width:900px){.at-side{padding:40px 34px 30px}}
.at-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86868b}
.at-side h2{margin:-6px 0 0;font-size:32px;line-height:1.05;letter-spacing:-.04em;font-weight:800}
.at-lead{margin:0;font-size:15px;line-height:1.55;color:#6e6e73}
.at-field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#3a3a3c}
.at-field select{height:46px;border-radius:12px;border:1px solid #e5e5ea;background:#f5f5f7;padding:0 12px;font:inherit;font-size:15px;color:#1d1d1f}
.at-field input[type=range]{accent-color:#1d1d1f;width:100%}
.at-primary{display:grid;grid-template-columns:1.3fr 1fr;gap:10px}
.at-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:14px;border:1px solid #d2d2d7;background:#fff;font:inherit;font-size:15.5px;font-weight:700;color:#1d1d1f;cursor:pointer;transition:transform .12s}
.at-btn.dark{border:0;color:#fff;background:linear-gradient(180deg,#24282f,#111317);box-shadow:0 12px 24px -12px rgba(17,19,23,.6)}
.at-btn:hover{transform:translateY(-1px)}.at-btn:disabled{opacity:.45;transform:none;cursor:default}
.at-socials{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.at-socials button,.at-socials a{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:14px;border:1px solid #ececf0;background:#fff;font:inherit;font-size:12.5px;font-weight:600;color:#1d1d1f;text-decoration:none;cursor:pointer}
.at-socials button:hover,.at-socials a:hover{background:#f5f5f7}.at-socials button:disabled{opacity:.45;cursor:default}
.at-socials svg{width:22px;height:22px}
.at-socials .wa svg{color:#25D366}.at-socials .li svg{color:#0A66C2}.at-socials .xx svg{color:#000}.at-socials .ig svg path{fill:url(#bp-ig)}
.at-cap{border-radius:16px;background:#f5f5f7;padding:14px 16px}
.at-cap-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.at-cap-head span{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.at-cap-head button{display:inline-flex;align-items:center;gap:5px;border:0;background:#fff;border-radius:999px;padding:5px 11px;font:inherit;font-size:12.5px;font-weight:650;color:#1d1d1f;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.at-cap p{margin:0;white-space:pre-wrap;font-size:13.5px;line-height:1.5;color:#3a3a3c;word-break:break-word}
.at-toast{position:sticky;bottom:14px;grid-column:1/-1;justify-self:center;display:inline-flex;align-items:center;gap:7px;background:#1d1d1f;color:#fff;border-radius:999px;padding:10px 16px;font-size:13.5px;font-weight:600;margin:0 0 14px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)}
`;
