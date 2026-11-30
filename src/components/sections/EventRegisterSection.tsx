import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* Home: registration call for Null Origin: Beyond the Earth (took the ambassador section's place).
   Same poster style: an outlined word over a solid one; the astronaut photo with the boarding-pass card on the right. */

export const EventRegisterSection = () => (
  <section aria-labelledby="bte-h" className="border-t border-white/[0.06] bg-[#070b15]">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:px-8">
      <div className="min-w-0">
        <p className="text-[15px] text-white/55">Null Origin: Beyond the Earth · February 2027 · Registrations open</p>
        <p aria-hidden="true" className="font-display mt-5 text-[4.5rem] leading-[0.86] sm:text-[6.5rem]">
          <span className="block text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.9)]">REGISTER</span>
          <span className="block text-white">NOW.</span>
        </p>
        <h2 id="bte-h" className="font-display mt-7 max-w-xl text-2xl leading-tight sm:text-3xl">A 24-hour space security CTF, open to the world.</h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-white/60">
          Satellites, ground stations and telemetry, plus web, crypto, forensics, OSINT and pwn. Online and free to play, for teams of 1 to 4 from anywhere on Earth.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/beyond-the-earth?registrationform" className="btn btn-mono">Register your team <ArrowRight size={17} /></Link>
          <Link to="/events/beyond-the-earth" className="btn btn-ghost">Event details</Link>
        </div>
      </div>
      <Link to="/beyond-the-earth?registrationform" aria-label="Register for Beyond the Earth" className="relative mx-auto block w-full max-w-[440px] overflow-hidden"
        style={{ aspectRatio: '4 / 5', borderRadius: 28, background: '#000', boxShadow: '0 40px 80px -30px rgba(0,0,0,.6)' }}>
        <img src="/events/bte-astronaut.jpg" alt="" width={1672} height={941} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '28% 40%' }} />
        <span style={{ position: 'absolute', left: 14, right: 14, bottom: 14, display: 'flex', gap: 12, alignItems: 'center', padding: 10, borderRadius: 16, background: 'rgba(0,0,0,.6)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', color: '#fff', fontFamily: "Inter, 'Archivo', system-ui, sans-serif" }}>
          <img src="/events/bte-pass-template.jpg" alt="" width={52} height={52} loading="lazy" style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', objectPosition: '50% 62%', background: '#fff', flex: 'none' }} />
          <span style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 13, lineHeight: 1.35 }}>
            <b style={{ fontSize: 14.5 }}>Your own boarding pass</b>
            <span style={{ color: 'rgba(255,255,255,.65)' }}>Every player gets a verified mission pass to share</span>
          </span>
        </span>
      </Link>
    </div>
  </section>
);

export default EventRegisterSection;
