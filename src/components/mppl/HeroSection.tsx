'use client';

import Link from 'next/link';
import MPPLLogo from './MPPLLogo';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-deep-court flex items-center pt-24 pb-32 px-6 lg:px-16 pattern-arcs-bold">
      
      {/* ── Background Effects ── */}
      <div
        className="pointer-events-none absolute inset-0 animate-glow-pulse"
        aria-hidden="true"
      >
        <div
          className="absolute left-1/2 top-0 h-[140%] w-[2px] origin-top -translate-x-1/2 -rotate-[15deg]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(202, 255, 0, 0.15) 30%, rgba(202, 255, 0, 0.25) 50%, rgba(202, 255, 0, 0.15) 70%, transparent 100%)',
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(rgba(202, 255, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(202, 255, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Background Watermark Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[500px] sm:h-[500px] md:w-[800px] md:h-[800px] pointer-events-none z-0">
        <MPPLLogo variant="light" watermark />
      </div>

      {/* ── Main Content Grid ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pattern-content">
        
        {/* Left Sidebar (Desktop Only) */}
        <div className="hidden lg:flex flex-col justify-between col-span-2 border-l border-neon-green/20 pl-6 h-full min-h-[60vh] py-10">
          <div>
            <ul className="space-y-6 font-dm-sans text-xs font-bold uppercase tracking-[3px] text-net-white/90">
              <li className="text-neon-green flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
                Season 2027
              </li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><Link href="#auction" className="block w-full">Auction</Link></li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><Link href="/format" className="block w-full">Format</Link></li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><Link href="/rules" className="block w-full">Rules</Link></li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><Link href="/leg-4-results" className="block w-full">2026 Results</Link></li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><Link href="#about" className="block w-full">About</Link></li>
              <li className="hover:text-neon-green transition-colors cursor-pointer"><a href="https://forms.gle/5WBTzz4bEQmgDpF58" target="_blank" rel="noopener noreferrer" className="block w-full">Franchise &amp; Sponsor</a></li>
            </ul>
          </div>
          <div className="font-bebas text-net-white/20 text-6xl tracking-widest -rotate-90 origin-bottom-left absolute bottom-10 -left-6 whitespace-nowrap">
            MADHYA PRADESH
          </div>
        </div>

        {/* Center/Main Content */}
        <div className="col-span-1 lg:col-span-10 flex flex-col justify-center relative">
          
          {/* Top Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[2px] bg-neon-green"></div>
            <span className="font-dm-sans text-sm font-bold uppercase tracking-[4px] text-neon-green">
              2027 Player Auction · The Next Chapter
            </span>
          </div>

          {/* Massive Typography Headline */}
          <div className="relative">
            {/* Background offset text */}
            <h1 className="absolute top-4 left-4 font-bebas text-[clamp(80px,12vw,180px)] text-transparent leading-[0.85] tracking-tight pointer-events-none select-none z-0" style={{ WebkitTextStroke: '2px rgba(202, 255, 0, 0.1)' }}>
              MPPL<br />2027
            </h1>
            
            {/* Foreground text */}
            <h1 className="relative font-bebas text-[clamp(80px,12vw,180px)] text-net-white leading-[0.85] tracking-tight z-10 mb-6 uppercase">
              The <span className="text-neon-green">Auction</span><br />
              Is Here.
            </h1>
          </div>

          {/* Subheading & Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8 max-w-4xl relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-neon-green"></span>
                <span className="font-dm-sans text-xs font-bold uppercase tracking-[3px] text-neon-green">2026 Legs Concluded · 2027 Auction Up Next</span>
              </div>
              <p className="font-dm-sans text-lg text-net-white/90 leading-relaxed">
                All 4 qualifying legs are done. <span className="text-neon-green font-bold">128 qualified players</span> now go under the hammer as 8 franchises build their squads for the 2027 season.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#auction"
                  className="btn-primary px-7 py-3.5 text-base font-bold shadow-[0_0_20px_rgba(202,255,0,0.4)]"
                >
                  Auction Details →
                </a>
                <a
                  href="https://forms.gle/5WBTzz4bEQmgDpF58"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-3.5 text-base"
                >
                  Franchise &amp; Sponsor
                </a>
                <a href="https://www.instagram.com/mpplleague?igsh=MWd5MDMweHdmbnZ1dg==" target="_blank" rel="noopener noreferrer" className="btn-secondary px-5 py-3.5 text-base">
                  Instagram
                </a>
              </div>
            </div>

            {/* Quick Stats Block matching reference style */}
            <div className="flex flex-col justify-center md:border-l-2 md:pl-8 border-t-2 pt-8 md:pt-0 md:border-t-0 pl-0 border-neon-orange/30">
              <div className="mb-6">
                <div className="font-bebas text-5xl md:text-7xl text-neon-orange leading-none">₹18L+</div>
                <div className="font-dm-sans text-xs font-bold uppercase tracking-[3px] text-net-white/90 mt-1">Prize Pool</div>
              </div>
              <div>
                <div className="font-bebas text-5xl md:text-7xl text-neon-orange leading-none">8</div>
                <div className="font-dm-sans text-xs font-bold uppercase tracking-[3px] text-net-white/90 mt-1">Franchises Bidding</div>
              </div>
              <div className="mt-6">
                <div className="font-bebas text-5xl md:text-7xl text-neon-orange leading-none">128</div>
                <div className="font-dm-sans text-xs font-bold uppercase tracking-[3px] text-net-white/90 mt-1">Auction Pool · 16 Per Squad</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
