'use client';

import { Shield, Radio, Network, Landmark } from 'lucide-react';

const DEFENSE_PILLARS = [
  {
    code: 'CYBER WARFARE',
    title: '5TH DEFENSE DOMAIN',
    desc: 'Modern defense extends beyond physical frontiers into cyberspace. Safeguarding critical infrastructure, telecom grids, and citizen identities.',
    color: '#FF9933',
    icon: Shield,
  },
  {
    code: 'OSINT RECON',
    title: 'INTELLIGENCE SUPERIORITY',
    desc: 'Actionable open-source intelligence gathering to detect adversarial digital sabotage, fake information ops, and proxy syndicates.',
    color: '#FFFFFF',
    icon: Radio,
  },
  {
    code: 'IP FORENSICS',
    title: 'NETWORK DEFENSE',
    desc: 'Specialized STUN and network forensics designed to peel away proxy layers and reveal adversaries hiding behind anonymity networks.',
    color: '#138808',
    icon: Network,
  },
  {
    code: 'POLICE ALLIANCE',
    title: 'GRASSROOTS ENFORCEMENT',
    desc: 'Direct casework support and tool engineering for state Cyber Cells and law enforcement officers defending Indian citizens 24/7.',
    color: '#38BDF8',
    icon: Landmark,
  },
];

export default function IndiaSection() {
  return (
    <section
      id="india"
      className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-10 bg-[#0B1728]/80"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Tricolor Marker Bar */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-1.5 w-16 rounded-full bg-[#FF9933] shadow-[0_0_12px_#FF9933]" />
          <div className="h-1.5 w-16 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]" />
          <div className="h-1.5 w-16 rounded-full bg-[#138808] shadow-[0_0_12px_#138808]" />
        </div>

        {/* Section Badge */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs tracking-wider text-[#FF9933] border border-[#FF9933]/30 bg-[#101D30] shadow-[0_0_20px_rgba(255,153,51,0.15)] font-semibold">
            <span>🇮🇳</span>
            <span>INDIAN ARMED FORCES & CYBER CELL INSPIRED TACTICAL DOCTRINE</span>
          </div>
        </div>

        {/* Tactical Title */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white leading-tight">
            CYBER DEFENSE CORPS FOR A{' '}
            <span className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] bg-clip-text text-transparent">
              SAFER DIGITAL INDIA
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            Inspired by the vigilance, discipline and commitment of India&apos;s defense and law enforcement institutions, we develop research, digital forensic utilities and defensive intelligence capabilities to contribute to a safer digital India.
          </p>
        </div>

        {/* 4 Pillars with Spacious Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {DEFENSE_PILLARS.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="card-cyber p-7 flex flex-col justify-between hover:border-[#38BDF8]/50"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-white/[0.08] flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-[#38BDF8]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8B9BB0] tracking-widest uppercase bg-[#07111F] px-2.5 py-1 rounded-md border border-white/[0.06]">
                      [{pillar.code}]
                    </span>
                  </div>
                  <h3 className="font-orbitron font-bold text-base text-white tracking-wide pt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-[1.8] text-[#B8C4D6]">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#8B9BB0] font-medium">STATUS: ACTIVE</span>
                  <span style={{ color: pillar.color }} className="font-bold">DEFENSE LEVEL 1</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Central Defense Quote Box */}
        <div className="p-8 sm:p-12 text-center max-w-4xl mx-auto bg-[#101D30] border border-[#38BDF8]/25 rounded-3xl mb-16 shadow-[0_20px_50px_rgba(7,17,31,0.9)] space-y-5">
          <div className="text-3xl">🇮🇳</div>
          <blockquote className="font-raj font-bold text-xl sm:text-2xl text-white italic leading-relaxed">
            &ldquo;Borders in the 21st century are guarded not just with steel and gunpowder, but with cryptography, forensic science, and unyielding vigilance across every byte of Indian network traffic.&rdquo;
          </blockquote>
          <div className="font-mono text-xs text-[#FF9933] uppercase tracking-[0.25em] font-bold">
            — THE CYBER INDIA DEFENSE CREED
          </div>
          <div className="text-xs font-mono text-[#8B9BB0] pt-1">
            * Independent cybersecurity & intelligence platform. Inspired by the Indian Armed Forces and State Police Cyber Cells.
          </div>
        </div>

        {/* JAI HIND Banner */}
        <div className="text-center space-y-2">
          <div
            className="font-orbitron font-black text-3xl sm:text-5xl tracking-[0.2em]"
            style={{
              color: '#FF9933',
              textShadow: '0 0 30px rgba(255, 153, 51, 0.4)',
            }}
          >
            JAI HIND 🇮🇳
          </div>
          <div className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#138808] font-bold">
            VANDE MATARAM // NATION FIRST, ALWAYS
          </div>
        </div>
      </div>
    </section>
  );
}
