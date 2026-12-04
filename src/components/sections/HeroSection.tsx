import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { Local } from '../shared/Local';
import { builderPricing, plans } from '../../data/hosting';
import { stats } from '../../data/stats';

/* ─────────────────────────────────────────────────────────────
   Home hero, "product split": the offer on the left, and on the
   right the real thing a visitor buys, a package picker in a
   browser window. Picking a package and pressing Continue opens
   the checkout for it on /host-your-ctf (?buy=<id>).
   ───────────────────────────────────────────────────────────── */

type Option = { id: string; name: string; usd: number; line: string; featured?: boolean; dashed?: boolean };

const host = builderPricing.hosting;
const OPTIONS: Option[] = [
  ...plans.map((p) => ({
    id: p.id,
    name: p.name,
    usd: p.usd,
    featured: p.featured,
    // Beginner and Pro: their challenge count. Max: what it adds on top of Pro.
    line: p.id === 'max' ? 'Adds a 3D event website and custom challenges' : p.features[1],
  })),
  { id: 'hosting', name: 'Hosting only', usd: host.usd, dashed: true, line: `Your challenges · ${host.hours} hours, up to ${host.players.toLocaleString('en-US')} players` },
];

const ease = [0.16, 1, 0.3, 1] as const;
const n = (s: (typeof stats)[number]) => `${s.prefix ?? ''}${s.to.toLocaleString('en-US')}${s.suffix ?? ''}`;

