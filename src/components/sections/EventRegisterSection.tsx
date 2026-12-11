import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HomeReferralBoard } from './HomeReferralBoard';
import { HomeAttendingBand } from './HomeAttendingBand';

/* Home: registration call for Null Origin: Beyond the Earth (took the ambassador section's place).
   Same poster style: an outlined word over a solid one; three sample boarding passes on the right. */

export const EventRegisterSection = () => (
  <>
  <section aria-labelledby="bte-h" className="border-t border-white/[0.06] bg-[#070b15]">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:px-8">
      <div className="min-w-0">
        <p className="text-[15px] text-white/55">Null Origin: Beyond the Earth · 27 February 2027 · Registrations open</p>
        <p aria-hidden="true" className="font-display mt-5 text-[3.4rem] leading-[0.86] min-[420px]:text-[4.5rem] sm:text-[6.5rem]">
          <span className="block text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.9)]">REGISTER</span>
          <span className="block text-white">NOW.</span>
        </p>
        <h2 id="bte-h" className="font-display mt-7 max-w-xl text-2xl leading-tight sm:text-3xl">A 12-hour space security CTF qualifier round, open to the world. 04:30 to 16:30 UTC.</h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-white/60">
          SATCOM, RF & SDR, orbital mechanics and GNSS, plus pwn, web, reverse engineering, crypto, forensics and OSINT. Online and free to play, for teams of 1 to 4 from anywhere on Earth.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/beyond-the-earth?registrationform" className="btn btn-mono">Register your team <ArrowRight size={17} /></Link>
          <Link to="/events/beyond-the-earth" className="btn btn-ghost">Event details</Link>
        </div>
      </div>
      <Link to="/beyond-the-earth?registrationform" aria-label="Register and get your boarding pass" className="relative mx-auto block w-[94%] max-w-[560px]" style={{ paddingBottom: 56 }}>
        {/* Three sample passes, fanned: what every registered player gets. */}
        <span className="relative block" style={{ aspectRatio: '1120 / 820' }}>
          {[
            { src: '/events/pass-sample-3.webp', style: { top: '2%', transform: 'rotate(4deg) translateX(5%)' } },
            { src: '/events/pass-sample-2.webp', style: { top: '27%', transform: 'rotate(-3deg) translateX(-4%)' } },
            { src: '/events/pass-sample-1.webp', style: { top: '52%', transform: 'rotate(2deg) translateX(2%)' } },
          ].map((p) => (
            <img key={p.src} src={p.src} alt="" width={1120} height={389} loading="lazy"
              style={{ position: 'absolute', left: 0, width: '100%', height: 'auto', filter: 'drop-shadow(0 24px 30px rgba(0,0,0,.35))', ...p.style }} />
          ))}
        </span>
        <span style={{ position: 'absolute', left: '50%', bottom: 0, transform: 'translateX(-50%)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 18px', borderRadius: 999, background: '#111317', color: '#fff', fontSize: 14.5, fontWeight: 650, fontFamily: "Inter, 'Archivo', system-ui, sans-serif", boxShadow: '0 12px 30px -12px rgba(0,0,0,.5)' }}>
          Every player gets a verified boarding pass <ArrowRight size={15} />
        </span>
      </Link>
    </div>
  </section>
  <HomeAttendingBand />
  <HomeReferralBoard />
  </>
);

export default EventRegisterSection;
