'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#030509] border-t border-[rgba(255,255,255,0.08)] pt-20 pb-16 px-6 sm:px-8 lg:px-12 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-[rgba(255,255,255,0.06)]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl border border-[rgba(255,255,255,0.2)] bg-[#0C121E] flex items-center justify-center font-mono text-xs font-bold text-white">
                TCI
              </div>
              <span className="font-orbitron font-black text-xl text-white tracking-wider">
                THE <span className="text-[#FF9933]">CYBER</span> <span className="text-[#00FF41]">INDIA</span>
              </span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-[#94A3B8] leading-[1.8] max-w-sm">
              Independent sovereign cybersecurity and intelligence initiative. Providing lawful investigation utilities, telecom forensics, and security research. Founded by <strong className="text-white">Hariom Singh</strong>.
            </p>

            <div className="font-mono text-xs text-[#00FF41] flex items-center gap-2.5 pt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF41] animate-ping" />
              <span className="font-semibold">DEFENSE INTELLIGENCE PLATFORM — INDIA 🇮🇳</span>
            </div>
          </div>

          {/* Col 1: Services */}
          <div className="space-y-4">
            <div className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              SERVICES
            </div>
            <ul className="space-y-3 font-sans text-xs text-[#94A3B8]">
              <li>
                <Link href="/services/android-app-development" className="hover:text-white transition-colors">
                  Android Development
                </Link>
              </li>
              <li>
                <Link href="/services/cdr-analysis" className="hover:text-white transition-colors">
                  CDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/ipdr-analysis" className="hover:text-white transition-colors">
                  IPDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/osint-intelligence" className="hover:text-white transition-colors">
                  OSINT Intelligence
                </Link>
              </li>
              <li>
                <Link href="/services/cyber-cell-support" className="hover:text-white transition-colors">
                  Cyber Cell Support
                </Link>
              </li>
              <li>
                <Link href="/services/india-cyber-intelligence" className="hover:text-white transition-colors">
                  India Cyber Intel
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Tools */}
          <div className="space-y-4">
            <div className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              TOOLS & ARSENAL
            </div>
            <ul className="space-y-3 font-sans text-xs text-[#94A3B8]">
              <li>
                <Link href="/tools/cdr-analyzer" className="hover:text-[#FF9933] transition-colors flex items-center gap-2">
                  <span className="text-[#FF9933]">●</span>
                  <span className="font-medium">CDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/ipdr-analyzer" className="hover:text-[#00FF41] transition-colors flex items-center gap-2">
                  <span className="text-[#00FF41]">●</span>
                  <span className="font-medium">IPDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/osint-tools" className="hover:text-white transition-colors">
                  OSINT Utilities
                </Link>
              </li>
              <li>
                <Link href="/tools/ip-intelligence" className="hover:text-white transition-colors">
                  IP Recon & STUN
                </Link>
              </li>
              <li>
                <Link href="/tools/digital-forensics" className="hover:text-white transition-colors">
                  Evidence Hash Calc
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Portal & Legal */}
          <div className="space-y-4">
            <div className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              PORTAL & LEGAL
            </div>
            <ul className="space-y-3 font-sans text-xs text-[#94A3B8]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Desk
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#FF9933] transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Gateway
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits Bar with Clean Spacing */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-[#94A3B8]">
          <div>
            © {new Date().getFullYear()} <strong className="text-white">THE CYBER INDIA</strong> — FOUNDED BY HARIOM SINGH. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="text-[#FF9933]">BHARAT FIRST</span>
            <span className="text-white/20">•</span>
            <span className="text-white">VANDE MATARAM</span>
            <span className="text-white/20">•</span>
            <span className="text-[#00FF41]">JAI HIND 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
