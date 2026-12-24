import type { SantaCard } from '../../content/santa';

/* The story card of cyberhx.com/santa: 1080 x 1920, drawn on a canvas over /santa/card-letter.webp or
   /santa/card-gift.webp (the art, logo and address are already in the picture; only the wish and the name are drawn).
   All words stay clear of the top and bottom 250 px, which Instagram covers with its own buttons. */

export type CardKind = 'letter' | 'gift';
export const CARD_KINDS: CardKind[] = ['letter', 'gift'];
export const CARD_LABEL: Record<CardKind, string> = { letter: 'Letter', gift: 'Gift box' };

const HAND = '"La Belle Aurore","Segoe Script","Bradley Hand",cursive';
const SANS = 'Archivo,system-ui,sans-serif';

const loadImg = (src: string) => new Promise<HTMLImageElement>((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = src; });

/** Breaks text into lines no wider than max; a single word that is too long is broken too. */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (let w of text.split(/[ \t\r\n]+/).filter(Boolean)) {
    while (ctx.measureText(w).width > max) {
      let n = w.length;
      while (n > 1 && ctx.measureText(w.slice(0, n)).width > max) n--;
      if (line) { lines.push(line); line = ''; }
      lines.push(w.slice(0, n)); w = w.slice(n);
    }
    const t = line ? `${line} ${w}` : w;
    if (!line || ctx.measureText(t).width <= max) line = t; else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

const wordsFit = (ctx: CanvasRenderingContext2D, text: string, max: number) => text.split(/[ \t\r\n]+/).every((w) => ctx.measureText(w).width <= max);

/** One line that always fits: smaller first, then cut with an ellipsis. */
function oneLine(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, font: (px: number) => string, from: number, to: number) {
  let s = from;
  for (; s > to; s -= 2) { ctx.font = font(s); if (ctx.measureText(text).width <= max) break; }
  ctx.font = font(s);
  let t = text;
  while (t.length > 1 && ctx.measureText(t).width > max) t = `${t.replace(/…$/, '').slice(0, -1)}…`;
  ctx.fillText(t, x, y);
}

function setFont(ctx: CanvasRenderingContext2D, font: string, stretch = '') {
  ctx.font = font;
  // Browsers that don't know the width keyword keep the font set above.
  if (stretch) ctx.font = font.replace(/^(\d+) /, `$1 ${stretch} `);
}

const letter = (ctx: CanvasRenderingContext2D, c: SantaCard) => {
  const x = 224, width = 690, bottom = 1322;
  ctx.fillStyle = '#22315f';
  const text = [c.intro, c.lead, c.why].filter(Boolean).join(' ');
  let size = 70, lines: string[] = [];
  for (; size >= 40; size -= 2) {
    ctx.font = `400 ${size}px ${HAND}`;
    lines = wrap(ctx, text, width);
    if (700 + lines.length * size * 1.32 + 150 <= bottom && (size <= 50 || wordsFit(ctx, text, width))) break;
  }
  let y = 700 + size;
  for (const l of lines) { ctx.fillText(l, x, y); y += size * 1.32; }
  oneLine(ctx, `Love, ${c.name}`, x, Math.min(bottom, y + 62), width, (px) => `400 ${px}px ${HAND}`, 84, 44);
};

const gift = (ctx: CanvasRenderingContext2D, c: SantaCard) => {
  const x = 248, width = 590, top = 640, room = 490;
  const head = c.lead || c.why, sub = c.lead ? c.why : '';
  let size = 80, small = 36, a: string[] = [], b: string[] = [], h = 0;
  for (; size >= 36; size -= 2) {
    small = Math.max(30, Math.min(38, size * 0.6));
    setFont(ctx, `900 ${size}px ${SANS}`, 'semi-expanded'); a = wrap(ctx, head, width);
    const whole = wordsFit(ctx, head, width);
    ctx.font = `600 ${small}px ${SANS}`; b = sub ? wrap(ctx, sub, width) : [];
    h = (c.label ? 58 : 0) + a.length * size * 1.03 + (b.length ? 18 + b.length * small * 1.28 : 0) + 68;
    if (h <= room && (whole || size <= 46)) break;
  }
  let y = top;
  if (c.label) { ctx.fillStyle = '#b30f25'; ctx.font = `800 36px ${SANS}`; ctx.fillText(c.label, x, y + 34); y += 58; }
  ctx.fillStyle = '#0d0e12'; setFont(ctx, `900 ${size}px ${SANS}`, 'semi-expanded');
  for (const l of a) { ctx.fillText(l, x, y + size * 0.8); y += size * 1.03; }
  if (b.length) { y += 18; ctx.fillStyle = '#33353d'; ctx.font = `600 ${small}px ${SANS}`; for (const l of b) { ctx.fillText(l, x, y + small * 0.86); y += small * 1.28; } }
  ctx.fillStyle = '#0d0e12'; oneLine(ctx, c.name, x, y + 56, width, (px) => `800 ${px}px ${SANS}`, 40, 28);
};

export async function drawCard(kind: CardKind, c: SantaCard): Promise<HTMLCanvasElement> {
  const words = `${c.label} ${c.lead} ${c.why} ${c.name} Love,`;
  const [bg] = await Promise.all([
    loadImg(`/santa/card-${kind}.webp`),
    document.fonts?.load(`400 70px "La Belle Aurore"`, words).catch(() => undefined),
    document.fonts?.load(`900 80px Archivo`, words).catch(() => undefined),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1920;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bg, 0, 0, 1080, 1920);
  ctx.textBaseline = 'alphabetic';
  (kind === 'letter' ? letter : gift)(ctx, c);
  return canvas;
}
