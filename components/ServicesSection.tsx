'use client';

import Link from 'next/link';

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  icon: string;
  accent: 'saffron' | 'green' | 'white';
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
    accent: 'saffron',
    short: 'Custom, defense-grade Android application development with secure architecture, OWASP Mobile Top 10 compliance, and authorized consent-based remote device management.',
    tags: ['Custom Android App', 'UI/UX Architecture', 'App Security Testing', 'Enterprise MDM'],
    link: '/services/android-app-development',
  },
  {
    id: '02',
    code: 'SVC-CDR',
    title: 'CDR ANALYSIS & RECON',
    icon: '📊',
    accent: 'white',
    short: 'Comprehensive Call Detail Record triangulation, movement sequence reconstruction, and cross-suspect calling network correlation for official case diaries.',
    tags: ['Tower Triangulation', 'Frequency Analysis', 'Common Number Extraction', 'Section 65B Admissible'],
    link: '/services/cdr-analysis',
  },
  {
    id: '03',
    code: 'SVC-IPDR',
    title: 'IPDR SESSION CORRELATION',
    icon: '🌐',
    accent: 'green',
    short: 'Internet Protocol Detail Record timeline analysis. Correlates public NAT IP mappings, ports, and ISP timestamps to identify cyber fraud syndicates.',
    tags: ['NAT Translation Mapping', 'Port Attribution', 'Timeline Reconstruction', 'Telecom Normalization'],
    link: '/services/ipdr-analysis',
  },
  {
    id: '04',
    code: 'SVC-OSINT',
    title: 'OSINT & DIGITAL INTELLIGENCE',
    icon: '🔍',
    accent: 'saffron',
    short: 'Open-source intelligence investigations across public domain infrastructure, DNS records, public social footprints, and breach data cross-referencing.',
    tags: ['Domain Intel', 'IP & ASN Recon', 'Username Discovery', 'Entity Graphs'],
    link: '/services/osint-intelligence',
  },
  {
    id: '05',
    code: 'SVC-CYBERCELL',
    title: 'CYBER CELL SUPPORT',
    icon: '🛡️',
    accent: 'white',
    short: 'Technical investigation assistance for state Cyber Cells and law enforcement officers. FIR technical breakdowns, evidence preservation, and Section 65B reports.',
    tags: ['FIR Technical Review', 'Evidence Preservation', 'Fraud Ring Profiling', 'Case Dossier Prep'],
    link: '/services/cyber-cell-support',
  },
  {
    id: '06',
    code: 'SVC-INDIA',
    title: 'INDIA CYBER INTELLIGENCE',
    icon: '🇮🇳',
    accent: 'green',
    short: 'National cyber awareness, threat intelligence feeds, fraud prevention research, and defensive security education inspired by Indian sovereign defense doctrine.',
    tags: ['National Threat Intel', 'UPI Fraud Countermeasures', 'Security Education', 'Sovereignty Creed'],
    link: '/services/india-cyber-intelligence',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-32 px-6 sm:px-8 lg:px-12 z-10 bg-[#04070D]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="font-mono text-xs tracking-[0.3em] text-[#00FF41] uppercase font-bold">
            // 02 — SPECIALIZED CAPABILITIES & SERVICES
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            MISSION <span className="text-[#00FF41]">SERVICES</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed pt-2">
            High-precision cybersecurity, mobile engineering, and forensic casework services built on integrity, lawful procedures, and authentic Indian innovation.
          </p>
        </div>

        {/* ══════════ CDR & IPDR ACTION DUAL BANNER ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* CDR Tool Banner Card */}
          <div className="card-tci-saffron p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <span className="text-3xl p-3.5 rounded-2xl bg-[#FF9933]/15 border border-[#FF9933]/30">📊</span>
              <div>
                <h4 className="font-orbitron font-bold text-lg text-white">CDR ANALYZER TOOL</h4>
                <p className="font-mono text-xs text-[#94A3B8] mt-1">Instant Call Record parsing & tower map</p>
              </div>
            </div>
            <Link href="/tools/cdr-analyzer" className="btn-tci-saffron py-3 px-6 text-xs whitespace-nowrap">
              OPEN CDR TOOL →
            </Link>
          </div>

          {/* IPDR Tool Banner Card */}
          <div className="card-tci-green p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <span className="text-3xl p-3.5 rounded-2xl bg-[#00FF41]/15 border border-[#00FF41]/30">🌐</span>
              <div>
                <h4 className="font-orbitron font-bold text-lg text-white">IPDR ANALYZER TOOL</h4>
                <p className="font-mono text-xs text-[#94A3B8] mt-1">High-speed IP Detail Record session analysis</p>
              </div>
            </div>
            <Link href="/tools/ipdr-analyzer" className="btn-tci-green py-3 px-6 text-xs whitespace-nowrap">
              OPEN IPDR TOOL →
            </Link>
          </div>
        </div>

        {/* ══════════ SERVICES GRID ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`p-8 flex flex-col justify-between ${
                service.accent === 'saffron'
                  ? 'card-tci-saffron'
                  : service.accent === 'green'
                    ? 'card-tci-green'
                    : 'glass-card-luxury'
              }`}
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{service.icon}</span>
                  <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">
                    [{service.code}]
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-orbitron font-bold text-lg text-white tracking-wide pt-1">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs text-[#94A3B8] leading-[1.8]">
                  {service.short}
                </p>

                {/* Tags with Generous Spacing */}
                <div className="flex flex-wrap gap-2 pt-3">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="badge-pill-neutral font-medium text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href={service.link}
                  className="btn-tci-outline w-full text-center py-3 text-xs font-mono tracking-wider font-bold"
                >
                  [ VIEW SERVICE SPEC → ]
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
