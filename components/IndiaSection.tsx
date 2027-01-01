'use client';

import { Shield, Radio, Network, Landmark } from 'lucide-react';

const DEFENSE_PILLARS = [
  {
    code: 'CYBER WARFARE',
    title: '5TH DEFENSE DOMAIN',
    desc: 'Modern defense extends beyond physical frontiers into cyberspace. Safeguarding critical infrastructure, telecom grids, and citizen identities.',
    color: '#FFB020',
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
    color: '#2EE66B',
    icon: Network,
  },
  {
    code: 'POLICE ALLIANCE',
    title: 'GRASSROOTS ENFORCEMENT',
    desc: 'Direct casework support and tool engineering for state Cyber Cells and law enforcement officers defending Indian citizens 24/7.',
    color: '#00D4FF',
    icon: Landmark,
  },
];

export default function IndiaSection() {
  return (
    <section
      id="india"
      className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-10 bg-[#0A1118]/80"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Tricolor Marker Bar */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-1.5 w-16 rounded-full bg-[#FFB020] shadow-[0_0_12px_#FFB020]" />
          <div className="h-1.5 w-16 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]" />
          <div className="h-1.5 w-16 rounded-full bg-[#2EE66B] shadow-[0_0_12px_#2EE66B]" />
        </div>

        {/* Section Badge */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs tracking-wider text-[#FFB020] border border-[#FFB020]/30 bg-[#0D1822] shadow-[0_0_20px_rgba(255,176,32,0.15)] font-semibold">
            <span>🇮🇳</span>
            <span>INDIAN ARMED FORCES & CYBER CELL INSPIRED TACTICAL DOCTRINE</span>
          </div>
        </div>

        {/* Tactical Title */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white leading-tight">
            CYBER DEFENSE CORPS FOR A{' '}
            <span className="bg-gradient-to-r from-[#FFB020] via-white to-[#2EE66B] bg-clip-text text-transparent">
              SAFER DIGITAL INDIA
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#C3D3DC] leading-relaxed pt-1">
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
                className="card-cyber p-7 flex flex-col justify-between hover:border-[#00D4FF]/50"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#04070A] border border-white/[0.08] flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-[#00D4FF]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8FA6B5] tracking-widest uppercase bg-[#04070A] px-2.5 py-1 rounded-md border border-white/[0.06]">
                      [{pillar.code}]
                    </span>
                  </div>
                  <h3 className="font-orbitron font-bold text-base text-white tracking-wide pt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-[1.8] text-[#C3D3DC]">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#8FA6B5] font-medium">STATUS: ACTIVE</span>
                  <span style={{ color: pillar.color }} className="font-bold">DEFENSE LEVEL 1</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Central Defense Quote Box */}
        <div className="p-8 sm:p-12 text-center max-w-4xl mx-auto bg-[#0D1822] border border-[#00D4FF]/25 rounded-3xl mb-16 shadow-[0_20px_50px_rgba(4,7,10,0.9)] space-y-5">
          <div className="text-3xl">🇮🇳</div>
          <blockquote className="font-raj font-bold text-xl sm:text-2xl text-white italic leading-relaxed">
            &ldquo;Borders in the 21st century are guarded not just with steel and gunpowder, but with cryptography, forensic science, and unyielding vigilance across every byte of Indian network traffic.&rdquo;
          </blockquote>
          <div className="font-mono text-xs text-[#FFB020] uppercase tracking-[0.25em] font-bold">
            — THE CYBER INDIA DEFENSE CREED
          </div>
          <div className="text-xs font-mono text-[#8FA6B5] pt-1">
            * Independent cybersecurity & intelligence platform. Inspired by the Indian Armed Forces and State Police Cyber Cells.
          </div>
        </div>

        {/* JAI HIND Banner */}
        <div className="text-center space-y-2">
          <div
            className="font-orbitron font-black text-3xl sm:text-5xl tracking-[0.2em]"
            style={{
              color: '#FFB020',
              textShadow: '0 0 30px rgba(255, 176, 32, 0.4)',
            }}
          >
            JAI HIND 🇮🇳
          </div>
          <div className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#2EE66B] font-bold">
            VANDE MATARAM // NATION FIRST, ALWAYS
          </div>
        </div>
      </div>
    </section>
  );
}
