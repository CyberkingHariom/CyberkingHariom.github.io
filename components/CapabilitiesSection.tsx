'use client';

import { useEffect, useRef, useState } from 'react';

const MATRIX = [
  {
    cat: 'INVESTIGATION & OSINT',
    id: 'intel',
    accentColor: '#FF9933',
    items: [
      { name: 'OSINT & Reconnaissance', val: 92 },
      { name: 'SOCMINT & Social Profiling', val: 85 },
      { name: 'GEOINT & Location Tracing', val: 80 },
      { name: 'Cybercrime Investigation', val: 90 },
      { name: 'Digital Evidence Preservation', val: 82 },
      { name: 'Financial & Crypto Tracking', val: 75 },
    ],
  },
  {
    cat: 'TECHNICAL FORENSICS',
    id: 'tech',
    accentColor: '#00FF41',
    items: [
      { name: 'Python Automation & Scripting', val: 85 },
      { name: 'Linux & Forensic Toolkits', val: 88 },
      { name: 'Networking & STUN Protocols', val: 82 },
      { name: 'MITRE ATT&CK Framework', val: 80 },
      { name: 'Malware Traffic Analysis', val: 70 },
      { name: 'Threat Intelligence Feeds', val: 78 },
    ],
  },
  {
    cat: 'ANALYTICAL PLATFORMS',
    id: 'tools',
    accentColor: '#FFFFFF',
    items: [
      { name: 'CDR & IPDR Analyzers', val: 95 },
      { name: 'Shodan / Censys Recon', val: 88 },
      { name: 'Wireshark Packet Analysis', val: 80 },
      { name: 'OpenCTI Threat Modeling', val: 75 },
      { name: 'ExifTool Metadata Extraction', val: 85 },
      { name: 'Hashcalc Evidence Integrity', val: 90 },
    ],
  },
];

function SkillBar({
  name,
  val,
  color,
  animate,
}: {
  name: string;
  val: number;
  color: string;
  animate: boolean;
}) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-center mb-2 font-mono text-xs">
        <span className="text-[#E2E8F0] tracking-wider font-medium">{name}</span>
        <span className="font-orbitron font-bold" style={{ color }}>
          {val}%
        </span>
      </div>
      <div className="h-2 w-full bg-[#05080E] rounded-full overflow-hidden border border-[rgba(255,255,255,0.08)]">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animate ? `${val}%` : '0%',
            background: color === '#FF9933' 
              ? 'linear-gradient(90deg, #FF9933 0%, #FFB366 100%)' 
              : color === '#00FF41'
                ? 'linear-gradient(90deg, #00FF41 0%, #4ADE80 100%)'
                : 'linear-gradient(90deg, #FFFFFF 0%, #CBD5E1 100%)',
            boxShadow: `0 0 10px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

export default function CapabilitiesSection() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setAnimate(true);
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="capabilities" ref={ref} className="relative py-32 px-6 sm:px-8 lg:px-12 z-10 bg-[#04060A]">
      <div className="max-w-7xl mx-auto">
        {/* Header with Generous Spacing */}
        <div className="text-center mb-20 space-y-4">
          <div className="font-mono text-xs tracking-[0.3em] text-[#FF9933] uppercase font-bold">
            // OPERATIONAL PROFICIENCY & CAPABILITIES
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            SKILL & CAPABILITY <span className="text-[#FF9933]">MATRIX</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed pt-2">
            Verified technical competencies across cybercrime investigations, open-source intelligence, telecom analytics, and forensic data preservation.
          </p>
        </div>

        {/* Matrix Grid with Spacious Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MATRIX.map((cat) => (
            <div
              key={cat.id}
              className={`p-8 sm:p-10 ${
                cat.accentColor === '#FF9933'
                  ? 'card-tci-saffron'
                  : cat.accentColor === '#00FF41'
                    ? 'card-tci-green'
                    : 'glass-card-luxury'
              }`}
            >
              {/* Category Header with Breathing Room */}
              <div className="flex items-center gap-3.5 mb-8 pb-4 border-b border-[rgba(255,255,255,0.08)]">
                <div
                  className="w-3 h-7 rounded-full"
                  style={{ background: cat.accentColor, boxShadow: `0 0 12px ${cat.accentColor}` }}
                />
                <h3 className="font-orbitron font-bold text-base text-white tracking-wider">
                  {cat.cat}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-5">
                {cat.items.map((item) => (
                  <SkillBar
                    key={item.name}
                    name={item.name}
                    val={item.val}
                    color={cat.accentColor}
                    animate={animate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
