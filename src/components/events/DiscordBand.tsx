import { ArrowUpRight, MessagesSquare } from 'lucide-react';
import { DISCORD_URL } from '../../data/community';

/* "Mission Control" card for the Beyond the Earth Discord, where CyberHx talks to teams.
   Full size under the event hero; compact in the registration side panel. The whole card is the link.
   Scoped class names (not Tailwind), so the automatic light theme leaves the colours as designed. */

export const DiscordBand = ({ compact = false }: { compact?: boolean }) => (
  <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={compact ? 'dc dc-compact' : 'dc'}>
    <style>{CSS}</style>
    <span className="dc-ic"><MessagesSquare size={compact ? 20 : 26} aria-hidden /></span>
    <span className="dc-body">
      <span className="dc-eyebrow">Mission Control · Discord</span>
      <b className="dc-t">{compact ? 'Join the CyberHx Discord' : 'All official updates happen on Discord'}</b>
      <span className="dc-s">
        {compact
          ? 'Start times, rule updates and help from our team.'
          : 'Start times, rule updates, hints, finding teammates and help from the CyberHx team. Join before the qualifier so you never miss a message.'}
      </span>
    </span>
    {compact ? <ArrowUpRight className="dc-go" size={18} aria-hidden /> : <span className="dc-btn">Join the Discord <ArrowUpRight size={17} aria-hidden /></span>}
  </a>
);

const CSS = `
.dc{display:flex;align-items:center;gap:20px;padding:24px 26px;border-radius:26px;background:linear-gradient(135deg,#5865F2 0%,#4650c9 100%);color:#fff;
  text-decoration:none;font-family:Inter,'Archivo',system-ui,sans-serif;box-shadow:0 26px 54px -28px rgba(70,80,201,.75);transition:transform .15s,box-shadow .2s}
.dc:hover{transform:translateY(-2px);box-shadow:0 32px 64px -28px rgba(70,80,201,.9)}
.dc-ic{flex:none;width:58px;height:58px;border-radius:17px;display:grid;place-items:center;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22)}
.dc-body{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}
.dc-eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.dc-t{font-size:23px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
.dc-s{font-size:14.5px;line-height:1.55;color:rgba(255,255,255,.84);max-width:640px}
.dc-btn{flex:none;display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 24px;border-radius:15px;background:#fff;color:#3b44b0;font-weight:750;font-size:15.5px;white-space:nowrap;
  box-shadow:0 10px 24px -12px rgba(0,0,0,.35)}
@media(max-width:720px){.dc{flex-direction:column;align-items:flex-start;padding:22px}.dc-btn{width:100%;justify-content:center}.dc-t{font-size:20px}}
.dc-compact{padding:15px 16px;gap:13px;border-radius:20px;flex-direction:row !important;align-items:center !important}
.dc-compact .dc-ic{width:46px;height:46px;border-radius:13px}
.dc-compact .dc-eyebrow{font-size:10.5px}.dc-compact .dc-t{font-size:16px}.dc-compact .dc-s{font-size:12.8px}
.dc-go{flex:none;opacity:.85}
`;
