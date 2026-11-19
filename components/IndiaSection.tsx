'use client';

const DEFENSE_PILLARS = [
  {
    code: 'CYBER WARFARE',
    title: '5TH DEFENSE DOMAIN',
    desc: 'Modern defense extends beyond physical frontiers into cyberspace. Safeguarding critical infrastructure, telecom grids, and citizen identities.',
    color: '#FF9933',
    icon: '🛡️',
  },
  {
    code: 'OSINT RECON',
    title: 'INTELLIGENCE SUPERIORITY',
    desc: 'Actionable open-source intelligence gathering to detect adversarial digital sabotage, fake information ops, and proxy syndicates.',
    color: '#FFFFFF',
    icon: '📡',
  },
  {
    code: 'IP FORENSICS',
    title: 'ZERO-ANONYMITY DEFENSE',
    desc: 'Specialized STUN and network forensics designed to peel away proxy layers and reveal adversaries hiding behind anonymity networks.',
    color: '#00FF41',
    icon: '⚡',
  },
  {
    code: 'POLICE ALLIANCE',
    title: 'GRASSROOTS ENFORCEMENT',
    desc: 'Direct casework support and tool engineering for state Cyber Cells and law enforcement officers defending Indian citizens 24/7.',
    color: '#FF9933',
    icon: '🇮🇳',
  },
];

export default function IndiaSection() {
  return (
    <section
      id="india"
      className="relative py-32 px-6 sm:px-8 lg:px-12 overflow-hidden z-10 bg-[#03060B]"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Tricolor Military Header Bar */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-2 w-20 rounded-full bg-[#FF9933] shadow-[0_0_15px_#FF9933]" />
          <div className="h-2 w-20 rounded-full bg-[#FFFFFF] shadow-[0_0_15px_#FFFFFF]" />
          <div className="h-2 w-20 rounded-full bg-[#00FF41] shadow-[0_0_15px_#00FF41]" />
        </div>

        {/* Section Badge */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full font-mono text-xs tracking-widest text-[#FF9933] border border-[rgba(255,153,51,0.3)] bg-[rgba(255,153,51,0.06)] shadow-[0_0_25px_rgba(255,153,51,0.15)] font-semibold">
            <span>🇮🇳</span>
            <span>INDIAN ARMED FORCES & CYBER CELL INSPIRED TACTICAL DOCTRINE</span>
          </div>
        </div>

        {/* Tactical Title */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl lg:text-6xl text-white leading-tight">
            CYBER DEFENSE CORPS FOR A{' '}
            <span className="bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#00FF41] bg-clip-text text-transparent">
              SAFER DIGITAL INDIA
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-lg text-[#94A3B8] max-w-3xl mx-auto leading-relaxed pt-2">
            Inspired by the unwavering vigilance of the <strong className="text-white">Indian Armed Forces</strong>, we pioneer research, forensics, and investigation utilities to protect the nation&apos;s digital sovereign perimeter.
          </p>
        </div>

        {/* 4 Pillars with Spacious Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {DEFENSE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="glass-card-luxury p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{pillar.icon}</span>
                  <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">
                    [{pillar.code}]
                  </span>
                </div>
                <h3 className="font-orbitron font-bold text-base text-white tracking-wide pt-1">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-[1.8] text-[#94A3B8]">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono text-[10px]">
                <span className="text-white font-medium">STATUS: ACTIVE</span>
                <span style={{ color: pillar.color }} className="font-bold">CORPS LEVEL 1</span>
              </div>
            </div>
          ))}
        </div>

        {/* Central Defense Quote Box */}
        <div className="p-8 sm:p-14 text-center max-w-4xl mx-auto bg-[#070B12] border border-[rgba(255,153,51,0.3)] rounded-3xl mb-16 shadow-[0_20px_60px_rgba(0,0,0,0.8)] space-y-6">
          <div className="text-4xl">🇮🇳</div>
          <blockquote className="font-rajdhani font-bold text-xl sm:text-3xl text-white italic leading-relaxed">
            &ldquo;Borders in the 21st century are guarded not just with steel and gunpowder, but with cryptography, forensic science, and unyielding vigilance across every byte of Indian network traffic.&rdquo;
          </blockquote>
          <div className="font-mono text-xs text-[#FF9933] uppercase tracking-[0.25em] font-bold">
            — THE CYBER INDIA DEFENSE CREED
          </div>
          <div className="text-xs font-mono text-[#94A3B8] pt-2">
            * Independent cybersecurity & intelligence platform. Inspired by the Indian Armed Forces and State Police Cyber Cells.
          </div>
        </div>

        {/* JAI HIND Banner */}
        <div className="text-center space-y-3">
          <div
            className="font-orbitron font-black text-4xl sm:text-6xl tracking-[0.2em]"
            style={{
              color: '#FF9933',
              textShadow: '0 0 35px rgba(255, 153, 51, 0.6), 0 0 70px rgba(255, 153, 51, 0.3)',
            }}
          >
            JAI HIND 🇮🇳
          </div>
          <div className="font-mono text-sm tracking-[0.3em] text-[#00FF41] font-bold">
            VANDE MATARAM // NATION FIRST, ALWAYS
          </div>
        </div>
      </div>
    </section>
  );
}
