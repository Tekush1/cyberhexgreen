import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';

/* Home: "I'm attending" photo band, under the registration section.
   Registered players open their team page ("Already registered?" with ?find=1) where the photo maker lives. */

export const HomeAttendingBand = () => (
  <section aria-labelledby="attend-h" className="border-t border-white/[0.06] bg-[#070b15]">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:px-8">
      <div className="min-w-0 lg:order-2">
        <p className="inline-flex items-center gap-2 text-[15px] text-white/55"><Camera size={16} aria-hidden />New · "I'm attending" photo</p>
        <h2 id="attend-h" className="font-display mt-5 text-4xl leading-[1.02] sm:text-5xl">Going Beyond the Earth? Show the world.</h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/60">
          Every registered player can put their own photo in the mission frame, as a post for Instagram and LinkedIn or a story for Instagram and WhatsApp.
          It takes a few seconds, and your photo never leaves your phone.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/beyond-the-earth?registrationform&find=1" className="btn btn-mono">Make your photo <ArrowRight size={17} /></Link>
          <Link to="/beyond-the-earth?registrationform" className="btn btn-ghost">Not registered yet? Register</Link>
        </div>
        <p className="mt-5 text-sm text-white/45">Already registered? Enter your email and open "Your I'm attending photo".</p>
      </div>
      <Link to="/beyond-the-earth?registrationform&find=1" aria-label="Make your I'm attending photo" className="relative mx-auto block w-full max-w-[560px] lg:order-1">
        <span className="relative block" style={{ aspectRatio: '1 / 0.86' }}>
          <img src="/events/attend-sample-square.webp" alt="" width={760} height={760} loading="lazy"
            style={{ position: 'absolute', left: 0, top: '4%', width: '72%', height: 'auto', borderRadius: 18, transform: 'rotate(-3deg)', boxShadow: '0 30px 60px -24px rgba(0,0,0,.7)' }} />
          <img src="/events/attend-sample-story.webp" alt="" width={470} height={833} loading="lazy"
            style={{ position: 'absolute', right: 0, top: 0, width: '44%', height: 'auto', borderRadius: 18, transform: 'rotate(4deg)', boxShadow: '0 30px 60px -20px rgba(0,0,0,.8)' }} />
        </span>
      </Link>
    </div>
  </section>
);

export default HomeAttendingBand;
