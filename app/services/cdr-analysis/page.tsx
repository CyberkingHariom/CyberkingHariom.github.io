'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function CdrAnalysisServicePage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#FF9933] tracking-widest mb-2 uppercase">
          // SERVICE MODULE 02
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          CDR ANALYSIS & <span className="text-[#FF9933]">TELECOM FORENSICS</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          Transform raw, fragmented telecom Call Detail Records into actionable intelligence. Correlate suspect locations, identify conspirator calling circles, and generate Section 65B compliant judicial evidence.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(255,153,51,0.25)]">
            <h3 className="font-orbitron font-bold text-base text-[#FF9933] mb-3">
              CELL TOWER TRIANGULATION & TRACKING
            </h3>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-4">
              Ingest multi-day call records to map subscriber movement timelines across Azimuth sectors and cell site IDs. Accurately pinpoint location transitions during critical incident windows.
            </p>
            <ul className="space-y-1.5 font-mono text-xs text-[#F0F6FC]/80">
              <li>✓ Airtel, Jio, Vi, BSNL dump auto-mapping</li>
              <li>✓ Day / Night habit location clustering</li>
              <li>✓ Tower switch sequence velocity analysis</li>
            </ul>
          </div>

          <div className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(255,153,51,0.25)]">
            <h3 className="font-orbitron font-bold text-base text-[#FF9933] mb-3">
              CONSPIRATOR CIRCLE & COMMON NUMBER LINKING
            </h3>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-4">
              Cross-correlate multiple CDR dumps across unrelated complaints to identify common confederates, mule account coordinators, and burner SIM patterns.
            </p>
            <ul className="space-y-1.5 font-mono text-xs text-[#F0F6FC]/80">
              <li>✓ Multi-victim calling cross-reference</li>
              <li>✓ IMEI swapping and multi-SIM handset detection</li>
              <li>✓ Automated call duration vs frequency graphs</li>
            </ul>
          </div>
        </div>

        {/* Tool Direct Card */}
        <div className="hud rounded-xl p-8 bg-[#060D18] border border-[rgba(0,245,255,0.3)] mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#00F5FF] tracking-widest uppercase mb-1">
              READY FOR OPERATIONAL USE
            </div>
            <h3 className="font-orbitron font-bold text-lg text-white">
              LAUNCH CDR ANALYSIS TOOL ONLINE
            </h3>
            <p className="font-sans text-xs text-[#8B949E] mt-1">
              Ingest your CSV or Excel records right now in client-side secure runtime.
            </p>
          </div>
          <Link href="/tools/cdr-analyzer" className="btn-cyber-primary py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ OPEN WORKING CDR TOOL → ]
          </Link>
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded border border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.04)] font-mono text-xs text-[#8B949E]">
          ⚖ <strong>STATUTORY COMPLIANCE:</strong> CDR analysis services are strictly limited to authorized investigation personnel analyzing lawfully subpoenaed or provided telecom records under relevant procedural codes.
        </div>
      </main>

      <Footer />
    </div>
  );
}