export const HeroSection = () => {
  const reduce = !!useReducedMotion();
  const [pick, setPick] = useState(OPTIONS.find((o) => o.featured)?.id ?? OPTIONS[0].id);
  const chosen = OPTIONS.find((o) => o.id === pick)!;

  // Slide only, no fade from 0: text that starts invisible delays the page's first meaningful paint (LCP).
  const rise = (delay: number, y = 22) => (reduce ? {} : { initial: { y }, animate: { y: 0 }, transition: { duration: 0.85, delay, ease } });

  return (
    <section className="relative isolate overflow-hidden bg-ink pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-[156px]">
      {/* Backdrop: a fine grid fading out from behind the window, and a soft lime light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_72%_42%,#000_0%,transparent_75%)]" />
        <div className="absolute right-[-8%] top-[12%] h-[560px] w-[680px] rounded-full bg-[radial-gradient(closest-side,rgba(198,241,53,0.16),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16 lg:px-8 xl:grid-cols-[minmax(0,1fr)_600px]">
        {/* ── The offer ───────────────────────────────────── */}
        <div className="min-w-0">
          <motion.div {...rise(0.05, 12)}>
            <Link
              to="/beyond-the-earth?registrationform"
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] py-[5px] pl-[5px] pr-3.5 text-sm text-white/75 transition hover:border-white/25 hover:text-white"
            >
              <span className="shrink-0 rounded-full bg-lime px-2.5 py-0.5 text-xs font-bold text-ink">New</span>
              <span className="truncate">
                <span className="hidden sm:inline">Beyond the Earth, 27 Feb 2027: registrations open</span>
                <span className="sm:hidden">Beyond the Earth: register now</span>
              </span>
              <ArrowRight size={14} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.h1
            {...rise(0.12, 40)}
            className="mt-7 text-[clamp(2.6rem,11vw,3.6rem)] font-[760] leading-[1.0] tracking-[-0.035em] text-white sm:text-[64px] lg:text-[72px] xl:text-[80px] lg:[&>span]:whitespace-nowrap"
          >
            <span className="block">Hack our CTFs.</span>
            <span className="block text-white/45">Host your own.</span>
          </motion.h1>

          <motion.p {...rise(0.22)} className="mt-6 max-w-[600px] text-[17px] leading-[28px] text-muted sm:text-[19px] sm:leading-[30px]">
            Pick a ready-made CTF or bring your own challenges. CyberHx hosts it, runs the scoreboard and supports you on the day, for universities and companies worldwide.
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/host-your-ctf#packages" className="btn btn-lime group min-h-[54px] px-7 text-[16px]">
              Build your CTF <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/events" className="btn btn-ghost min-h-[54px] px-7 text-[16px]">
              View our CTFs
            </Link>
          </motion.div>

          <motion.div {...rise(0.38)} className="mt-12 max-w-[600px] border-t border-white/[0.08] pt-6">
            <p className="text-[13px] text-muted">
              Played by {n(stats[0])} hackers from {n(stats[1])} countries. Universities run their CTFs with us:
            </p>
            <p className="mt-3 flex flex-wrap gap-x-7 gap-y-1 text-[15px] font-bold text-white/80">
              <span>NFSU Chennai Campus</span>
              <span>Thapar Institute of Engineering &amp; Technology</span>
            </p>
          </motion.div>
        </div>

        {/* ── The product: pick a package ─────────────────── */}
        <motion.div {...rise(0.2, 30)} className="relative min-w-0">
          <img
            src="/mascots/flag.webp"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1209}
            decoding="async"
            className="pointer-events-none absolute -top-[44px] right-3 z-10 h-[96px] w-auto rotate-[8deg] drop-shadow-[0_14px_18px_rgba(0,0,0,0.45)] sm:-top-[46px] sm:right-5 sm:h-[104px] lg:-top-[70px] lg:h-[124px]"
          />
          <div className="overflow-hidden rounded-[18px] border border-white/[0.1] bg-[#0b1020] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
            <div className="flex h-[42px] items-center gap-3 border-b border-white/[0.08] bg-white/[0.04] px-3.5">
              <span aria-hidden="true" className="flex gap-[7px]">
                <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
              </span>
              <span className="flex flex-1 items-center justify-center gap-1.5 pr-10 text-xs text-white/55">
                <Lock size={11} aria-hidden="true" /> cyberhx.com/host-your-ctf
              </span>
            </div>

            <div className="flex flex-col gap-2.5 p-4 sm:p-6">
              <p className="text-[20px] font-[760] tracking-[-0.02em] text-white">Choose your package</p>
              <p className="-mt-1.5 mb-1 text-[13px] text-muted">Single-round CTFs with hosting included. Prices in USD.</p>

              <div role="radiogroup" aria-label="Package" className="flex flex-col gap-2.5">
                {OPTIONS.map((o) => {
                  const on = o.id === pick;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setPick(o.id)}
                      className={`flex items-center gap-3.5 rounded-[14px] border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-lime/70 ${
                        on ? 'border-lime/70 bg-lime/[0.07]' : `${o.dashed ? 'border-dashed' : ''} border-white/[0.1] bg-white/[0.02] hover:border-white/25`
                      }`}
                    >
                      <span aria-hidden="true" className={`h-[18px] w-[18px] shrink-0 rounded-full ${on ? 'border-[5px] border-lime' : 'border-2 border-white/25'}`} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-semibold text-white">{o.name}</span>
                          {o.featured && <span className="rounded-full bg-lime/[0.15] px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] text-lime">MOST PICKED</span>}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-5 text-muted">{o.line}</span>
                      </span>
                      <span className="text-[20px] font-bold text-white">${o.usd}</span>
                    </button>
                  );
                })}
              </div>

              <p className="flex flex-wrap gap-x-4 gap-y-1 px-0.5 py-1 text-[13px] text-white/70">
                {['Dynamic flags', 'Live scoreboard', 'Support on the day'].map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5">
                    <Check size={14} strokeWidth={3} aria-hidden="true" className="text-lime" /> {t}
                  </span>
                ))}
              </p>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.05] px-4 py-3">
                <p className="text-[14px] text-white/70">
                  Total <strong className="ml-1.5 text-[20px] text-white">${chosen.usd}</strong> · no extra fees
                  <Local usd={chosen.usd} className="block text-xs text-muted" />
                </p>
                <Link
                  to={`/host-your-ctf?buy=${chosen.id}`}
                  className="btn btn-lime group min-h-[44px] px-5 text-[14px]"
                >
                  Continue <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
