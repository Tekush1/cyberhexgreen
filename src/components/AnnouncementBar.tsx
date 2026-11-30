import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { splitLang } from '../i18n/locales';

/* Thin strip above the navigation: Beyond the Earth 2027 registration. Dismissible (remembered in this browser).
   Sets --ann-h on <html> so the fixed nav, the mobile menu and <main> move down by the strip's height.
   Inline colours, so the automatic light theme leaves it black. */

const KEY = 'ann-bte27-closed';
const HIDE_ON = ['/beyond-the-earth', '/admin'];

export const AnnouncementBar = () => {
  const { pathname } = useLocation();
  const path = splitLang(pathname).path;
  const [closed, setClosed] = useState(() => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } });
  const show = !closed && !HIDE_ON.some((p) => path.startsWith(p));

  useEffect(() => {
    document.documentElement.style.setProperty('--ann-h', show ? '38px' : '0px');
  }, [show]);

  if (!show) return null;
  const close = () => { setClosed(true); try { localStorage.setItem(KEY, '1'); } catch { /* private mode */ } };

  return (
    <div style={{ position: 'relative', height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0b0b0d', color: '#fff', fontFamily: "Inter, 'Archivo', system-ui, sans-serif", fontSize: 13.5, padding: '0 44px' }}>
      <Link to="/beyond-the-earth?registrationform" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: '#fff', textDecoration: 'none', minWidth: 0 }}>
        <span aria-hidden style={{ width: 7, height: 7, borderRadius: '50%', background: '#34c759', boxShadow: '0 0 0 4px rgba(52,199,89,.25)', flex: 'none' }} />
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <b style={{ fontWeight: 700 }}><span className="ann-long">Null Origin: </span>Beyond the Earth 2027</b>
          <span className="ann-long" style={{ color: 'rgba(255,255,255,.62)' }}> · Registrations open · Free</span>
        </span>
        <span style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3, whiteSpace: 'nowrap', flex: 'none' }}>Register →</span>
      </Link>
      <button type="button" onClick={close} aria-label="Dismiss announcement"
        style={{ position: 'absolute', right: 8, top: 5, width: 28, height: 28, display: 'grid', placeItems: 'center', border: 0, borderRadius: 999, background: 'transparent', color: 'rgba(255,255,255,.6)', cursor: 'pointer' }}>
        <X size={15} />
      </button>
      <style>{'@media (max-width:640px){.ann-long{display:none}}'}</style>
    </div>
  );
};
