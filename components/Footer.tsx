'use client';

import Link from 'next/link';
import { useSiteConfig } from './siteConfig';
import { Shield, ExternalLink, Heart } from 'lucide-react';

export default function Footer() {
  const { config } = useSiteConfig();
  const footer = config.footer;

  return (
    <footer className="relative bg-[#050C16] border-t border-white/[0.08] pt-20 pb-16 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#38BDF8]/40 bg-[#0B1728] shadow-[0_0_15px_rgba(56,189,248,0.2)] flex items-center justify-center">
                <img
                  src={config.settings.logoUrl || '/profile.jpg'}
                  alt="THE CYBER INDIA"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
                  }}
                />
              </div>
              <div>
                <span className="font-orbitron font-black text-lg text-white tracking-wider group-hover:text-[#38BDF8] transition-colors">
                  THE <span className="text-[#38BDF8]">CYBER</span> INDIA
                </span>
                <span className="text-sm ml-1.5">🇮🇳</span>
              </div>
            </Link>

            <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8] max-w-sm">
              {footer.description ||
                'Independent cybersecurity and intelligence initiative providing lawful investigation utilities, telecom analytics, digital forensics, cybersecurity research and education. Founded by Hariom Singh.'}
            </p>

            <div className="font-mono text-xs text-[#38BDF8] flex items-center gap-2 pt-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
              <span>{footer.tagline || 'DEFENSE INTELLIGENCE PLATFORM — INDIA'}</span>
            </div>
          </div>

          {/* Col 1: Services */}
          <div className="space-y-4">
            <div className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              SERVICES
            </div>
            <ul className="space-y-2.5 font-sans text-xs text-[#B8C4D6]">
              <li>
                <Link href="/services/android-app-development" className="hover:text-[#38BDF8] transition-colors">
                  Android Development
                </Link>
              </li>
              <li>
                <Link href="/services/cdr-analysis" className="hover:text-[#38BDF8] transition-colors">
                  CDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/ipdr-analysis" className="hover:text-[#38BDF8] transition-colors">
                  IPDR Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/osint-intelligence" className="hover:text-[#38BDF8] transition-colors">
                  OSINT Intelligence
                </Link>
              </li>
              <li>
                <Link href="/services/cyber-cell-support" className="hover:text-[#38BDF8] transition-colors">
                  Cyber Cell Support
                </Link>
              </li>
              <li>
                <Link href="/services/india-cyber-intelligence" className="hover:text-[#38BDF8] transition-colors">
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
            <ul className="space-y-2.5 font-sans text-xs text-[#B8C4D6]">
              <li>
                <Link href="/tools/cdr-analyzer" className="hover:text-[#FF9933] transition-colors flex items-center gap-1.5">
                  <span className="text-[#FF9933]">●</span>
                  <span className="font-medium">CDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/ipdr-analyzer" className="hover:text-[#4ADE80] transition-colors flex items-center gap-1.5">
                  <span className="text-[#4ADE80]">●</span>
                  <span className="font-medium">IPDR Analyzer</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/osint-tools" className="hover:text-[#38BDF8] transition-colors">
                  OSINT Utilities
                </Link>
              </li>
              <li>
                <Link href="/tools/ip-intelligence" className="hover:text-[#38BDF8] transition-colors">
                  IP Recon & STUN
                </Link>
              </li>
              <li>
                <Link href="/tools/digital-forensics" className="hover:text-[#38BDF8] transition-colors">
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
            <ul className="space-y-2.5 font-sans text-xs text-[#B8C4D6]">
              <li>
                <Link href="/about" className="hover:text-[#38BDF8] transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#38BDF8] transition-colors">
                  Contact Desk
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#FF9933] transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#38BDF8] transition-colors">
                  Admin Gateway
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-[#8B9BB0]">
          <div>
            © {new Date().getFullYear()} <strong className="text-white">THE CYBER INDIA</strong> — FOUNDED BY HARIOM SINGH. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-[#FF9933]">BHARAT FIRST</span>
            <span className="text-white/20">•</span>
            <span className="text-white">VANDE MATARAM</span>
            <span className="text-white/20">•</span>
            <span className="text-[#138808]">JAI HIND 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
