'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Globe, Radio, Search, FileText, User, Code, Mail, Network, ShieldCheck, ArrowRight } from 'lucide-react';

const OSINT_PILLARS = [
  {
    title: 'Domain Intelligence & Infrastructure',
    icon: Globe,
    desc: 'Deep investigation into domain registration dates, name servers, hosting provider telemetry, and SSL certificate issuer transparency logs.',
  },
  {
    title: 'IP Intelligence & ASN Mapping',
    icon: Radio,
    desc: 'Attributing IP addresses to Autonomous System Numbers (ASN), detecting bulletproof hosting providers, and evaluating BGP routing paths.',
  },
  {
    title: 'DNS Hierarchy & Subdomain Discovery',
    icon: Search,
    desc: 'Resolving A, AAAA, MX, TXT, CNAME, and PTR records. Identifying concealed phishing landing pages and illicit subdomain structures.',
  },
  {
    title: 'WHOIS Record Archival Research',
    icon: FileText,
    desc: 'Extracting historical registrar records, registrant organization aliases, and privacy-shielded administration contact indicators.',
  },
  {
    title: 'Public Username & Alias Research',
    icon: User,
    desc: 'Tracing suspect handles across 100+ public developer communities, gaming platforms, and social registries without accessing private data.',
  },
  {
    title: 'Public Source Code & Signature Forensics',
    icon: Code,
    desc: 'Analyzing HTML/JS source code signatures, tracking IDs (Google Analytics, Pixels), and exposed API keys on fraudulent portals.',
  },
  {
    title: 'Email Domain & MX Policy Verification',
    icon: Mail,
    desc: 'Evaluating SPF, DKIM, and DMARC enforcement to determine email spoofability and map malicious business email compromise (BEC) syndicates.',
  },
  {
    title: 'Digital Footprint & Relationship Graphing',
    icon: Network,
    desc: 'Synthesizing disparate public indicators into structured entity relationship graphs for clear visualization in investigative case diaries.',
  },
];

export default function OsintIntelligencePage() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#38BDF8] transition-colors">SERVICES</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">OSINT & DIGITAL INTELLIGENCE</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // SERVICE MODULE 04
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            OSINT <span className="text-[#38BDF8]">INTELLIGENCE SERVICES</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Harnessing open-source intelligence to uncover adversarial infrastructure, map online threat actors, and trace digital crime syndicates. Conducted strictly through lawful public sources.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {OSINT_PILLARS.map((p) => {
            const IconComp = p.icon;
            return (
              <div
                key={p.title}
                className="card-cyber p-6 bg-[#0B1728]/95 border-white/[0.08] flex flex-col justify-between hover:border-[#38BDF8]/50 transition-all group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#07111F] border border-white/[0.08] flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-orbitron font-bold text-sm text-white group-hover:text-[#38BDF8] transition-colors">
                    {p.title}
                  </h3>
                  <p className="font-sans text-xs text-[#B8C4D6] leading-[1.8]">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct Link to OSINT Suite */}
        <div className="card-cyber p-8 sm:p-10 bg-[#101D30] border-[#38BDF8]/30 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-semibold">
              AUTOMATED ONLINE ARSENAL
            </div>
            <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white">
              TRY THE BROWSER OSINT SUITE
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#B8C4D6]">
              Test domain lookups, DNS resolution, and public handle discovery in real time.
            </p>
          </div>
          <Link href="/tools/osint-tools" className="btn-electric py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ LAUNCH OSINT SUITE → ]
          </Link>
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B1728] font-mono text-xs text-[#8B9BB0] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span><strong>PRIVACY & LAWFUL PROTOCOL:</strong> All OSINT workflows query strictly public sources and authorized defensive databases, respecting privacy boundaries and legal terms of service.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
