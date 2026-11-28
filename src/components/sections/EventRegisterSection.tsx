import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Mascot } from '../shared/Mascot';

/* Home: registration call for Null Origin: Beyond the Earth (took the ambassador section's place).
   Same poster style: an outlined word over a solid one, the mascot on a lime disc. */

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
          <Link to="/beyond-the-earth?registrationform" className="btn btn-lime">Register your team <ArrowRight size={17} /></Link>
          <Link to="/events/beyond-the-earth" className="btn btn-ghost">Event details</Link>
        </div>
      </div>
      <div className="relative mx-auto w-64 sm:w-80">
        <div aria-hidden="true" className="absolute left-1/2 top-[38%] h-[72%] w-[72%] -translate-x-1/2 rounded-full bg-lime shadow-[0_40px_120px_-30px_rgba(198,241,53,0.5)]" />
        <Mascot pose="jump" alt="" className="relative w-full" />
      </div>
    </div>
  </section>
);

export default EventRegisterSection;
