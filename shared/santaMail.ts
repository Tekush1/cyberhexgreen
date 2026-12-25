// The Santa email (cyberhx.com/santa, Christmas 2026): white, with the page's own art. Used by campaignTemplates.ts.
// Plain TypeScript, like emailTemplates.ts, so it runs the same in the browser and in a Vercel function.
//
// Every light surface is painted twice, as a colour and as a gradient: phones in dark mode recolour the first, never the second.

import { esc, reasonOf, safeUrl, stopLine, BRANDS, type Layout } from './emailTemplates.js';

const IMG = 'https://cyberhx.com/santa';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const paint = (c: string) => `background:${c};background-color:${c};background-image:linear-gradient(${c},${c})`;

export const SANTA_LINK = 'https://cyberhx.com/santa';
export const santaBody = (brand: string) => [
  `Merry Christmas from ${brand}! This year Santa is reading cybersecurity wishes.`,
  'Write him a letter and press the wax seal. You get your wish as a card for your Instagram story.',
];
/** For the simple version of the email, where there are no pictures. */
export const SANTA_IDEAS = 'You can wish for a job at your dream company, a Pentest Lab voucher (we will pay, if Santa picks your wish), a company you want to see at Null Origin, or your goal for 2027.';

const IDEAS: [string, string, string][] = [
  ['job', 'A job at your dream company', ''],
  ['voucher', 'A Pentest Lab voucher', 'We will pay, if Santa picks your wish.'],
  ['company', 'A company you want to see at Null Origin', ''],
  ['goal', 'Your cybersecurity goal for 2027', ''],
];

const tile = ([img, title, small]: [string, string, string]) =>
  `<td width="50%" valign="top" align="center" style="width:50%;padding:18px 12px 20px;${paint('#f6f6f8')};border-radius:16px;">
<img src="${IMG}/mail-${img}.png" width="80" height="80" alt="" style="display:block;margin:0 auto 10px;border:0;">
<span style="font-size:15px;line-height:1.35;font-weight:700;color:#111111;">${esc(title)}</span>${small ? `<br><span style="font-size:13px;line-height:1.4;color:#55565c;">${esc(small)}</span>` : ''}</td>`;

/** `ideas`: show the four example wishes (off when the sender wrote their own message). */
export function santaLayout(o: Layout, ideas: boolean) {
  const B = BRANDS[o.brand || 'cyberhx'];
  const url = safeUrl(o.cta?.url) || SANTA_LINK;
  const href = esc(url);
  const text = (t: string, css = '') => `<p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#26272c;${css}">${esc(t).replace(/\n/g, '<br>')}</p>`;
  const row = (html: string, css: string) => `<tr><td style="${css}">${html}</td></tr>`;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><style>:root{color-scheme:light only;supported-color-schemes:light only}</style><title>${esc(o.heading)}</title></head>
<body style="margin:0;padding:0;${paint('#ffffff')};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${paint('#ffffff')};"><tr><td align="center" style="padding:0;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;font-family:${FONT};${paint('#ffffff')};">
${row(`<a href="${href}" style="color:#111111;text-decoration:none;"><img src="${IMG}/mail-box.jpg" width="600" alt="${esc(o.heading)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;font:800 34px/1.2 ${FONT};color:#111111;text-align:center;"></a>`, 'padding:0;')}
${row(`${o.paragraphs.filter(Boolean).map((t) => text(t)).join('')}
<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:14px auto 0;"><tr><td align="center" style="border-radius:999px;${paint('#c40d22')};"><a href="${href}" style="display:inline-block;padding:17px 36px;font-size:17px;line-height:1.2;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(o.cta?.label || 'Write my wish')}</a></td></tr></table>`, 'padding:10px 28px 30px;')}
${o.note?.trim() ? row(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${paint('#fdf3e1')};border-radius:14px;"><tr><td style="padding:16px 18px;font-size:16px;line-height:1.55;color:#5a3a1c;">${esc(o.note.trim()).replace(/\n/g, '<br>')}</td></tr></table>`, 'padding:0 28px 26px;') : ''}
${ideas ? row(`<p style="margin:0 0 4px;font-size:21px;line-height:1.25;font-weight:800;letter-spacing:-.01em;color:#111111;text-align:center;">What can you wish for?</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="12" style="border-collapse:separate;border-spacing:12px;font-family:${FONT};"><tr>${IDEAS.slice(0, 2).map(tile).join('')}</tr><tr>${IDEAS.slice(2).map(tile).join('')}</tr></table>`, 'padding:0 12px 24px;') : ''}
${row(`<p style="margin:0;font-size:21px;line-height:1.25;font-weight:800;letter-spacing:-.01em;color:#111111;text-align:center;">Your wish comes back as a card</p>
<a href="${href}" style="color:#111111;text-decoration:none;"><img src="${IMG}/mail-cards.jpg" width="600" alt="Two story cards: a letter to Santa and a gift box" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a>`, 'padding:0;')}
${row(`${text('Put it on your story and tag @cyberhx__. Santa picks which wishes come true.', 'text-align:center;')}
<p style="margin:24px 0 0;font-size:16px;line-height:1.55;color:#26272c;">Merry Christmas,<br>${o.signer ? `<b>${esc(o.signer)}</b><br>` : ''}Team ${esc(B.name)}</p>`, 'padding:4px 28px 28px;')}
${row(`<p style="margin:0;font-size:13px;line-height:1.6;color:#6b6c73;text-align:center;"><a href="${B.url}" style="color:#6b6c73;">${B.site}</a><br>Questions? Just reply to this email.${
    o.replyToStop ? `<br>${esc(stopLine(o))}` : safeUrl(o.unsubscribeUrl) ? `<br>You are getting this because ${esc(reasonOf(o))}. <a href="${esc(safeUrl(o.unsubscribeUrl))}" style="color:#6b6c73;text-decoration:underline;">Unsubscribe</a>` : ''
  }</p>`, 'padding:18px 28px 34px;border-top:1px solid #ececf0;')}
</table></td></tr></table>
</body></html>`;
}
