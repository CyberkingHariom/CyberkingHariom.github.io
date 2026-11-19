'use client';

import Link from 'next/link';

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  icon: string;
  color: string;
  short: string;
  tags: string[];
  link: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: '01',
    code: 'SVC-ANDROID',
    title: 'ANDROID APP DEVELOPMENT',
    icon: '📱',
    color: '#00F5FF',
    short: 'Custom, defense-grade Android application development with secure architecture, OWASP Mobile Top 10 compliance, and authorized consent-based remote device management.',
    tags: ['Custom Android App', 'UI/UX Architecture', 'App Security Testing', 'Enterprise MDM'],
    link: '/services/android-app-development',
  },
  {
    id: '02',
    code: 'SVC-CDR',
    title: 'CDR ANALYSIS & RECON',
    icon: '📊',
    color: '#FF9933',
    short: 'Comprehensive Call Detail Record triangulation, movement sequence reconstruction, and cross-suspect calling network correlation for official case diaries.',
    tags: ['Tower Triangulation', 'Frequency Analysis', 'Common Number Extraction', 'Section 65B Admissible'],
    link: '/services/cdr-analysis',
  },
  {
    id: '03',
    code: 'SVC-IPDR',
    title: 'IPDR SESSION CORRELATION',
    icon: '🌐',
    color: '#00FF41',
    short: 'Internet Protocol Detail Record timeline analysis. Correlates public NAT IP mappings, ports, and ISP timestamps to identify cyber fraud syndicates.',
    tags: ['NAT Translation Mapping', 'Port Attribution', 'Timeline Reconstruction', 'Telecom Normalization'],
    link: '/services/ipdr-analysis',
  },
  {
    id: '04',
    code: 'SVC-OSINT',
    title: 'OSINT & DIGITAL INTELLIGENCE',
    icon: '🔍',
    color: '#00F5FF',
    short: 'Open-source intelligence investigations across public domain infrastructure, DNS records, public social footprints, and breach data cross-referencing.',
    tags: ['Domain Intel', 'IP & ASN Recon', 'Username Discovery', 'Entity Graphs'],
    link: '/services/osint-intelligence',
  },
  {
    id: '05',
    code: 'SVC-CYBERCELL',
    title: 'CYBER CELL SUPPORT',
    icon: '🛡️',
    color: '#FF6B35',
    short: 'Technical investigation assistance for state Cyber Cells and law enforcement officers. FIR technical breakdowns, evidence preservation, and Section 65B reports.',
    tags: ['FIR Technical Review', 'Evidence Preservation', 'Fraud Ring Profiling', 'Case Dossier Prep'],
    link: '/services/cyber-cell-support',
  },
  {
    id: '06',
    code: 'SVC-INDIA',
    title: 'INDIA CYBER INTELLIGENCE',
    icon: '🇮🇳',
    color: '#00FF41',
    short: 'National cyber awareness, threat intelligence feeds, fraud prevention research, and defensive security education inspired by Indian sovereign defense doctrine.',
    tags: ['National Threat Intel', 'UPI Fraud Countermeasures', 'Security Education', 'Sovereignty Creed'],
    link: '/services/india-cyber-intelligence',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 bg-[#03070E]/80">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.25em] text-[#00F5FF]/60 mb-2 uppercase">
            // 02 — SPECIALIZED CAPABILITIES & SERVICES
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider mb-4">
            MISSION <span className="text-[#00F5FF]">SERVICES</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8B949E] max-w-2xl mx-auto leading-relaxed">
            High-precision cybersecurity, mobile engineering, and forensic casework services built on integrity, lawful procedures, and authentic Indian innovation.
          </p>
        </div>

        {/* ══════════ CDR & IPDR ACTION DUAL BANNER ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* CDR Tool Banner Card */}
          <div className="hud rounded-xl p-6 border-l-4 border-l-[#00F5FF] flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#040912]">
            <div className="flex items-center gap-4">
              <span className="text-3xl p-3 rounded-lg bg-[#00F5FF]/10 border border-[#00F5FF]/20">📊</span>
              <div>
                <h4 className="font-orbitron font-bold text-base text-white">CDR ANALYZER TOOL</h4>
                <p className="font-mono text-xs text-[#8B949E] mt-0.5">Instant Call Record parsing & tower map</p>
              </div>
            </div>
            <Link href="/tools/cdr-analyzer" className="btn-cyber-primary py-2.5 px-6 text-xs whitespace-nowrap">
              OPEN CDR TOOL →
            </Link>
          </div>

          {/* IPDR Tool Banner Card */}
          <div className="hud rounded-xl p-6 border-l-4 border-l-[#FF9933] flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#040912]">
            <div className="flex items-center gap-4">
              <span className="text-3xl p-3 rounded-lg bg-[#FF9933]/10 border border-[#FF9933]/20">🌐</span>
              <div>
                <h4 className="font-orbitron font-bold text-base text-white">IPDR ANALYZER TOOL</h4>
                <p className="font-mono text-xs text-[#8B949E] mt-0.5">High-speed IP Detail Record session analysis</p>
              </div>
            </div>
            <Link href="/tools/ipdr-analyzer" className="btn-cyber-saffron py-2.5 px-6 text-xs whitespace-nowrap">
              OPEN IPDR TOOL →
            </Link>
          </div>
        </div>

        {/* ══════════ SERVICES GRID ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="hud rounded-xl p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#00F5FF]/50 group"
              style={{
                borderColor: `${service.color}25`,
                background: 'rgba(5, 9, 15, 0.78)',
              }}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{service.icon}</span>
                  <span className="font-mono text-[9px] text-[#8B949E] tracking-widest uppercase">
                    [{service.code}]
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-orbitron font-bold text-base mb-3 tracking-wide"
                  style={{ color: service.color }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-6">
                  {service.short}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] px-2 py-0.5 rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[#F0F6FC]/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <Link
                href={service.link}
                className="btn-cyber-secondary w-full text-center py-2.5 text-xs font-mono tracking-wider mt-auto"
                style={{
                  borderColor: `${service.color}40`,
                  color: service.color,
                }}
              >
                [ VIEW SERVICE SPEC → ]
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
