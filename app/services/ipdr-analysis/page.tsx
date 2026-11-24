'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Globe2, Network, Activity, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function IpdrAnalysisServicePage() {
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
          <span className="text-[#38BDF8] font-semibold">IPDR SESSION CORRELATION</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#4ADE80] tracking-widest uppercase font-bold">
            // SERVICE MODULE 03
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            IPDR ANALYSIS & <span className="text-[#4ADE80]">SESSION ATTRIBUTION</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            De-anonymize suspect internet activity. Ingest high-volume Internet Protocol Detail Records to correlate public/private NAT translations, destination ports, and precise connection durations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          <div className="card-cyber p-7 sm:p-8 bg-[#0B1728]/95 border-[#138808]/40 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-[#138808]/40 flex items-center justify-center text-[#4ADE80]">
                <Network className="w-6 h-6" />
              </div>
              <h3 className="font-orbitron font-bold text-base sm:text-lg text-[#4ADE80]">
                NAT TRANSLATION & PORT ALLOCATION
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                Match target server logs with telecom Carrier-Grade NAT (CGNAT) allocation records. Resolve identical public IPs to distinct subscriber MSISDN identities using precise source port matching.
              </p>
              <ul className="space-y-2 font-mono text-xs text-[#F1F5F9]/90 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>CGNAT source port timestamp de-confliction</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>Destination IP and domain categorization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>Simultaneous session concurrency detection</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="card-cyber p-7 sm:p-8 bg-[#0B1728]/95 border-[#138808]/40 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-[#138808]/40 flex items-center justify-center text-[#4ADE80]">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-orbitron font-bold text-base sm:text-lg text-[#4ADE80]">
                SUSPECT TIMELINE RECONSTRUCTION
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                Correlate transaction fraud timestamps (banking UPI, phishing portals) with suspect IPDR activity spikes to reconstruct end-to-end evidence chains for criminal prosecution.
              </p>
              <ul className="space-y-2 font-mono text-xs text-[#F1F5F9]/90 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>Interactive Chart.js activity density graphs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>Uplink & downlink byte volume forensics</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>Automated Section 65B judicial evidence summary</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Direct Tool Launcher */}
        <div className="card-cyber p-8 sm:p-10 bg-[#101D30] border-[#38BDF8]/30 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-semibold">
              READY FOR OPERATIONAL USE
            </div>
            <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white">
              LAUNCH IPDR ANALYSIS TOOL ONLINE
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#B8C4D6]">
              Parse raw IPDR dumps directly in secure client-side browser runtime. Zero remote data leaks.
            </p>
          </div>
          <Link href="/tools/ipdr-analyzer" className="btn-green py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ OPEN WORKING IPDR TOOL → ]
          </Link>
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B1728] font-mono text-xs text-[#8B9BB0] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span><strong>STATUTORY NOTICE:</strong> IPDR tools are dedicated strictly for authorized investigation of lawfully obtained telecom records under Section 91 CrPC / BNSS.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
