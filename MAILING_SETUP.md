# Mailing setup: subscribers, event blasts, notifications

Admin → **Campaigns** sends event announcements, reminders, newsletters and notifications.
Admin → **Subscribers** holds the mailing list (website sign-ups + imported lists).
The footer of every page has a **Subscribe** box, and every promotional email has an **Unsubscribe** link (`/unsubscribe`).

Sending is split across several free email services. Each one is optional: it is used only when its API key is in Vercel.
The app counts how many emails each service sent today / this month and never goes over its free limit.
When one service is full or broken, the rest of the list moves to the next one automatically.
If every connected service is full, the campaign pauses; press **Continue** the next day.

## 1. Database (once)

Supabase → SQL Editor → paste `supabase/mailing.sql` → **Run**.

## 2. Services and limits (free plans, no card)

| Service | Free limit | Used first for | Sending domain / address | Status (14 Oct) |
|---|---|---|---|---|
| Sender (sender.net) | 15,000 / month, no daily cap | Payment receipts; OTPs and confirmations (backup). Never campaigns | `events@cyberhx.com` (root domain) | key set |
| Brevo | 300 / day | Campaigns: event blasts, newsletters | `mail@n1.cyberhx.com` (n1 is delegated to Brevo nameservers) | verified, DKIM + DMARC ok |
| Mailgun | 100 / day | Campaigns: notifications, Simple style | `alerts@n3.cyberhx.com` | key set |
| Mailjet | 200 / day, 6,000 / month | OTPs and confirmations (backup). Never campaigns | `alerts@notification.cyberhx.com` | not set up |
| Mailtrap | 150 / day, 4,000 / month | OTPs and confirmations (first choice), Outreach. Never campaigns | `alerts@n2.cyberhx.com` | not set up |
| Maileroo | 3,000 / month | OTPs and confirmations (backup). Never campaigns | `alerts@n5.cyberhx.com` | not set up |
| SMTP2GO | 1,000 / month | Backup | `alerts@n6.cyberhx.com` | not set up |
| AhaSend | 1,000 / month | Backup | `alerts@n7.cyberhx.com` | not set up |
| Resend | 100 / day | Meeting and interview emails. Never campaigns | `team@mail.cyberhx.com` | live |
| Resend #2 (Pinaka) | 100 / day, 3,000 / month | Only when sending as **Pinaka CTF** | `mail@pinakactf.com` | add `RESEND2_API_KEY` |

MailerLite (n4.cyberhx.com) is **not** used: its free plan does not allow sending through the API. Use it from its own dashboard if you like.

All replies go to **mail@cyberhx.com** (fixed in code: `DEFAULT_REPLY_TO` in server/mailer.ts).

**Campaigns never use the services that send OTPs and confirmations** (owner's rule, 25 Dec 2026). OTP codes and registration
confirmations always go from `events@cyberhx.com` through Mailtrap → Maileroo → Sender → Mailjet (`EVENT_ORDER` in
server/mailer.ts), and Resend is kept for meeting emails. `TEAM_ONLY` keeps all five away from campaigns, and the router also
refuses any service whose From address is `events@cyberhx.com`.

Order per type for campaigns (unconnected services are skipped):

- Event blast and newsletter: Brevo → Mailgun → SMTP2GO → AhaSend
- Notification, and every email in the Simple style: Mailgun → SMTP2GO → AhaSend → Brevo

One account per service. Do not open several free accounts on the same service: their terms forbid it and they can close all of them.

## 3. For each service

1. Make a free account.
2. Add its sending subdomain (table above) under Domains / Senders.
3. Copy the DNS records it shows (TXT / CNAME / MX) into **Cloudflare → DNS** for cyberhx.com. Set CNAMEs to **DNS only** (grey cloud).
4. Wait until the service says the domain is **verified**.
5. Create an API key and add it in **Vercel → Project → Settings → Environment Variables** (never in the code or a chat).
6. Vercel → Deployments → **Redeploy** so the new keys load.
7. Admin → Campaigns → **Sending power** shows the service as connected. Send a test to yourself.

## 4. Environment variables

| Variable | Service | Where to find it |
|---|---|---|
| `SENDER_API_KEY` | Sender | Settings → API access tokens |
| `BREVO_API_KEY` | Brevo | SMTP & API → API keys |
| `MAILGUN_API_KEY` (+ optional `MAILGUN_DOMAIN`, default n3.cyberhx.com; `MAILGUN_REGION=eu` for EU accounts) | Mailgun | Settings → API keys (Private API key) |
| `MAILJET_API_KEY` + `MAILJET_SECRET_KEY` | Mailjet | Account settings → API key management |
| `MAILTRAP_API_KEY` | Mailtrap | Sending → API tokens (sending token for your domain) |
| `MAILEROO_API_KEY` | Maileroo | Domains → your domain → Sending key |
| `SMTP2GO_API_KEY` | SMTP2GO | Sending → API keys |
| `AHASEND_API_KEY` + `AHASEND_ACCOUNT_ID` | AhaSend | API keys (needs `messages:send`), account ID from the dashboard |
| `RESEND_API_KEY` | Resend | already set |
| `RESEND2_API_KEY` (+ optional `RESEND2_FROM`, `RESEND2_REPLY_TO`) | Resend account #2 for pinakactf.com | Resend → API Keys (Sending access is enough) |

Optional:

- `<SERVICE>_FROM` changes the sender, e.g. `BREVO_FROM="CyberHx <news@subscriber.cyberhx.com>"`. It must be on a domain verified in that service.
- `<SERVICE>_DAILY_LIMIT` / `<SERVICE>_MONTHLY_LIMIT` change a limit (`none` = no limit), e.g. after upgrading a plan.
- `MAIL_REPLY_TO`: where replies go. Default `CyberHx <mail@cyberhx.com>`.
- `SITE_URL` (default `https://cyberhx.com`) for unsubscribe links.

## 5. Before a big event

- **Warm up** new subdomains: for 2–3 weeks before the event, send small campaigns (newsletter, reminders) so mail providers learn the domain. Sending 2,000 from a brand-new domain on day one lands in spam.
- Add a DMARC record for cyberhx.com if you haven't: `TXT _dmarc  v=DMARC1; p=none; rua=mailto:you@cyberhx.com`.
- Send a test to a Gmail and an Outlook address and check it lands in Inbox, not Spam/Promotions.
- Import registrants with a tag (e.g. `ctf-oct-2026`, Subscribers box unticked). Then send the reminder / "we're live" / thank-you emails to that group as **Notifications**.
- Promotional emails (Event blast, Newsletter) only go to people who agreed to hear from CyberHx. They always carry an unsubscribe link and one-click unsubscribe headers, and skip anyone who unsubscribed.

## Limits reset

Counters reset at 00:00 UTC (05:30 IST) daily and on the 1st of each month. Services count on their own clocks too, so a few emails may still be refused near the edge; those stay queued and go out when you press **Continue**.
