'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { PhoneCall, Radio, FileSpreadsheet, CheckCircle2, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export default function CdrAnalysisServicePage() {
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
          <span className="text-[#38BDF8] font-semibold">CDR ANALYSIS & RECON</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#FF9933] tracking-widest uppercase font-bold">
            // SERVICE MODULE 02
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            CDR ANALYSIS & <span className="text-[#FF9933]">TELECOM FORENSICS</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Transform raw, fragmented telecom Call Detail Records into actionable intelligence. Correlate suspect locations, identify conspirator calling circles, and generate Section 65B compliant judicial evidence.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          <div className="card-cyber p-7 sm:p-8 bg-[#0B1728]/95 border-[#FF9933]/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-[#FF9933]/30 flex items-center justify-center text-[#FF9933]">
                <Radio className="w-6 h-6" />
              </div>
              <h3 className="font-orbitron font-bold text-base sm:text-lg text-[#FF9933]">
                CELL TOWER TRIANGULATION & TRACKING
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                Ingest multi-day call records to map subscriber movement timelines across Azimuth sectors and cell site IDs. Accurately pinpoint location transitions during critical incident windows.
              </p>
              <ul className="space-y-2 font-mono text-xs text-[#F1F5F9]/90 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>Airtel, Jio, Vi, BSNL dump auto-normalization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>Day / Night habit location clustering</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>Tower switch sequence velocity analysis</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="card-cyber p-7 sm:p-8 bg-[#0B1728]/95 border-[#FF9933]/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-[#FF9933]/30 flex items-center justify-center text-[#FF9933]">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="font-orbitron font-bold text-base sm:text-lg text-[#FF9933]">
                CONSPIRATOR CIRCLE & COMMON NUMBER LINKING
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                Cross-correlate multiple CDR dumps across unrelated complaints to identify common confederates, mule account coordinators, and burner SIM patterns.
              </p>
              <ul className="space-y-2 font-mono text-xs text-[#F1F5F9]/90 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>Multi-victim calling cross-reference</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>IMEI swapping and multi-SIM handset detection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                  <span>Automated call duration vs frequency graphs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Direct Tool Launch Card */}
        <div className="card-cyber p-8 sm:p-10 bg-[#101D30] border-[#38BDF8]/30 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-semibold">
              READY FOR OPERATIONAL USE
            </div>
            <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white">
              LAUNCH CDR ANALYSIS TOOL ONLINE
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#B8C4D6]">
              Ingest your CSV or Excel records right now in client-side secure runtime. 100% privacy preserved.
            </p>
          </div>
          <Link href="/tools/cdr-analyzer" className="btn-saffron py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ OPEN WORKING CDR TOOL → ]
          </Link>
        </div>

        {/* Compliance Notice */}
        <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B1728] font-mono text-xs text-[#8B9BB0] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span><strong>STATUTORY COMPLIANCE:</strong> CDR analysis utilities are strictly limited to authorized investigation personnel analyzing lawfully obtained telecom records under procedural codes.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
