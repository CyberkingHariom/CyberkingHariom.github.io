'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function IpdrAnalysisServicePage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00FF41] tracking-widest mb-2 uppercase">
          // SERVICE MODULE 03
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          IPDR ANALYSIS & <span className="text-[#00FF41]">SESSION ATTRIBUTION</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          De-anonymize suspect internet activity. Ingest high-volume Internet Protocol Detail Records to correlate public/private NAT translations, destination ports, and precise connection durations.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(0,255,65,0.25)]">
            <h3 className="font-orbitron font-bold text-base text-[#00FF41] mb-3">
              NAT TRANSLATION & PORT ALLOCATION
            </h3>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-4">
              Match target server logs with telecom Carrier-Grade NAT (CGNAT) allocation records. Resolve identical public IPs to distinct subscriber MSISDN identities using precise source port matching.
            </p>
            <ul className="space-y-1.5 font-mono text-xs text-[#F0F6FC]/80">
              <li>✓ CGNAT source port timestamp de-confliction</li>
              <li>✓ Destination IP and domain categorization</li>
              <li>✓ Simultaneous session concurrency detection</li>
            </ul>
          </div>

          <div className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(0,255,65,0.25)]">
            <h3 className="font-orbitron font-bold text-base text-[#00FF41] mb-3">
              SUSPECT TIMELINE RECONSTRUCTION
            </h3>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed mb-4">
              Correlate transaction fraud timestamps (banking UPI, phishing portals) with suspect IPDR activity spikes to reconstruct end-to-end evidence chains for criminal prosecution.
            </p>
            <ul className="space-y-1.5 font-mono text-xs text-[#F0F6FC]/80">
              <li>✓ Interactive Chart.js activity density graphs</li>
              <li>✓ Uplink & downlink byte volume forensics</li>
              <li>✓ Automated Section 65B judicial evidence summary</li>
            </ul>
          </div>
        </div>

        {/* Direct Tool Launcher */}
        <div className="hud rounded-xl p-8 bg-[#060D18] border border-[rgba(255,153,51,0.3)] mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#FF9933] tracking-widest uppercase mb-1">
              READY FOR OPERATIONAL USE
            </div>
            <h3 className="font-orbitron font-bold text-lg text-white">
              LAUNCH IPDR ANALYSIS TOOL ONLINE
            </h3>
            <p className="font-sans text-xs text-[#8B949E] mt-1">
              Parse raw IPDR dumps directly in secure client-side browser runtime.
            </p>
          </div>
          <Link href="/tools/ipdr-analyzer" className="btn-cyber-saffron py-3.5 px-8 text-xs font-bold whitespace-nowrap">
            [ OPEN WORKING IPDR TOOL → ]
          </Link>
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded border border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.04)] font-mono text-xs text-[#8B949E]">
          ⚖ <strong>NOTICE:</strong> IPDR tools are dedicated strictly for authorized investigation of lawfully obtained telecom records under Section 91 CrPC / Bharatiya Nagarik Suraksha Sanhita (BNSS).
        </div>
      </main>

      <Footer />
    </div>
  );
}
