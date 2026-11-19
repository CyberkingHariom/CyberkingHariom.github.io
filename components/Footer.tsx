'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#010306] border-t border-[rgba(0,245,255,0.12)] pt-16 pb-12 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[rgba(255,255,255,0.06)]">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded border border-[#00F5FF]/40 bg-[#040810] flex items-center justify-center font-mono text-xs font-bold text-[#00F5FF]">
                TCI
              </div>
              <span className="font-orbitron font-black text-lg text-white tracking-wider">
                THE <span className="text-[#FF9933]">CYBER</span> <span className="text-[#00FF41]">INDIA</span>
              </span>
            </div>

            <p className="font-sans text-xs text-[#8B949E] leading-relaxed max-w-sm mb-6">
              Independent sovereign cybersecurity and intelligence initiative. Providing lawful investigation utilities, telecom forensics, and security research. Founded by <strong className="text-white">Hariom Singh</strong>.
            </p>

            <div className="font-mono text-[10px] text-[#00FF41] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF41] animate-ping" />
              <span>DEFENSE INTELLIGENCE PLATFORM — INDIA 🇮🇳</span>
            </div>
          </div>

          {/* Col 1: Services */}
          <div>
            <div className="font-orbitron font-bold text-xs text-white tracking-widest mb-4 uppercase">
              SERVICES
            </div>
            <ul className="space-y-2.5 font-sans text-xs text-[#8B949E]">
              <li>
                <Link href="/services/android-app-development" className="hover:text-[#00F5FF] transition-colors">
                  Android Development
                </Link>
              </li>
              <li>
                <Link href="/services/cdr-analysis" className="hover:text-[#00F5FF] transition-colors">
                  CDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/ipdr-analysis" className="hover:text-[#00F5FF] transition-colors">
                  IPDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/osint-intelligence" className="hover:text-[#00F5FF] transition-colors">
                  OSINT Intelligence
                </Link>
              </li>
              <li>
                <Link href="/services/cyber-cell-support" className="hover:text-[#00F5FF] transition-colors">
                  Cyber Cell Support
                </Link>
              </li>
              <li>
                <Link href="/services/india-cyber-intelligence" className="hover:text-[#00F5FF] transition-colors">
                  India Cyber Intel
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Tools */}
          <div>
            <div className="font-orbitron font-bold text-xs text-white tracking-widest mb-4 uppercase">
              TOOLS & ARSENAL
            </div>
            <ul className="space-y-2.5 font-sans text-xs text-[#8B949E]">
              <li>
                <Link href="/tools/cdr-analyzer" className="hover:text-[#00F5FF] transition-colors flex items-center gap-1.5">
                  <span className="text-[#00FF41]">●</span>
                  <span>CDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/ipdr-analyzer" className="hover:text-[#00F5FF] transition-colors flex items-center gap-1.5">
                  <span className="text-[#FF9933]">●</span>
                  <span>IPDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/osint-tools" className="hover:text-[#00F5FF] transition-colors">
                  OSINT Utilities
                </Link>
              </li>
              <li>
                <Link href="/tools/ip-intelligence" className="hover:text-[#00F5FF] transition-colors">
                  IP Recon & STUN
                </Link>
              </li>
              <li>
                <Link href="/tools/digital-forensics" className="hover:text-[#00F5FF] transition-colors">
                  Evidence Hash Calc
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Portal & Legal */}
          <div>
            <div className="font-orbitron font-bold text-xs text-white tracking-widest mb-4 uppercase">
              PORTAL & LEGAL
            </div>
            <ul className="space-y-2.5 font-sans text-xs text-[#8B949E]">
              <li>
                <Link href="/about" className="hover:text-[#00F5FF] transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#00F5FF] transition-colors">
                  Contact Desk
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#FF6B35] transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#00F5FF] transition-colors">
                  Admin Gateway
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#8B949E]">
          <div>
            © {new Date().getFullYear()} <strong className="text-white">THE CYBER INDIA</strong> — FOUNDED BY HARIOM SINGH. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2">
            <span>BHARAT FIRST</span>
            <span className="text-[#FF9933]">•</span>
            <span className="text-white">VANDE MATARAM</span>
            <span className="text-[#00FF41]">•</span>
            <span className="text-[#00F5FF]">JAI HIND 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
