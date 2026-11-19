'use client';

import Link from 'next/link';

interface ToolCard {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  icon: string;
  desc: string;
  features: string[];
  specs: string;
  buttonText: string;
  toolUrl: string;
  isPrimary?: boolean;
}

const TOOLS_LIST: ToolCard[] = [
  {
    id: 'cdr-analyzer',
    name: 'CDR ANALYZER',
    badge: 'CRITICAL INVESTIGATION TOOL',
    badgeColor: '#FF9933',
    icon: '📊',
    desc: 'High-speed Call Detail Record parsing & tower triangulation engine. Eliminates the 15–30 day telecom format delay to give investigating officers immediate actionable intelligence.',
    features: [
      'Multi-telecom CSV & Excel format auto-normalization (Airtel, Jio, Vi, BSNL)',
      'Tower movement timeline & interactive Leaflet geographical cluster map',
      'Common number extraction across multi-suspect CDR dumps',
      'Instant Section 65B compliant Excel and PDF forensic report exports',
    ],
    specs: 'CLIENT-SIDE PRIVACY • ZERO SERVER LOGS • 100K+ RECORDS',
    buttonText: 'OPEN CDR TOOL',
    toolUrl: '/tools/cdr-analyzer',
    isPrimary: true,
  },
  {
    id: 'ipdr-analyzer',
    name: 'IPDR ANALYZER',
    badge: 'NETWORK FORENSIC ENGINE',
    badgeColor: '#00FF41',
    icon: '🌐',
    desc: 'Internet Protocol Detail Record analysis system. Correlates public/private NAT IP translations, destination ports, and session timestamps to establish suspect device attribution.',
    features: [
      'Massive IPDR log file ingestion with high-speed PapaParse processing',
      'Dynamic session duration & peak activity interactive Chart.js graphs',
      'ISP, ASN, and port-level protocol classification',
      'Automated court-ready timeline reconstruction & forensic audit trail',
    ],
    specs: 'CLIENT-SIDE EXECUTION • RAW LOG SUPPORT • HIGH-PRECISION TIMELINE',
    buttonText: 'OPEN IPDR TOOL',
    toolUrl: '/tools/ipdr-analyzer',
    isPrimary: true,
  },
  {
    id: 'osint-tools',
    name: 'OSINT INVESTIGATION SUITE',
    badge: 'RECONNAISSANCE',
    badgeColor: '#FF9933',
    icon: '🔍',
    desc: 'Automated open-source intelligence gathering across public domain registries, DNS hierarchy, and public records for suspect profiling.',
    features: [
      'DNS hierarchy & mail exchange (MX) risk scoring',
      'WHOIS registrar extraction & historical domain tracking',
      'Public username discovery across 100+ platforms',
    ],
    specs: 'OPEN SOURCE INTELLIGENCE • LAWFUL PUBLIC RECORDS',
    buttonText: 'ACCESS OSINT SUITE',
    toolUrl: '/tools/osint-tools',
  },
  {
    id: 'ip-intelligence',
    name: 'IP INTELLIGENCE & STUN',
    badge: 'DEFENSE RESEARCH',
    badgeColor: '#00FF41',
    icon: '📡',
    desc: 'STUN protocol analysis and network transport reconnaissance. Identifies reflexive public transport addresses and VPN proxy structures.',
    features: [
      'STUN/WebRTC candidate gathering and NAT unmasking research',
      'ASN routing table and autonomous system mapping',
      'Tor exit node & proxy header verification',
    ],
    specs: 'NETWORK FORENSICS • RECONNAISSANCE RESEARCH',
    buttonText: 'ACCESS IP INTEL',
    toolUrl: '/tools/ip-intelligence',
  },
  {
    id: 'digital-forensics',
    name: 'EVIDENCE HASH & INTEGRITY',
    badge: 'FORENSIC STANDARDS',
    badgeColor: '#FFFFFF',
    icon: '#',
    desc: 'Cryptographic checksum verification tool for digital evidence integrity. Generates immutable records to maintain strict chain-of-custody.',
    features: [
      'Simultaneous MD5, SHA-1, SHA-256, and SHA-512 calculation',
      'Zero-write read streaming preserving file access timestamps',
      'Batch processing for seized memory dumps and disk images',
    ],
    specs: 'CRYPTOGRAPHIC INTEGRITY • CHAIN OF CUSTODY',
    buttonText: 'CALCULATE HASHES',
    toolUrl: '/tools/digital-forensics',
  },
];

