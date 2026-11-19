'use client';

import Link from 'next/link';

const PROJECTS = [
  {
    id: 'P-001',
    name: 'VAJAR INTEL BOT',
    desc: 'AI-powered cybercrime investigation Telegram bot. Performs phone, email, and social OSINT in seconds. Deployed to assist authorized Cyber Cell units across India.',
    tech: ['Python', 'Telegram API', 'OSINT APIs', 'AI/ML'],
    status: 'ACTIVE DEPLOYMENT',
    statusColor: '#00FF41',
  },
  {
    id: 'P-002',
    name: 'VAJAR IP FORENSIC',
    desc: 'Advanced IP investigation GUI using STUN protocol for real IP detection behind VPN/proxy layers. Engineered for cyber forensic units.',
    tech: ['Python', 'STUN Protocol', 'Network APIs', 'GUI'],
    status: 'ACTIVE DEPLOYMENT',
    statusColor: '#00FF41',
  },
  {
    id: 'P-003',
    name: 'CDR & IPDR ANALYZER',
    desc: 'Forensic toolkit for telecom Call Detail Records and IPDR logs. Eliminates the 15–30 day telecom delay with instant client-side intelligence.',
    tech: ['JavaScript', 'Leaflet', 'PapaParse', 'SheetJS'],
    status: 'OPEN SOURCE',
    statusColor: '#FF9933',
    link: 'https://github.com/TheCyberIndia/cdr-and-ipdr',
  },
  {
    id: 'P-004',
    name: 'THE CYBER INDIA PLATFORM',
    desc: 'Sovereign cyber intelligence platform offering web-based forensic workbenches, OSINT recon suites, and community cybersecurity education.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Crypto'],
    status: 'LIVE PLATFORM',
    statusColor: '#00FF41',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6 sm:px-8 lg:px-12 z-10 bg-[#05080E]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="font-mono text-xs tracking-[0.3em] text-[#FF9933] uppercase font-bold">
            // 03 — ACTIVE BUILDS & RESEARCH LAB
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            FEATURED <span className="text-[#FF9933]">PROJECTS</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed pt-2">
            Original forensic and intelligence engineering solutions developed by Hariom Singh and The Cyber India team.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="glass-card-luxury p-8 sm:p-10 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-mono text-xs text-[#94A3B8] tracking-widest font-bold">
                    {p.id}
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-widest px-3 py-1 rounded-full font-bold border"
                    style={{
                      color: p.statusColor,
                      borderColor: `${p.statusColor}40`,
                      background: `${p.statusColor}10`,
                    }}
                  >
                    {p.status}
                  </span>
                </div>

                <h3 className="font-orbitron font-bold text-xl text-white tracking-wide pt-1">
                  {p.name}
                </h3>

                <p className="font-sans text-sm text-[#CBD5E1] leading-[1.8]">
                  {p.desc}
                </p>

                {/* Tech Tags with Clean Pill Styling */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="badge-pill-neutral font-medium text-[10px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {p.link && (
                <div className="pt-8">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tci-outline w-full text-center py-3 text-xs tracking-wider font-bold"
                  >
                    VIEW ON GITHUB →
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
