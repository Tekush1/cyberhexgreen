import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, Download, Loader2, Share2 } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { isEmail, submitForm } from '../lib/forms';
import { detectCurrency } from '../lib/currency';
import { supabase } from '../lib/supabase';
import { WISHES, SANTA_PATH, CAPTION, INSTA, MAX_EXTRA, MAX_NAME, MAX_WHY, amountText, cardFor, oneLine, type Currency, type SantaCard } from '../content/santa';
import { CARD_KINDS, CARD_LABEL, drawCard, type CardKind } from '../components/santa/drawCard';

/* cyberhx.com/santa, Christmas 2026. Three scenes on one address:
   1. box:    a gift box opens and a letter to Santa rises out of it.
   2. letter: the visitor writes the letter and presses the wax seal to send it.
   3. card:   their wish as a 1080 x 1920 story card, as a letter or as a gift box.
   The scene lives in the history state, so the phone's Back button goes one scene back.
   Wishes are saved in form_submissions (form = 'other', page = '/santa': the table only accepts a fixed list of form
   names) and read in Admin, Santa wishes. The art is in public/santa. */

type Scene = 'box' | 'letter' | 'card';
const IMG = '/santa';
const KEEP = 'cyberhx-santa-card';

/* ---------- the gift box: every part was rendered in one 1500 x 1900 frame, so each sits at its own fraction of it ---------- */

type Box4 = [number, number, number, number]; // left, top, right, bottom
const PART: Record<string, Box4> = {
  box: [0, 0.5, 1, 1],
  front: [0.19903, 0.59623, 0.78824, 0.95133],
  lid: [0.18124, 0.48952, 0.80445, 0.77085],
  lidopen: [0, 0.04565, 0.5439, 0.39791],
  flag: [0.61027, 0.08225, 0.84217, 0.28358],
  rocket: [0.70388, 0.18849, 0.96564, 0.45124],
  ticket: [0.06583, 0.31746, 0.31555, 0.46929],
  trophy: [0.03764, 0.43278, 0.29485, 0.63474],
  case: [0.72554, 0.50008, 0.92655, 0.64696],
  gball: [0.532, 0.236, 0.587, 0.2794],
  rball: [0.925, 0.468, 0.98, 0.5114],
};
const at = (k: string): CSSProperties => {
  const [x0, y0, x1, y1] = PART[k];
  return { left: `${x0 * 100}%`, top: `${y0 * 100}%`, width: `${(x1 - x0) * 100}%`, height: `${(y1 - y0) * 100}%` };
};
/** Where a part starts: small, inside the box, behind its front wall. */
const from = (k: string, delay: number): CSSProperties => {
  const [x0, y0, x1, y1] = PART[k];
  return {
    ...at(k),
    '--x': `${((0.5 - (x0 + x1) / 2) / (x1 - x0)) * 100}%`,
    '--y': `${((0.76 - (y0 + y1) / 2) / (y1 - y0)) * 100}%`,
    '--d': `${delay}s`,
  } as CSSProperties;
};
const FLYING: [string, number][] = [['rocket', 0.34], ['flag', 0.42], ['ticket', 0.4], ['trophy', 0.48], ['case', 0.54], ['gball', 0.36], ['rball', 0.5]];

const SAMPLES = ['A job at my dream company.', 'My first CVE in 2027.', 'A Pentest Lab voucher.', 'CTF finals on a big stage.'];

const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Writes the samples one after another, letter by letter. */
const useSamples = (run: boolean) => {
  const [text, setText] = useState(SAMPLES[0]);
  useEffect(() => {
    if (!run || calm()) return;
    let i = 0, n = 0, dir = 1;
    let timer = window.setTimeout(function step() {
      const s = SAMPLES[i];
      n += dir;
      setText(s.slice(0, n));
      let wait = dir > 0 ? 62 : 22;
      if (dir > 0 && n >= s.length) { dir = -1; wait = 2100; } else if (dir < 0 && n <= 0) { dir = 1; i = (i + 1) % SAMPLES.length; wait = 260; }
      timer = window.setTimeout(step, wait);
    }, 1500);
    setText('');
    return () => window.clearTimeout(timer);
  }, [run]);
  return text;
};

const GiftBox = ({ onOpen }: { onOpen: () => void }) => {
  const root = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const text = useSamples(open);
  useEffect(() => {
    let live = true;
    const imgs = [...(root.current?.querySelectorAll('img') ?? [])];
    const ready = Promise.all(imgs.map((i) => i.decode().catch(() => undefined)));
    const limit = new Promise((r) => window.setTimeout(r, 3000));
    Promise.race([ready, limit]).then(() => window.setTimeout(() => live && setOpen(true), 550));
    return () => { live = false; };
  }, []);
  const img = (k: string, cls = '') => <span key={k} className={`gb-p ${cls}`} style={at(k)}><img src={`${IMG}/${k}.webp`} alt="" /></span>;
  return (
    <button ref={root} type="button" className={`gb${open ? ' open' : ''}`} onClick={onOpen} aria-label="Open the letter and write my wish">
      {img('box')}
      {FLYING.map(([k, d]) => <span key={k} className="gb-p gb-fly" style={from(k, d)}><img src={`${IMG}/${k}.webp`} alt="" style={{ animationDelay: `${-d * 9}s` }} /></span>)}
      <span className="gb-slot">
        <span className="gb-sheet">
          <span className="gb-dear">Dear Santa,</span>
          <span className="gb-typed">{text}<i /></span>
          <img src={`${IMG}/seal.webp`} alt="" className="gb-seal" />
        </span>
      </span>
      {img('front')}
      {img('lidopen', 'gb-lidopen')}
      {img('lid', 'gb-lid')}
    </button>
  );
};

