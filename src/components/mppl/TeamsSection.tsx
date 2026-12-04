'use client';

import Image from 'next/image';

type Team = {
  num: string;
  name: string;
  city: string;
  logo?: string;
  /** Background used behind the logo so light and dark marks both read clearly */
  logoTile?: string;
};

const TEAMS: Team[] = [
  {
    num: '01',
    name: 'Indore Paddle Kings',
    city: 'Indore',
    logo: '/images/teams/indore-paddle-kings.jpeg',
    logoTile: '#05080F',
  },
  {
    num: '02',
    name: 'Malwa Pickleball Kings',
    city: 'Malwa',
    logo: '/images/teams/malwa-pickleball-kings.jpeg',
    logoTile: '#FFFFFF',
  },
];

const placeholders: Team[] = Array.from({ length: 8 - TEAMS.length }, (_, i) => {
  const num = (i + TEAMS.length + 1).toString().padStart(2, '0');
  return {
    num,
    name: `Franchise ${num}`,
    city: 'City Announcing Soon',
  };
});

const allTeams: Team[] = [...TEAMS, ...placeholders];

export default function TeamsSection() {
  return (
    <section id="teams" className="bg-[#111111] min-h-screen py-32 px-6 lg:px-16 relative overflow-hidden pattern-arcs-tr">
      
      {/* Massive Background Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
        <h2 className="font-bebas text-[clamp(150px,30vw,400px)] text-net-white/[0.03] leading-[0.75] m-0 p-0 tracking-tighter whitespace-nowrap">
          EIGHT TEAMS
        </h2>
        <h2 className="font-bebas text-[clamp(150px,30vw,400px)] text-neon-green/[0.03] leading-[0.75] m-0 p-0 tracking-tighter whitespace-nowrap">
          ONE CROWN
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10 pattern-content flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-neon-green"></div>
              <span className="font-dm-sans text-sm font-bold uppercase tracking-[4px] text-neon-green">
                The 2027 Franchises
              </span>
            </div>
            <h2 className="font-bebas text-[clamp(60px,10vw,140px)] text-net-white leading-[0.85] uppercase tracking-tighter">
              8 TEAMS.<br />
              <span className="text-neon-green">ONE CROWN.</span>
            </h2>
            <p className="font-dm-sans text-lg text-net-white/60 mt-6">
              Two franchises are locked in for the 2027 season — the rest of the table is filling up before the auction.
            </p>
          </div>
          
          <div className="md:text-right max-w-md flex flex-col items-start md:items-end gap-3">
            <p className="font-dm-sans text-lg text-net-white/60 mb-2">
              Interested in owning a franchise or sponsoring a team? Apply for ownership today.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <a href="https://forms.gle/5WBTzz4bEQmgDpF58" target="_blank" rel="noopener noreferrer" className="inline-block text-center bg-neon-green text-pure-black font-bebas text-2xl px-8 py-3 hover:bg-net-white transition-colors w-full md:w-auto uppercase tracking-wide">
                OWN A FRANCHISE →
              </a>
              <a href="https://wa.me/919109109051?text=Hi%21%20I%27d%20like%20to%20get%20Auction%20Alerts%20for%20MPPL%202027.%20Please%20add%20me%20to%20the%20notification%20list.%20%F0%9F%8F%93%E2%9C%85" target="_blank" rel="noopener noreferrer" className="inline-block text-center bg-pure-black text-neon-green border-2 border-neon-green font-bebas text-2xl px-6 py-3 hover:bg-neon-green hover:text-pure-black transition-colors w-full md:w-auto uppercase tracking-wide">
                GET AUCTION ALERTS
              </a>
            </div>
          </div>
        </div>

        {/* Franchise Grid */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-px bg-net-white/10 border border-net-white/10 p-px">
          {allTeams.map((team) => (
            <div
              key={team.num}
              className={`aspect-[4/5] p-5 sm:p-6 flex flex-col justify-between group transition-colors relative overflow-hidden ${
                team.logo ? 'bg-[#111111] hover:bg-[#161616]' : 'bg-[#111111] hover:bg-neon-green cursor-pointer'
              }`}
            >
              {/* Massive Team Number inside card */}
              <div className={`absolute -bottom-6 -right-4 font-bebas text-[140px] leading-none transition-colors ${
                team.logo ? 'text-net-white/[0.04]' : 'text-net-white/5 group-hover:text-pure-black/10'
              }`}>
                {team.num}
              </div>

              <div className="relative z-10 flex justify-between items-start">
                <span className={`font-dm-sans text-[10px] font-bold uppercase tracking-widest px-2 py-1 border rounded-full ${
                  team.logo
                    ? 'border-neon-green/40 text-neon-green'
                    : 'border-net-white/20 text-net-white/50 group-hover:border-pure-black/20 group-hover:text-pure-black/50'
                }`}>
                  {team.logo ? 'Confirmed' : 'TBA'}
                </span>
              </div>

              {team.logo ? (
                <div className="relative z-10 flex-1 flex items-center justify-center py-4">
                  <div
                    className="relative w-full aspect-square rounded-md overflow-hidden border border-net-white/10"
                    style={{ background: team.logoTile }}
                  >
                    <Image
                      src={team.logo}
                      alt={`${team.name} logo`}
                      fill
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 45vw, 300px"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex-1" />
              )}

              <div className="relative z-10">
                <div className={`w-8 h-[2px] mb-2 transition-colors ${team.logo ? 'bg-neon-green' : 'bg-neon-green group-hover:bg-pure-black'}`}></div>
                <h3 className={`font-bebas mb-1 leading-none ${team.logo ? 'text-2xl text-net-white' : 'text-3xl text-net-white group-hover:text-pure-black'}`}>
                  {team.name.toUpperCase()}
                </h3>
                <p className={`font-dm-sans text-xs font-bold tracking-widest uppercase ${
                  team.logo ? 'text-neon-green/80' : 'text-net-white/40 group-hover:text-pure-black/60'
                }`}>
                  {team.city}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
