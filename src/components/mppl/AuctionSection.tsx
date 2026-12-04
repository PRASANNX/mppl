'use client';

import Link from 'next/link';
import { Gavel, Wallet, Users, ShieldCheck } from 'lucide-react';

const AUCTION_FACTS = [
  { icon: Gavel, value: '2027', label: 'Player Auction' },
  { icon: Users, value: '128', label: 'Players In The Pool' },
  { icon: Wallet, value: '8', label: 'Franchises Bidding' },
  { icon: ShieldCheck, value: '16', label: 'Players Per Squad' },
];

const AUCTION_STEPS = [
  {
    num: '01',
    title: 'THE POOL',
    desc: 'Every winner and runner-up from the 2026 qualifying legs enters one auction pool — 128 qualified players in total.',
  },
  {
    num: '02',
    title: 'THE PURSE',
    desc: 'Each franchise bids with a purse of real money + virtual money, giving every squad a fair shot at the big names.',
  },
  {
    num: '03',
    title: 'THE BIDDING',
    desc: 'Franchises go category by category, bidding live until all 8 squads are filled — 16 players apiece.',
  },
  {
    num: '04',
    title: 'THE SQUADS',
    desc: 'Squads are locked for the season. From the auction floor to the court with ₹18 Lakhs+ on the line.',
  },
];

export default function AuctionSection() {
  return (
    <section
      id="auction"
      className="relative bg-deep-court py-28 lg:py-36 px-6 lg:px-16 overflow-hidden border-t-8 border-pure-black pattern-arcs-tr scroll-mt-24"
    >
      {/* Glow + grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(rgba(202, 255, 0, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(202, 255, 0, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[700px] h-[700px] rounded-full blur-[140px] opacity-20"
        aria-hidden="true"
        style={{ background: '#CAFF00' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto pattern-content">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-neon-green" />
              <span className="font-dm-sans text-sm font-bold uppercase tracking-[4px] text-neon-green">
                Next Up · Season 2027
              </span>
            </div>

            <h2 className="font-bebas text-[clamp(56px,9vw,130px)] leading-[0.85] uppercase tracking-tighter text-net-white">
              The <span className="text-neon-green">2027</span><br />
              Player Auction
            </h2>

            <p className="font-dm-sans text-lg md:text-xl text-net-white/70 font-bold leading-relaxed mt-8 max-w-2xl">
              The 2026 qualifying legs are in the books. Now the league turns to the auction floor, where
              128 qualified players go under the hammer and 8 franchises build their squads for 2027.
            </p>
          </div>

          {/* Status card */}
          <div className="shrink-0 w-full lg:w-[320px] border-2 border-neon-green/40 bg-pure-black/60 p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-neon-orange animate-pulse" />
              <span className="font-dm-sans text-[10px] font-black uppercase tracking-[3px] text-neon-orange">
                Auction Status
              </span>
            </div>
            <div className="font-bebas text-4xl text-net-white leading-none mb-2">Announcing Soon</div>
            <p className="font-dm-sans text-xs text-net-white/50 leading-relaxed">
              Date, venue and franchise purse breakdown will be announced on our official channels.
            </p>
          </div>
        </div>

        {/* Facts strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-neon-green/25 divide-neon-green/25 mb-20">
          {AUCTION_FACTS.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              className={`p-6 md:p-8 bg-pure-black/40 hover:bg-neon-green/10 transition-colors ${
                i % 2 === 1 ? 'border-l-2 border-neon-green/25' : ''
              } ${i > 1 ? 'border-t-2 lg:border-t-0' : ''} ${
                i === 2 ? 'lg:border-l-2' : ''
              }`}
            >
              <Icon size={22} className="text-neon-green mb-4" />
              <div className="font-bebas text-5xl md:text-6xl text-net-white leading-none">{value}</div>
              <div className="font-dm-sans text-[10px] md:text-xs font-bold uppercase tracking-[3px] text-net-white/50 mt-2">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="mb-16">
          <h3 className="font-bebas text-3xl md:text-4xl text-net-white tracking-wide mb-8">How The Auction Works</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUCTION_STEPS.map((step) => (
              <div
                key={step.num}
                className="group border-2 border-net-white/10 hover:border-neon-green bg-pure-black/40 p-6 transition-colors"
              >
                <div className="font-bebas text-5xl text-neon-green/30 group-hover:text-neon-green transition-colors leading-none mb-4">
                  {step.num}
                </div>
                <div className="font-bebas text-2xl text-net-white tracking-wide mb-2">{step.title}</div>
                <p className="font-dm-sans text-sm text-net-white/55 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4">
          <a
            href="https://forms.gle/5WBTzz4bEQmgDpF58"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-8 py-4 text-base font-bold w-full sm:w-auto text-center shadow-[0_0_20px_rgba(202,255,0,0.35)]"
          >
            Own A Franchise →
          </a>
          <Link
            href="/format"
            className="btn-secondary px-6 py-4 text-base w-full sm:w-auto text-center"
          >
            Auction Format &amp; Rules
          </Link>
          <Link
            href="/leg-4-results"
            className="font-dm-sans text-xs font-bold uppercase tracking-[3px] text-net-white/50 hover:text-neon-green transition-colors underline underline-offset-4 w-full sm:w-auto text-center"
          >
            View 2026 Leg Results
          </Link>
        </div>
      </div>
    </section>
  );
}