/* ---------- the desk: greenery, envelope and pen around the paper, measured from the paper's edges ---------- */

/** Left, bottom, right, top on the desk; the paper spans x -0.684..0.684 and y -1.016..1.056. */
const DESK: Record<string, Box4> = {
  env: [-1.07002, -1.86393, 0.82945, -0.38041],
  tl: [-1.23374, 0.83366, -0.04381, 1.76779],
  tr: [0.24562, 0.7001, 1.23524, 1.82405],
  ml: [-1.30513, -0.55045, -0.32873, 1.02694],
  bl: [-1.18074, -1.88208, -0.21157, -0.4449],
  br: [0.53658, -1.37115, 1.33182, -0.48755],
  pen: [0.02481, -1.66784, 1.05682, -0.80833],
};
const PAPER_W = 1.368;
const digits = (v: string, c: Currency) => amountText(v, c).replace(/^\D+/, '');
const onDesk = (k: string, dx = 0, dy = 0): CSSProperties => {
  const [x0, y0, x1, y1] = DESK[k];
  const u = (v: number) => `calc(var(--pw) * ${(v / PAPER_W).toFixed(4)})`;
  const side = (y0 + y1) / 2 > 0 ? { top: u(1.056 - y1 + dy) } : { bottom: u(y0 + 1.016 + dy) };
  return { left: u(x0 + 0.684 + dx), width: u(x1 - x0), aspectRatio: `${x1 - x0} / ${y1 - y0}`, ...side };
};

