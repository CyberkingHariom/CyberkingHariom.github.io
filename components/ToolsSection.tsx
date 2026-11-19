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
    badgeColor: '#00F5FF',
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
    badgeColor: '#FF9933',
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
    badgeColor: '#00FF41',
    icon: '🔍',
    desc: 'Automated open-source intelligence gathering across public domain registries, DNS hierarchy, and public records for suspect profiling.',
    features: [
      'DNS hierarchy & mail exchange (MX) risk scoring',
      'WHOIS registrar extraction & historical domain tracking',
      'Public username discovery across 100+ platforms',
      'Automated threat indicators and entity mapping',
    ],
    specs: 'OPEN SOURCE INTELLIGENCE • LAWFUL PUBLIC RECORDS',
    buttonText: 'ACCESS OSINT SUITE',
    toolUrl: '/tools/osint-tools',
  },
  {
    id: 'ip-intelligence',
    name: 'IP INTELLIGENCE & STUN',
    badge: 'DEFENSE RESEARCH',
    badgeColor: '#00F5FF',
    icon: '📡',
    desc: 'STUN protocol analysis and network transport reconnaissance. Identifies reflexive public transport addresses and VPN proxy structures.',
    features: [
      'STUN/WebRTC candidate gathering and NAT unmasking research',
      'ASN routing table and autonomous system mapping',
      'Tor exit node & proxy header verification',
      'Detailed network path & ISP ownership reports',
    ],
    specs: 'NETWORK FORENSICS • RECONNAISSANCE RESEARCH',
    buttonText: 'ACCESS IP INTEL',
    toolUrl: '/tools/ip-intelligence',
  },
  {
    id: 'digital-forensics',
    name: 'EVIDENCE HASH & INTEGRITY',
    badge: 'FORENSIC STANDARDS',
    badgeColor: '#FF6B35',
    icon: '#',
    desc: 'Cryptographic checksum verification tool for digital evidence integrity. Generates immutable records to maintain strict chain-of-custody.',
    features: [
      'Simultaneous MD5, SHA-1, SHA-256, and SHA-512 calculation',
      'Zero-write read streaming preserving file access timestamps',
      'Batch processing for seized memory dumps and disk images',
      'Section 65B Indian Evidence Act verification certificates',
    ],
    specs: 'CRYPTOGRAPHIC INTEGRITY • CHAIN OF CUSTODY',
    buttonText: 'CALCULATE HASHES',
    toolUrl: '/tools/digital-forensics',
  },
];

export default function ToolsSection() {
  return (
    <section id="tools" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.25em] text-[#00F5FF]/60 mb-2 uppercase">
            // 01 — LAW ENFORCEMENT & INVESTIGATION ARSENAL
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider mb-4">
            INTELLIGENCE & <span className="text-[#00F5FF]">FORENSIC TOOLS</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#8B949E] max-w-2xl mx-auto leading-relaxed">
            Proprietary utilities engineered for law enforcement officers, cybercrime investigators, and security researchers. Designed for 100% client-side privacy, lawful analysis, and court admissibility.
          </p>
        </div>

        {/* ══════════ TOP ROW: TWO CRITICAL PRIMARY TOOLS (CDR & IPDR) ══════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {TOOLS_LIST.filter((t) => t.isPrimary).map((tool) => (
            <div
              key={tool.id}
              className="hud rounded-xl p-6 sm:p-8 flex flex-col justify-between border-2 transition-all duration-300 group hover:shadow-[0_0_35px_rgba(0,245,255,0.18)]"
              style={{
                borderColor: tool.id === 'cdr-analyzer' ? 'rgba(0,245,255,0.35)' : 'rgba(255,153,51,0.35)',
                background: 'rgba(5, 10, 18, 0.88)',
              }}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <span
                    className="font-mono text-[10px] tracking-widest px-3 py-1 rounded font-bold"
                    style={{
                      background: `${tool.badgeColor}15`,
                      color: tool.badgeColor,
                      border: `1px solid ${tool.badgeColor}40`,
                    }}
                  >
                    {tool.badge}
                  </span>
                  <span className="font-mono text-[9px] text-[#8B949E] tracking-widest uppercase">
                    AUTHORITY GRADE
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl border"
                    style={{
                      background: `${tool.badgeColor}10`,
                      borderColor: `${tool.badgeColor}30`,
                    }}
                  >
                    {tool.icon}
                  </div>
                  <div>
                    <h3 className="font-orbitron font-black text-xl text-white tracking-wider">
                      {tool.name}
                    </h3>
                    <div className="font-mono text-[10px] text-[#00F5FF]/70 tracking-widest mt-0.5">
                      STANDALONE WEB WORKBENCH
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-[#8B949E] leading-relaxed mb-6">
                  {tool.desc}
                </p>

                {/* Features */}
                <div className="space-y-2.5 mb-6">
                  {tool.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-[#F0F6FC]/85">
                      <span className="text-[#00FF41] font-bold">✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Privacy Specs */}
                <div className="font-mono text-[10px] tracking-wider text-[#00F5FF]/60 bg-[#02050A] p-2.5 rounded border border-[rgba(0,245,255,0.12)] mb-6">
                  ⚙ {tool.specs}
                </div>
              </div>

              {/* Action Button */}
              <Link
                href={tool.toolUrl}
                className={
                  tool.id === 'cdr-analyzer'
                    ? 'btn-cyber-primary w-full text-center py-4 text-xs font-bold'
                    : 'btn-cyber-saffron w-full text-center py-4 text-xs font-bold'
                }
              >
                [ {tool.buttonText} ]
              </Link>
            </div>
          ))}
        </div>

        {/* ══════════ SECONDARY TOOLS ROW ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOOLS_LIST.filter((t) => !t.isPrimary).map((tool) => (
            <div
              key={tool.id}
              className="glass-card rounded-lg p-6 flex flex-col justify-between hover:border-[rgba(0,245,255,0.4)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-mono text-[9px] px-2 py-0.5 rounded"
                    style={{
                      background: `${tool.badgeColor}15`,
                      color: tool.badgeColor,
                      border: `1px solid ${tool.badgeColor}30`,
                    }}
                  >
                    {tool.badge}
                  </span>
                  <span className="text-xl">{tool.icon}</span>
                </div>

                <h3 className="font-orbitron font-bold text-sm text-white mb-2 tracking-wide">
                  {tool.name}
                </h3>

                <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-4">
                  {tool.desc}
                </p>

                <ul className="space-y-1.5 mb-6 text-[11px] font-mono text-[#8B949E]">
                  {tool.features.slice(0, 2).map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#00F5FF]">›</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tool.toolUrl}
                className="btn-cyber-secondary w-full text-center py-2.5 text-[11px] tracking-wider"
              >
                [ {tool.buttonText} ]
              </Link>
            </div>
          ))}
        </div>

        {/* Mandatory Legal & Responsible Use Banner */}
        <div className="mt-12 p-4 rounded-lg bg-[rgba(255,107,53,0.05)] border border-[rgba(255,107,53,0.25)] text-center font-mono text-xs text-[#8B949E]">
          ⚖ <strong className="text-[#FF9933]">RESPONSIBLE USE NOTICE:</strong> All analysis utilities operate strictly on lawfully obtained records and public data. Unauthorized access or interception is strictly prohibited under the Indian Information Technology Act, 2000.
        </div>
      </div>
    </section>
  );
}
