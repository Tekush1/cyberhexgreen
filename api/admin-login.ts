// Vercel serverless function: admin sign-in with a per-IP limit.
//
//   POST /api/admin-login { email, password }
//        -> 200 { access_token }                 password right (admin allow-list is checked by the page after)
//        -> 401 { error, left }                   password wrong; `left` = tries left this hour from this IP
//        -> 429 { error, retry_after }            this IP got the password wrong twice in the last hour
//
// Two wrong passwords from one IP within an hour lock that IP for the rest of that hour
// (public.admin_login_gate, PAYMENTS_DB_SECRET). The password goes straight to Supabase Auth and is never stored.

import { clientIp, db } from '../server/payments.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mins = (s: number) => Math.max(1, Math.ceil(s / 60));

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !anon || !process.env.PAYMENTS_DB_SECRET) return res.status(503).json({ error: 'Sign-in is not set up.' });

  const b = typeof req.body === 'object' && req.body ? req.body : {};
  const email = String(b.email || '').trim().toLowerCase().slice(0, 200);
  const password = String(b.password || '').slice(0, 200);
  if (!EMAIL_RE.test(email) || !password) return res.status(400).json({ error: 'Enter your email and password.' });

  const ip = clientIp(req);
  let wait = 0;
  try { wait = Number(await db<number>('admin_login_gate', { p_ip: ip, p_action: 'check' })) || 0; }
  catch { return res.status(503).json({ error: 'Sign-in is unavailable right now. Try again in a minute.' }); }
  if (wait > 0) {
    return res.status(429).json({ error: `Too many wrong passwords from this network. Try again in ${mins(wait)} minutes.`, retry_after: wait });
  }

  const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: anon, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data: any = await r.json().catch(() => ({}));
  if (r.ok && data.access_token) return res.status(200).json({ access_token: data.access_token });

  // Wrong password (or unknown email): count it against this IP.
  let after = 0;
  try { after = Number(await db<number>('admin_login_gate', { p_ip: ip, p_action: 'fail' })) || 0; } catch { /* still refuse below */ }
  if (after > 0) {
    return res.status(429).json({ error: `Too many wrong passwords from this network. Try again in ${mins(after)} minutes.`, retry_after: after });
  }
  return res.status(401).json({ error: 'Invalid email or password. One more wrong try locks sign-in from this network for an hour.', left: 1 });
}