const Field = ({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) => (
  <div className={`lt-f${error ? ' bad' : ''}`}>
    <label htmlFor={id}>{label}</label>
    {children}
    {error ? <p id={`${id}-e`} className="lt-err">{error}</p> : hint ? <p id={`${id}-e`} className="lt-hint">{hint}</p> : null}
  </div>
);

/** The wish list on the letter. Our own list, not the browser's: that one turned dark on dark in dark mode. */
const WishPicker = ({ value, onPick }: { value: string; onPick: (id: string) => void }) => {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(0); // the row the keyboard is on
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const show = () => { setOn(Math.max(0, WISHES.findIndex((w) => w.id === value))); setOpen(true); };
  const hide = () => { setOpen(false); line.current?.focus({ preventScroll: true }); };
  const pick = (id: string) => { onPick(id); hide(); };
  useEffect(() => {
    if (!open) return;
    list.current?.focus({ preventScroll: true });
    list.current?.scrollIntoView({ block: 'nearest' });
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [open]);
  const keys = (e: KeyboardEvent) => {
    const last = WISHES.length - 1;
    const to = { ArrowDown: Math.min(last, on + 1), ArrowUp: Math.max(0, on - 1), Home: 0, End: last }[e.key];
    if (to !== undefined) { e.preventDefault(); setOn(to); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(WISHES[on].id); }
    else if (e.key === 'Escape') { e.preventDefault(); hide(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div className="lt-f">
      <span id="s-w-l" className="lt-lb" onClick={show}>This year I wish for</span>
      <div className="lt-pick" ref={root}>
        <button ref={line} type="button" id="s-w" className="lt-line" aria-haspopup="listbox" aria-expanded={open} aria-labelledby="s-w-l s-w"
          onClick={() => (open ? hide() : show())} onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } }}>
          <span>{WISHES.find((w) => w.id === value)!.title}</span><ChevronDown size={24} strokeWidth={2.2} aria-hidden />
        </button>
        {open && (
          <ul ref={list} role="listbox" tabIndex={-1} aria-labelledby="s-w-l" aria-activedescendant={`s-w-${WISHES[on].id}`} onKeyDown={keys}>
            {WISHES.map((w, i) => (
              <li key={w.id} id={`s-w-${w.id}`} role="option" aria-selected={w.id === value} className={i === on ? 'on' : ''} onClick={() => pick(w.id)} onPointerMove={(e) => e.pointerType === 'mouse' && i !== on && setOn(i)}>
                <span>{w.title}</span>{w.id === value && <Check size={20} strokeWidth={3} aria-hidden />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const SantaPage = () => {
  const nav = useNavigate();
  const state = useLocation().state as { scene?: Scene } | null;
  const [card, setCard] = useState<SantaCard | null>(null);
  const scene: Scene = state?.scene === 'card' && !card ? 'letter' : state?.scene ?? 'box';

  const [wishId, setWishId] = useState('job');
  const [extra, setExtra] = useState('');
  const [amount, setAmount] = useState('');
  const [cur, setCur] = useState<Currency>('INR');
  const [why, setWhy] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState('');
  const honeypot = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLTextAreaElement>(null);
  const seen = useRef<Scene>('box');

  const wish = WISHES.find((w) => w.id === wishId)!;
  const go = useCallback((s: Scene) => nav(SANTA_PATH, { state: { scene: s } }), [nav]);

  // A refresh on the card keeps the card.
  useEffect(() => {
    setCur(detectCurrency() === 'INR' ? 'INR' : 'USD');
    try { const k = sessionStorage.getItem(KEEP); if (k) setCard(JSON.parse(k)); } catch { /* storage unavailable */ }
  }, []);
  // The handwriting and the desk are needed as soon as someone opens the letter.
  useEffect(() => {
    const t = window.setTimeout(() => {
      document.fonts?.load('400 40px "La Belle Aurore"').catch(() => undefined);
      ['desk', 'paper', 'tl', 'tr', 'ml', 'bl', 'br', 'env', 'pen'].forEach((n) => { new Image().src = `${IMG}/${n}.webp`; });
    }, 1800);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (seen.current === scene) return;
    seen.current = scene;
    setSent(false);
    window.scrollTo(0, 0);
    top.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [scene]);

  // The ruled lines grow with the text.
  useEffect(() => {
    const t = lines.current;
    if (!t) return;
    t.style.height = 'auto';
    t.style.height = `${t.scrollHeight}px`;
  }, [why, wishId, scene]);

  const write = (id?: string) => { if (id && id !== wishId) { setWishId(id); setExtra(''); setErr({}); } go('letter'); };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || sent) return;
    const x = wish.field?.amount ? amountText(amount, cur) : oneLine(extra);
    const bad: Record<string, string> = {};
    if (wish.field?.required && !x) bad.x = wish.field.required;
    if (wish.why.required && oneLine(why).length < 3) bad.y = wish.why.required;
    if (oneLine(name).length < 2) bad.n = 'Sign your letter.';
    if (!isEmail(email)) bad.m = 'Santa needs an email to reply.';
    setErr(bad); setFailed('');
    const first = ['x', 'y', 'n', 'm'].find((k) => bad[k]);
    if (first) { document.getElementById(`s-${first}`)?.focus(); return; }

    const c = cardFor(wish, x, why, name);
    const row = {
      form: 'other', name: c.name, email: email.trim().slice(0, 200), subject: `Santa wish: ${wish.title}`,
      message: [c.intro, c.lead, c.why].filter(Boolean).join(' '), page: SANTA_PATH, data: { wish: wish.id, detail: x },
    };
    setBusy(true);
    let ok = !!honeypot.current?.value;
    if (!ok) { try { ok = !(await supabase.from('form_submissions').insert({ ...row, status: 'new' })).error; } catch { /* tried again below */ } }
    if (!ok) ok = (await submitForm({ subject: `${row.subject} from ${c.name}`, table: 'form_submissions', replyTo: row.email, row })).ok;
    setBusy(false);
    if (!ok) { setFailed('Your letter did not reach Santa. Check your connection and press the seal again.'); return; }
    setCard(c); setSent(true);
    try { sessionStorage.setItem(KEEP, JSON.stringify(c)); } catch { /* storage unavailable */ }
    window.setTimeout(() => go('card'), calm() ? 0 : 1050);
  };

  const fix = (k: string) => setErr((e) => (e[k] ? { ...e, [k]: '' } : e));
  const attrs = (k: string) => ({ id: `s-${k}`, 'aria-invalid': !!err[k] || undefined, 'aria-describedby': err[k] ? `s-${k}-e` : undefined });

  return (
    <div className="sn" ref={top}>
      <style>{CSS}</style>
      <Seo
        title="Send your wishes to Santa | CyberHx Christmas 2026"
        description="Write a letter to Santa: a job at your dream company, your 2027 cybersecurity goal, a Pentest Lab voucher or a big legal hack. Get your wish as a card for your story."
        path={SANTA_PATH}
        image="https://cyberhx.com/santa/og.jpg"
      />

      {scene === 'box' && (
        <>
          <section className="sb" aria-labelledby="sb-h">
            <h1 id="sb-h" tabIndex={-1}><span>Send</span> <span>your</span> <span>wishes</span></h1>
            <GiftBox onOpen={() => write()} />
            <div className="sb-go">
              <p className="sb-lead">Write a letter to Santa. Get your wish as a card for your story.</p>
              <button type="button" className="s-btn" onClick={() => write()}>Write my wish<ArrowRight size={20} strokeWidth={2.4} aria-hidden /></button>
              <p className="sb-pay">Want a Pentest Lab voucher? Name the amount. If Santa picks your wish, we will pay.</p>
            </div>
          </section>
          <section className="sl" aria-labelledby="sl-h">
            <div className="sl-in">
              <h2 id="sl-h">This year I wish for</h2>
              <ul>
                {WISHES.map((w) => (
                  <li key={w.id}>
                    <button type="button" onClick={() => write(w.id)}>
                      <span>{w.title}</span>
                      {w.id === 'voucher' && <em>We will pay</em>}
                      <ArrowRight size={26} strokeWidth={2.2} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {scene === 'letter' && (
        <section className={`lt${sent ? ' sent' : ''}`} aria-labelledby="lt-h">
          <button type="button" className="lt-back" onClick={() => go('box')} aria-label="Back to the gift box"><ArrowLeft size={20} strokeWidth={2.4} aria-hidden /></button>
          <div className="lt-paper">
            <img src={`${IMG}/env.webp`} alt="" className="lt-d" style={onDesk('env')} />
            <img src={`${IMG}/paper.webp`} alt="" className="lt-bg" />
            <form onSubmit={send} noValidate>
              <h1 id="lt-h" tabIndex={-1}>Send your wishes</h1>
              <p className="lt-dear">Dear Santa,</p>
              <WishPicker value={wishId} onPick={(id) => { if (id !== wishId) { setWishId(id); setExtra(''); setErr({}); } }} />
              {wish.field && (
                <div className={wish.field.amount ? 'lt-pay' : undefined}>
                  <Field id="s-x" label={wish.field.label} error={err.x}>
                    {wish.field.amount ? (
                      <span className="lt-amt">
                        <button type="button" className="lt-line" title="Change currency" aria-label={cur === 'INR' ? 'Rupees. Change to dollars' : 'Dollars. Change to rupees'}
                          onClick={() => { const c = cur === 'INR' ? 'USD' : 'INR'; setCur(c); setAmount((a) => digits(a, c)); }}>{cur === 'INR' ? 'Rs' : '$'}</button>
                        <input {...attrs('x')} value={amount} inputMode="numeric" autoComplete="off" placeholder={cur === 'INR' ? 'e.g. 5,000' : 'e.g. 60'} onChange={(e) => { setAmount(digits(e.target.value, cur)); fix('x'); }} />
                      </span>
                    ) : (
                      <input {...attrs('x')} value={extra} maxLength={MAX_EXTRA} autoComplete="off" placeholder={wish.field.placeholder} onChange={(e) => { setExtra(e.target.value); fix('x'); }} />
                    )}
                  </Field>
                  {wish.field.amount && <p className="lt-stamp"><b>We will pay</b>if Santa picks<br />your wish</p>}
                </div>
              )}
              <Field id="s-y" label={wish.why.label} error={err.y}>
                <textarea ref={lines} {...attrs('y')} rows={2} value={why} maxLength={MAX_WHY} placeholder={wish.why.placeholder} onChange={(e) => { setWhy(e.target.value.replace(/\n+/g, ' ')); fix('y'); }} />
              </Field>
              <Field id="s-n" label="Love," error={err.n}>
                <input {...attrs('n')} value={name} maxLength={MAX_NAME} autoComplete="given-name" placeholder="Your name" onChange={(e) => { setName(e.target.value); fix('n'); }} />
              </Field>
              <Field id="s-m" label="My email" error={err.m}>
                <input {...attrs('m')} type="email" value={email} maxLength={200} autoComplete="email" autoCapitalize="none" placeholder="So Santa can reply" onChange={(e) => { setEmail(e.target.value); fix('m'); }} />
              </Field>
              <input ref={honeypot} type="text" name="company_website" tabIndex={-1} autoComplete="off" className="lt-hp" aria-hidden />
              <button type="submit" className="lt-send" disabled={busy || sent}>
                <span className="lt-press"><b>{sent ? 'Sealed and on its way.' : busy ? 'Sending to Santa…' : 'Press the wax seal to send it.'}</b><small>Santa picks which wishes come true. Your email never shows on your card.</small></span>
                <span className="lt-seal"><img src={`${IMG}/seal.webp`} alt="" />{busy && <Loader2 size={30} className="animate-spin" aria-hidden />}</span>
              </button>
              {failed && <p className="lt-err lt-fail" role="alert">{failed}</p>}
            </form>
            {(['ml', 'tl', 'tr', 'bl', 'br', 'pen'] as const).map((k) => <img key={k} src={`${IMG}/${k}.webp`} alt="" className="lt-d lt-on" style={onDesk(k, k === 'ml' ? -0.13 : k === 'tl' ? -0.06 : k === 'pen' ? 0.06 : 0, k === 'pen' ? -0.1 : k === 'tl' || k === 'tr' ? -0.05 : 0)} />)}
          </div>
        </section>
      )}

      {scene === 'card' && card && <CardScene card={card} again={() => { setExtra(''); setAmount(''); setWhy(''); go('letter'); }} />}
    </div>
  );
};

/* ---------- the story card ---------- */

type Made = { url: string; file: File };

const CardScene = ({ card, again }: { card: SantaCard; again: () => void }) => {
  const [kind, setKind] = useState<CardKind>('letter');
  const [made, setMade] = useState<Partial<Record<CardKind, Made>>>({});
  const [note, setNote] = useState('');
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      for (const k of CARD_KINDS) {
        try {
          const canvas = await drawCard(k, card);
          const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.93));
          if (!live || !blob) return;
          const m = { url: canvas.toDataURL('image/jpeg', 0.93), file: new File([blob], `my-wish-to-santa-${k}.jpg`, { type: 'image/jpeg' }) };
          setMade((p) => ({ ...p, [k]: m }));
        } catch { if (live) setBroken(true); }
      }
    })();
    return () => { live = false; };
  }, [card]);

  const now = made[kind];
  const say = (m: string) => { setNote(m); window.setTimeout(() => setNote(''), 4000); };
  const save = () => {
    if (!now) return;
    const u = URL.createObjectURL(now.file);
    const a = document.createElement('a'); a.href = u; a.download = now.file.name; document.body.append(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(u), 20000);
  };
  const share = async () => {
    if (!now) return;
    if (navigator.canShare?.({ files: [now.file] })) {
      try { await navigator.share({ files: [now.file], text: CAPTION }); } catch (e) { if ((e as Error).name !== 'AbortError') save(); }
      return;
    }
    save(); say(`Card saved. Add it to your story and tag ${INSTA}.`);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(CAPTION); say('Caption copied.'); } catch { say(CAPTION); } };

  return (
    <section className="cd" aria-labelledby="cd-h">
      <div className={`cd-stage${now || broken ? ' ready' : ''}`}>
        {['box', 'front'].map((k) => <span key={k} className={`cd-box ${k}`} aria-hidden><img src={`${IMG}/${k}.webp`} alt="" style={at(k)} /></span>)}
        <div className="cd-card">
          {now ? <img src={now.url} alt={`Your wish card. ${card.label} ${card.lead} ${card.why} ${card.name}`} width={1080} height={1920} />
            : <span className="cd-wait">{broken ? 'Your wish reached Santa, but the card could not be drawn here. Open this page in Chrome or Safari.' : <Loader2 size={30} className="animate-spin" aria-label="Making your card" />}</span>}
        </div>
      </div>
      <div className="cd-side">
        <h1 id="cd-h" tabIndex={-1}>Santa has your wish</h1>
        <p className="cd-lead">Put it on your story and tag {INSTA}.</p>
        <div className="cd-pick" role="group" aria-label="Card design">
          {CARD_KINDS.map((k) => (
            <button key={k} type="button" className={k === kind ? 'on' : ''} aria-pressed={k === kind} onClick={() => setKind(k)}>
              {made[k] ? <img src={made[k]!.url} alt="" /> : <span className="cd-ph" />}{CARD_LABEL[k]}
            </button>
          ))}
        </div>
        <button type="button" className="s-btn" onClick={share} disabled={!now}><Share2 size={19} strokeWidth={2.3} aria-hidden />Share to my story</button>
        <div className="cd-row">
          <button type="button" className="s-btn line" onClick={save} disabled={!now}><Download size={18} strokeWidth={2.3} aria-hidden />Download</button>
          <button type="button" className="s-btn line" onClick={copy}><Copy size={17} strokeWidth={2.3} aria-hidden />Copy caption</button>
        </div>
        <p className="cd-note" role="status">{note && <><Check size={17} strokeWidth={2.6} aria-hidden />{note}</>}</p>
        <p className="cd-tip">Opened this inside Instagram? Press and hold the card to save it, or take a screenshot.</p>
        <button type="button" className="cd-again" onClick={again}>Send another wish</button>
      </div>
    </section>
  );
};

const CSS = `
@font-face{font-family:'La Belle Aurore';src:url(/santa/la-belle-aurore.woff2) format('woff2');font-display:swap}
.sn{color-scheme:light;--red:#c40d22;--ink:#0d0e12;--hand:'La Belle Aurore','Segoe Script','Bradley Hand',cursive;background:#fff;color:var(--ink);font-family:Archivo,system-ui,sans-serif;overflow-x:clip}
.sn h1:focus{outline:0}
.sn button{font-family:inherit}
.s-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:58px;padding:0 30px;border:0;border-radius:999px;background:var(--ink);color:#fff;font-weight:800;font-size:18px;line-height:1;cursor:pointer;transition:background .15s,transform .15s}
.s-btn:hover{background:#2a2c34}.s-btn:active{transform:scale(.98)}.s-btn:disabled{opacity:.45;cursor:default}
.s-btn.line{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink);min-height:50px;padding:0 20px;font-size:16px}.s-btn.line:hover{background:#f1f1f3}
.sn :is(button,input,select,textarea):focus-visible{outline:3px solid #2f6bff;outline-offset:3px}

/* 1. the gift box */
.sb{--gh:max(330px,min(calc(100vh - var(--ann-h,0px) - 27vw - 146px),calc(104vw * 1.2667)));display:flex;flex-direction:column;align-items:center;padding:78px 20px 34px;overflow:hidden}
@supports (height:1svh){.sb{--gh:max(330px,min(calc(100svh - var(--ann-h,0px) - 27vw - 146px),calc(104vw * 1.2667)))}}
.sb h1{align-self:stretch;margin:0;font-weight:900;font-stretch:125%;font-size:min(14.3vw,76px);line-height:.9;letter-spacing:-.035em}
.gb{position:relative;flex:none;display:block;height:var(--gh);aspect-ratio:1500/1900;margin:-26px 0 -14px;padding:0;border:0;background:none;cursor:pointer;container-type:size;-webkit-tap-highlight-color:transparent}
.gb-p{position:absolute;display:block;pointer-events:none}
.gb-p img{display:block;width:100%;height:100%}
.gb-fly{transform:translate(var(--x),var(--y)) scale(.2);will-change:transform}
.gb-slot{position:absolute;left:32.6%;width:34.8%;top:0;height:71.4%;overflow:hidden}
.gb-sheet{position:absolute;left:0;right:0;top:43.4%;bottom:0;padding:5cqw 3cqw 0 3.6cqw;box-sizing:border-box;transform:translateY(104%);background:linear-gradient(rgba(150,20,30,0) 52%,rgba(150,20,30,.36)),#fbf1de url(/santa/paper-s.webp) center/cover;border-radius:.8cqw .8cqw 0 0;color:#22315f;font-family:var(--hand);text-align:left;line-height:1.12}
.gb-dear{display:block;font-size:6.1cqw;white-space:nowrap}
.gb-typed{display:block;margin-top:1.4cqw;font-size:5.5cqw;min-height:3.4em}
.gb-typed i{display:inline-block;width:.42cqw;height:4.2cqw;margin-left:.6cqw;background:var(--red);vertical-align:-.5cqw}
.gb-seal{position:absolute;right:1.4cqw;bottom:14%;width:11.5cqw}
.gb-lidopen{opacity:0}
.gb.open .gb-fly{transform:none}
.gb.open .gb-sheet{transform:none}
.gb.open .gb-lid{opacity:0}
.gb.open .gb-lidopen{opacity:1}
.sb-go{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:440px;text-align:center}
.sb-lead{order:3;margin:2px 0 0;font-size:17px;line-height:1.4;font-weight:650;text-wrap:balance}
.sb-go .s-btn{width:100%}
.sb-pay{order:4;margin:0;font-size:15px;line-height:1.45;color:#4b4e57;text-wrap:balance}
@media (prefers-reduced-motion:no-preference){
.gb.open .gb-fly{transition:transform .95s cubic-bezier(.2,1.32,.4,1) var(--d)}
.gb.open .gb-fly img{animation:gb-bob 4.5s ease-in-out infinite alternate}
.gb.open .gb-sheet{transition:transform .95s cubic-bezier(.2,1.1,.35,1) .5s}
.gb.open .gb-lid{animation:gb-lid .8s cubic-bezier(.45,0,.35,1) both}
.gb.open .gb-lidopen{animation:gb-lidopen .8s cubic-bezier(.45,0,.35,1) both,gb-bob 5.5s ease-in-out .8s infinite alternate}
}
@keyframes gb-lid{0%{transform:none;opacity:1}22%{transform:translateY(5%) scale(1.03,.94)}62%{opacity:1}78%{opacity:0}100%{transform:translate(-35%,-145%) rotate(-27deg);opacity:0}}
@keyframes gb-lidopen{0%{transform:translate(40%,116%) rotate(27deg);opacity:0}22%{transform:translate(40%,120%) rotate(27deg);opacity:0}58%{opacity:0}76%{opacity:1}100%{transform:none;opacity:1}}
@keyframes gb-bob{from{transform:translateY(-1.6%) rotate(-1.4deg)}to{transform:translateY(2.4%) rotate(1.4deg)}}

/* what to wish for */
.sl{background:var(--red);color:#fff;padding:54px 20px 62px}
.sl-in{max-width:1180px;margin:0 auto}
.sl h2{margin:0 0 14px;font-weight:900;font-stretch:112%;font-size:clamp(30px,5vw,56px);line-height:1;letter-spacing:-.03em}
.sl ul{list-style:none;margin:0;padding:0}
.sl li{border-top:1.5px solid rgba(255,255,255,.42)}.sl li:last-child{border-bottom:1.5px solid rgba(255,255,255,.42)}
.sl li button{display:flex;align-items:center;gap:14px;width:100%;min-height:66px;padding:12px 4px;border:0;background:none;color:#fff;text-align:left;font-weight:750;font-size:clamp(20px,2.7vw,32px);line-height:1.15;letter-spacing:-.015em;cursor:pointer;transition:padding .2s,background .2s,color .2s}
.sl li span{flex:1;min-width:0}.sl li span::first-letter{text-transform:uppercase}
.sl li span{display:block}
.sl li em{flex:none;font-style:normal;font-size:14px;font-weight:800;letter-spacing:0;padding:7px 12px;border-radius:99px;background:#fff;color:var(--red)}
.sl li svg{flex:none}
@media (hover:hover){.sl li button:hover{background:#fff;color:var(--red);padding-left:20px;padding-right:20px}.sl li button:hover em{background:var(--red);color:#fff}}

/* 2. the letter */
.lt{--pw:min(calc(100vw - 36px),540px);position:relative;overflow:hidden;box-sizing:border-box;min-height:100vh;padding:calc(72px + var(--pw)*.27) 0 calc(var(--pw)*.52);background:#4b2f1c url(/santa/desk.webp) center top/cover}
.lt-paper{position:relative;width:var(--pw);margin:0 auto}
.lt-bg{position:absolute;left:-6.25%;top:-4.3%;width:112.5%;height:108.6%;max-width:none}
.lt-d{position:absolute;max-width:none;height:auto;pointer-events:none}
.lt form{position:relative;padding:calc(var(--pw)*.105) calc(var(--pw)*.088) calc(var(--pw)*.07);color:#22315f}
.lt h1{margin:0 0 calc(var(--pw)*.03);padding-bottom:calc(var(--pw)*.036);border-bottom:2px solid #ad1226;text-align:center;color:#ad1226;font-weight:850;font-stretch:118%;font-size:calc(var(--pw)*.078);line-height:1;letter-spacing:-.015em}
.lt-dear{margin:0 0 calc(var(--pw)*.02);font:400 calc(var(--pw)*.112)/1.25 var(--hand)}
.lt-f{margin-top:14px;min-width:0}
.lt-f :is(label,.lt-lb){display:block;font-size:15px;line-height:1.3;font-weight:650;color:#6a4527}
.lt-f:focus-within :is(label,.lt-lb){color:#ad1226}
.lt :is(input,textarea,.lt-line){box-sizing:border-box;width:100%;margin:0;padding:5px 2px 0;border:0;border-bottom:1.5px solid #bfa67c;border-radius:0;background:transparent;color:inherit;caret-color:#ad1226;font:400 calc(var(--pw)*.072)/1.3 var(--hand);-webkit-appearance:none;appearance:none}
/* index.css sets 16px with !important on phones, to stop iOS zooming into small fields; these are never smaller than that */
.sn.sn .lt.lt :is(input,textarea){font-size:max(16px,calc(var(--pw)*.072))!important}
.sn.sn .lt.lt input[type=email]{font-size:max(16px,calc(var(--pw)*.06))!important}
.lt :is(input,.lt-line){height:calc(var(--pw)*.128)}
/* the examples are printed, never handwritten, so they don't look like text that is already there; they go away on tap */
.lt :is(input,textarea)::placeholder{color:#7d5a35;opacity:1;font-family:Archivo,system-ui,sans-serif;font-size:16px;font-weight:500}
.lt :is(input,textarea):focus::placeholder{opacity:0}
.lt-f.bad :is(input,textarea){border-bottom-color:#c0122f}
/* the box being written in is lit up */
.lt :is(input,textarea,.lt-line):focus{outline:0;background-color:#fffdf7;border-bottom-color:#ad1226;border-radius:0;box-shadow:0 1.5px 0 #ad1226,-6px 0 0 #fffdf7,6px 0 0 #fffdf7}
.lt input:-webkit-autofill{-webkit-text-fill-color:#22315f;box-shadow:0 0 0 99px #fffdf7 inset}
.lt .lt-f textarea{--lh:calc(var(--pw)*.118);display:block;resize:none;border:0;padding:0 2px;line-height:var(--lh);background:repeating-linear-gradient(transparent 0 calc(var(--lh) - 5.5px),var(--rule,#bfa67c) calc(var(--lh) - 5.5px) calc(var(--lh) - 4px),transparent calc(var(--lh) - 4px) var(--lh))}
.lt .lt-f textarea:focus{--rule:#ad1226;border-radius:0;box-shadow:-6px 0 0 #fffdf7,6px 0 0 #fffdf7}
.lt .lt-line{display:flex;align-items:center;gap:8px;font-size:calc(var(--pw)*.067);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lt-line span{flex:1;min-width:0;white-space:nowrap}.lt-line svg{flex:none;transition:transform .18s}.lt-line[aria-expanded=true] svg{transform:rotate(180deg)}
.lt-pick{position:relative}
.lt-pick ul{position:absolute;scroll-margin:120px 0 14px;z-index:6;left:-8px;right:-8px;top:calc(100% + 8px);margin:0;padding:6px;list-style:none;background:#fff;border-radius:14px;box-shadow:0 0 0 1.5px #d9c39b,0 22px 48px -10px rgba(40,16,4,.5);outline:0}
.lt-pick li{display:flex;align-items:center;gap:10px;min-height:46px;padding:4px 12px;border-radius:9px;color:#0d0e12;font-size:17px;font-weight:650;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lt-pick li span{flex:1}.lt-pick li span::first-letter{text-transform:uppercase}.lt-pick li span{display:block}
.lt-pick li.on{background:#f6ecd9}.lt-pick li[aria-selected=true]{color:#ad1226}
.lt-pay{display:flex;align-items:flex-end;gap:14px}.lt-pay .lt-f{flex:1}
.lt-amt{display:flex;gap:8px}.lt .lt-amt .lt-line{flex:none;width:calc(var(--pw)*.115);font-size:calc(var(--pw)*.072)}
.lt-stamp{flex:none;margin:0 0 2px;padding:7px 9px;border:3px solid #b3142a;border-radius:9px;transform:rotate(-6deg);color:#b3142a;text-align:center;font-size:13px;font-weight:700;line-height:1.2}
.lt-stamp b{display:block;font-weight:900;font-stretch:112%;font-size:clamp(17px,calc(var(--pw)*.05),24px);line-height:1.1;letter-spacing:-.01em;white-space:nowrap}
.lt-hint,.lt-err{margin:5px 0 0;font-size:14px;line-height:1.35;color:#6a4527}.lt-err{color:#b3142a;font-weight:700}.lt-fail{margin-top:12px}
.lt-hp{position:absolute!important;left:-9999px;width:1px!important;height:1px!important;opacity:0}
.lt-send{position:relative;z-index:3;display:flex;align-items:center;gap:10px;width:100%;margin-top:20px;padding:0;border:0;background:none;text-align:left;color:#ad1226;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lt-send:disabled{cursor:default}
.lt-press{flex:1;min-width:0}.lt-press b{display:block;font-size:17px;line-height:1.25;font-weight:800;text-wrap:balance}.lt-press small{display:block;margin-top:5px;font-size:14px;line-height:1.4;font-weight:550;color:#6a4527}
.lt-seal{position:relative;flex:none;width:calc(var(--pw)*.345);margin:-14px calc(var(--pw)*-.045) -10px 0;transition:transform .18s cubic-bezier(.3,1.6,.5,1)}
.lt-seal img{display:block;width:100%;height:auto}
.lt-seal svg{position:absolute;left:50%;top:50%;margin:-15px;color:#fff}
.lt-send:hover .lt-seal{transform:scale(1.05) rotate(2deg)}.lt-send:active .lt-seal{transform:scale(.9)}
.lt-back{position:absolute;z-index:4;left:16px;top:calc(72px + 14px);width:46px;height:46px;display:grid;place-items:center;border:0;border-radius:50%;background:#fff;color:var(--ink);cursor:pointer;box-shadow:0 6px 18px rgba(20,8,0,.4)}
@media (prefers-reduced-motion:no-preference){
.lt-paper{animation:lt-in .7s cubic-bezier(.2,1,.3,1) both}
.lt.sent .lt-seal{animation:lt-stamp .5s cubic-bezier(.3,0,.3,1) both}
.lt.sent .lt-paper{animation:lt-out .62s cubic-bezier(.6,0,.9,.4) .43s both}
}
@keyframes lt-in{from{transform:translateY(70vh) scale(.72) rotate(-3deg)}to{transform:none}}
@keyframes lt-stamp{0%{transform:none}45%{transform:scale(1.32)}72%{transform:scale(.86)}100%{transform:none}}
@keyframes lt-out{to{transform:translateY(-130vh) scale(.6) rotate(5deg)}}

/* 3. the card */
.cd{--cw:min(66vw,28vh,340px);display:flex;flex-direction:column;align-items:center;gap:13px;padding:80px 20px 56px;overflow:hidden}
@supports (height:1svh){.cd{--cw:min(66vw,28svh,340px)}}
.cd-side{display:contents}
.cd h1{order:0;margin:0;font-weight:900;font-stretch:118%;font-size:min(7.4vw,40px);line-height:1;letter-spacing:-.035em;text-align:center}
.cd-lead{order:1;margin:-3px 0 4px;font-size:16px;line-height:1.4;color:#33353d;text-align:center}
.cd-stage{order:2;position:relative;flex:none;width:var(--cw);aspect-ratio:9/16}
.cd-card{position:relative;z-index:1;width:100%;height:100%;border-radius:calc(var(--cw)*.055);overflow:hidden;background:#f3ead9;box-shadow:0 24px 54px -14px rgba(20,8,8,.45),0 0 0 1px rgba(20,8,8,.08)}
.cd-card img{display:block;width:100%;height:100%;object-fit:cover}
.cd-wait{display:grid;place-items:center;width:100%;height:100%;padding:18px;box-sizing:border-box;text-align:center;font-size:16px;line-height:1.4}
.cd-box{position:absolute;z-index:0;left:50%;bottom:-13%;width:calc(var(--cw)*1.75);aspect-ratio:1500/1900;margin-left:calc(var(--cw)*-.875);opacity:0;pointer-events:none}
.cd-box.front{z-index:2}.cd-box img{position:absolute}
.cd-stage:not(.ready) .cd-box{opacity:1}.cd-stage:not(.ready) .cd-card{opacity:0}
.cd-pick{order:3;display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:440px;margin-top:3px}
/* the box drops behind the buttons, not over them */
.cd-pick,.cd .s-btn,.cd-row{position:relative;z-index:3}
.cd-pick button{display:flex;align-items:center;gap:11px;min-height:60px;padding:6px 12px 6px 7px;border:0;border-radius:14px;background:#f1f1f3;color:var(--ink);font-weight:750;font-size:16px;line-height:1.15;text-align:left;cursor:pointer}
.cd-pick button.on{background:#fff;box-shadow:inset 0 0 0 2.5px var(--red)}
.cd-pick img,.cd-ph{flex:none;width:27px;height:48px;border-radius:5px;background:#ddd;object-fit:cover}
.cd .s-btn{order:4;width:100%;max-width:440px}
.cd-row{order:5;display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:440px}.cd-row .s-btn{padding:0 10px}
.cd-note{order:6;display:flex;align-items:center;justify-content:center;gap:7px;min-height:22px;margin:0;font-size:15px;font-weight:700;color:#0a7a3b;text-align:center}
.cd-tip{order:7;max-width:400px;margin:0;font-size:14px;line-height:1.45;color:#5a5d66;text-align:center;text-wrap:balance}
.cd-again{order:8;min-height:44px;padding:0 10px;border:0;background:none;color:var(--red);font-weight:800;font-size:16px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
@media (prefers-reduced-motion:no-preference){
.cd-stage.ready .cd-card{animation:cd-rise 1.15s cubic-bezier(.3,1.15,.4,1) both}
.cd-stage.ready .cd-box{animation:cd-box 1.15s ease-in both}
}
@keyframes cd-rise{0%,16%{transform:translateY(33%) scale(.3)}100%{transform:none}}
@keyframes cd-box{0%,42%{opacity:1;transform:none}100%{opacity:0;transform:translateY(34%)}}

@media (min-width:900px){
.sb{--gh:min(calc(100vh - var(--ann-h,0px) - 96px),860px,58vw);display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;column-gap:2vw;max-width:1400px;margin:0 auto;padding:84px 40px 26px}
.sb h1{grid-column:1;grid-row:2;font-size:clamp(90px,10vw,142px);line-height:.88}.sb h1 span{display:block}
.gb{grid-column:2;grid-row:1/5;justify-self:center;align-self:center;margin:0}
.sb-go{grid-column:1;grid-row:3;align-items:flex-start;text-align:left;margin-top:34px;gap:18px;max-width:520px}
.sb-lead{order:0;font-size:22px;line-height:1.35}.sb-go .s-btn{width:auto;min-height:66px;padding:0 40px;font-size:20px}.sb-pay{font-size:16px}
.sl{padding:84px 40px 96px}.sl h2{margin-bottom:26px}.sl li button{min-height:80px}
.lt-f :is(label,.lt-lb){font-size:17px}.lt :is(input,textarea)::placeholder{font-size:19px}.lt-pick li{min-height:50px;font-size:19px}.lt-hint,.lt-err{font-size:16px}.lt-press b{font-size:20px}.lt-press small{font-size:16px}.lt-stamp{font-size:15px;padding:9px 13px}
.cd{--cw:min(calc((100vh - 176px)*.5625),440px);flex-direction:row;justify-content:center;align-items:center;gap:7vw;min-height:calc(100vh - 40px);padding:104px 40px 48px;box-sizing:border-box}
.cd-side{display:flex;flex-direction:column;align-items:flex-start;max-width:460px;gap:16px}
.cd h1{font-size:64px;line-height:.95;text-align:left}.cd-lead{margin:0 0 8px;font-size:20px;text-align:left}
.cd-pick button{min-height:78px;padding:8px 14px 8px 9px}.cd-pick img,.cd-ph{width:35px;height:62px}
.cd-note{justify-content:flex-start;text-align:left}.cd-tip{text-align:left}.cd-again{padding:0}
}
`;

export default SantaPage;