export default function ToolsSection() {
  return (
    <section id="tools" className="relative py-32 px-6 sm:px-8 lg:px-12 z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="font-mono text-xs tracking-[0.3em] text-[#FF9933] uppercase font-bold">
            // 01 — LAW ENFORCEMENT & INVESTIGATION ARSENAL
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            INTELLIGENCE & <span className="text-[#FF9933]">FORENSIC TOOLS</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed pt-2">
            Proprietary utilities engineered for law enforcement officers, cybercrime investigators, and security researchers. Designed for 100% client-side privacy, lawful analysis, and court admissibility.
          </p>
        </div>

        {/* ══════════ TOP ROW: TWO CRITICAL PRIMARY TOOLS (CDR & IPDR) ══════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {TOOLS_LIST.filter((t) => t.isPrimary).map((tool) => (
            <div
              key={tool.id}
              className={`p-8 sm:p-10 flex flex-col justify-between ${
                tool.id === 'cdr-analyzer' ? 'card-tci-saffron' : 'card-tci-green'
              }`}
            >
              <div className="space-y-6">
                {/* Header Badge */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span
                    className={
                      tool.id === 'cdr-analyzer' ? 'badge-pill-saffron font-bold' : 'badge-pill-green font-bold'
                    }
                  >
                    {tool.badge}
                  </span>
                  <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">
                    AUTHORITY GRADE
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-center gap-4 pt-1">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border border-[rgba(255,255,255,0.15)] bg-[#0C121E]"
                  >
                    {tool.icon}
                  </div>
                  <div>
                    <h3 className="font-orbitron font-black text-2xl text-white tracking-wider">
                      {tool.name}
                    </h3>
                    <div className="font-mono text-xs text-[#94A3B8] tracking-widest mt-1">
                      STANDALONE WEB WORKBENCH
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-[#CBD5E1] leading-[1.8]">
                  {tool.desc}
                </p>

                {/* Features with Generous Spacing */}
                <div className="space-y-3 pt-2">
                  {tool.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs font-mono text-[#F1F5F9]">
                      <span className="text-[#00FF41] font-bold text-sm">✓</span>
                      <span className="leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Privacy Specs */}
                <div className="font-mono text-[11px] tracking-wider text-[#94A3B8] bg-[#05080E]/90 p-3.5 rounded-xl border border-[rgba(255,255,255,0.08)]">
                  ⚙ {tool.specs}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href={tool.toolUrl}
                  className={
                    tool.id === 'cdr-analyzer'
                      ? 'btn-tci-saffron w-full text-center py-4 text-xs font-bold'
                      : 'btn-tci-green w-full text-center py-4 text-xs font-bold'
                  }
                >
                  [ {tool.buttonText} ]
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* ══════════ SECONDARY TOOLS ROW ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TOOLS_LIST.filter((t) => !t.isPrimary).map((tool) => (
            <div
              key={tool.id}
              className="glass-card-luxury p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="badge-pill-neutral font-bold text-[10px]">
                    {tool.badge}
                  </span>
                  <span className="text-2xl">{tool.icon}</span>
                </div>

                <h3 className="font-orbitron font-bold text-base text-white tracking-wide pt-1">
                  {tool.name}
                </h3>

                <p className="font-sans text-xs text-[#94A3B8] leading-[1.7]">
                  {tool.desc}
                </p>

                <ul className="space-y-2 pt-2 text-xs font-mono text-[#CBD5E1]">
                  {tool.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#FF9933]">›</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href={tool.toolUrl}
                  className="btn-tci-outline w-full text-center py-3 text-xs tracking-wider font-bold"
                >
                  [ {tool.buttonText} ]
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Legal & Responsible Notice */}
        <div className="mt-16 p-6 rounded-2xl bg-[#0C121E]/80 border border-[rgba(255,153,51,0.25)] text-center font-mono text-xs text-[#94A3B8] leading-relaxed max-w-4xl mx-auto">
          ⚖ <strong className="text-[#FF9933]">RESPONSIBLE USE NOTICE:</strong> All analysis utilities operate strictly on lawfully obtained records and public data. Unauthorized access or interception is strictly prohibited under the Indian Information Technology Act, 2000.
        </div>
      </div>
    </section>
  );
}
