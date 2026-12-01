// Boarding pass as a PNG, drawn on the server (same layout as drawPass in src/components/events/BoardingPass.tsx).
// Used by the confirmation email: <img src="https://cyberhx.com/api/event-page?view=pass-image&slug=…&code=…">.
// Fonts: Inter ExtraBold/Bold (SIL Open Font License) in server/fonts. Text widths are measured with opentype.js,
// then the SVG is rendered with resvg. Output is the ticket only (no poster around it), 1400 x 496.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import opentype from 'opentype.js';
import QRCode from 'qrcode';
import { COUNTRIES, COUNTRY_CODES } from '../src/data/countries.js';
import { EVENT_COUNTRIES } from '../src/data/eventCountries.js';
import { alpha3 } from '../src/data/alpha3.js';

const ROOT = process.cwd();
const FONT_XB = join(ROOT, 'server/fonts/Inter-ExtraBold.otf');
const FONT_B = join(ROOT, 'server/fonts/Inter-Bold.otf');
let fonts: { xb: opentype.Font; b: opentype.Font; tpl: string } | null = null;
const load = () => {
  if (!fonts) {
    const ab = (f: string) => { const b = readFileSync(f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
    fonts = {
      xb: opentype.parse(ab(FONT_XB)),
      b: opentype.parse(ab(FONT_B)),
      tpl: `data:image/jpeg;base64,${readFileSync(join(ROOT, 'public/events/bte-pass-template.jpg')).toString('base64')}`,
    };
  }
  return fonts;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const countryCode = (name: string) => {
  const n = (name || '').trim().toLowerCase();
  return (EVENT_COUNTRIES.find((c) => c.name.toLowerCase() === n) || COUNTRIES.find((c) => c.name.toLowerCase() === n))?.code || '';
};
export const missionIdFor = (country: string, code: string) => `BTE27-${alpha3(countryCode(country)) || 'INT'}-${code}`;

export interface PassData { slug: string; team: string; code: string; name: string; country: string; teamNo: number | null; date: string }

export async function renderPassPng(p: PassData): Promise<Buffer> {
  const { xb, b, tpl } = load();
  const width = (f: opentype.Font, t: string, size: number, spacing = 0) => f.getAdvanceWidth(t, size) + spacing * Math.max(0, [...t].length - 1);
  const fit = (f: opentype.Font, t: string, max: number, w: number) => { let s = max; while (s > 12 && width(f, t, s) > w) s--; return s; };

  const iso2 = countryCode(p.country);
  const a3 = alpha3(iso2) || 'INT';
  const id = missionIdFor(p.country, p.code);
  const verify = `https://cyberhx.com/${p.slug}/verify?id=${encodeURIComponent(id)}&n=${encodeURIComponent(p.name)}`;
  const qr = await QRCode.toString(verify, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } });
  const qrUri = `data:image/svg+xml;base64,${Buffer.from(qr).toString('base64')}`;
  let flagUri = '';
  if (iso2 && COUNTRY_CODES.includes(iso2)) {
    try { flagUri = `data:image/svg+xml;base64,${readFileSync(join(ROOT, 'public/flags', `${iso2}.svg`)).toString('base64')}`; } catch { /* no flag */ }
  }

  let cs = 66;
  while (cs > 40 && 126 + width(xb, a3, cs) + 12 + 66 > 350) cs--;
  const aw = width(xb, a3, cs);
  const cname = (p.country || 'International').toUpperCase();
  const cSize = fit(b, cname, 18, 190);
  const cGap = cname.length > 10 ? 2 : 5;
  const val = (t: string, x: number, w: number) => {
    const u = t.toUpperCase();
    return `<text x="${x}" y="870" font-family="Inter" font-weight="800" font-size="${fit(xb, u, 23, w)}">${esc(u)}</text>`;
  };
  const flight = p.teamNo ? `HX-${String(p.teamNo).padStart(4, '0')}` : 'HX-0000';
  const idSize = fit(xb, id, 21, 212);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1140" height="404" viewBox="58 524 1140 404">
  <image href="${tpl}" x="0" y="0" width="1254" height="1254"/>
  <text x="126" y="743" font-family="Inter" font-weight="800" font-size="${cs}">${esc(a3)}</text>
  ${flagUri ? `<clipPath id="fc"><rect x="${126 + aw + 12}" y="699" width="66" height="44" rx="5"/></clipPath><image href="${flagUri}" x="${126 + aw + 12}" y="699" width="66" height="44" preserveAspectRatio="xMidYMid slice" clip-path="url(#fc)"/>` : ''}
  <text x="128" y="776" font-family="Inter" font-weight="700" font-size="${cSize}" letter-spacing="${cGap}">${esc(cname)}</text>
  ${val(flight, 121, 115)}${val(p.name, 274, 196)}${val(p.team, 512, 126)}${val(p.date, 676, 196)}
  <image href="${qrUri}" x="966" y="648" width="156" height="156"/>
  <rect x="925" y="843" width="244" height="44" rx="22" fill="#000"/>
  <text x="1047" y="873" text-anchor="middle" fill="#fff" font-family="Inter" font-weight="800" font-size="${idSize}">${esc(id)}</text>
</svg>`;
  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1400 },
    font: { fontFiles: [FONT_XB, FONT_B], loadSystemFonts: false, defaultFontFamily: 'Inter' },
    background: 'rgba(255,255,255,1)',
  }).render().asPng();
  return Buffer.from(png);
}
