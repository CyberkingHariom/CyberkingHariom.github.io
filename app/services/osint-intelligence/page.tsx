'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

const OSINT_PILLARS = [
  {
    title: 'Domain Intelligence & Infrastructure',
    icon: '🌐',
    desc: 'Deep investigation into domain registration dates, name servers, hosting provider telemetry, and SSL certificate issuer transparency logs.',
  },
  {
    title: 'IP Intelligence & ASN Mapping',
    icon: '📡',
    desc: 'Attributing IP addresses to Autonomous System Numbers (ASN), detecting bulletproof hosting providers, and evaluating BGP routing paths.',
  },
  {
    title: 'DNS Hierarchy & Subdomain Discovery',
    icon: '🔍',
    desc: 'Resolving A, AAAA, MX, TXT, CNAME, and PTR records. Identifying concealed phishing landing pages and illicit subdomain structures.',
  },
  {
    title: 'WHOIS Record Archival Research',
    icon: '📜',
    desc: 'Extracting historical registrar records, registrant organization aliases, and privacy-shielded administration contact indicators.',
  },
  {
    title: 'Public Username & Alias Research',
    icon: '👤',
    desc: 'Tracing suspect handles across 100+ public developer communities, gaming platforms, and social registries without accessing private data.',
  },
  {
    title: 'Public Website & Source Code Forensics',
    icon: '💻',
    desc: 'Analyzing HTML/JS source code signatures, tracking IDs (Google Analytics, Facebook Pixel), and exposed API keys on fraudulent portals.',
  },
  {
    title: 'Email Domain & MX Policy Verification',
    icon: '✉️',
    desc: 'Evaluating SPF, DKIM, and DMARC enforcement to determine email spoofability and map malicious business email compromise (BEC) syndicates.',
  },
  {
    title: 'Digital Footprint & Relationship Graphing',
    icon: '🕸️',
    desc: 'Synthesizing disparate public indicators into structured entity relationship graphs for clear visualization in investigative case diaries.',
  },
];

export default function OsintIntelligencePage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // SERVICE MODULE 04
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          OSINT <span className="text-[#00F5FF]">INTELLIGENCE SERVICES</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          Harnessing open-source intelligence to uncover adversarial infrastructure, map online threat actors, and trace digital crime syndicates. Conducted strictly through lawful public sources.
        </p>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {OSINT_PILLARS.map((p) => (
            <div
              key={p.title}
              className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(0,245,255,0.2)] flex flex-col justify-between hover:border-[#00F5FF]/50 transition-all"
            >
              <div>
                <span className="text-2xl mb-3 block">{p.icon}</span>
                <h3 className="font-orbitron font-bold text-sm text-white mb-2">
                  {p.title}
                </h3>
                <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Link to OSINT Suite */}
        <div className="hud rounded-xl p-8 bg-[#060D18] border border-[rgba(0,245,255,0.3)] mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#00F5FF] tracking-widest uppercase mb-1">
              AUTOMATED ONLINE ARSENAL
            </div>
            <h3 className="font-orbitron font-bold text-lg text-white">
              TRY THE BROWSER OSINT SUITE
            </h3>
            <p className="font-sans text-xs text-[#8B949E] mt-1">
              Test domain lookups, DNS resolution, and public handle discovery in real time.
            </p>
          </div>
          <Link href="/tools/osint-tools" className="btn-cyber-primary py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ LAUNCH OSINT SUITE → ]
          </Link>
        </div>

        {/* Responsible Use Notice */}
        <div className="p-4 rounded border border-[rgba(0,245,255,0.2)] bg-[rgba(0,245,255,0.03)] font-mono text-xs text-[#8B949E]">
          ⚖ <strong>PRIVACY & LAWFUL PROTOCOL:</strong> All OSINT workflows query strictly public sources and authorized defensive databases, respecting privacy boundaries and legal terms of service.
        </div>
      </main>

      <Footer />
    </div>
  );
}
