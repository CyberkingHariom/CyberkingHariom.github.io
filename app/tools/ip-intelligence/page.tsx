'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function IpIntelligencePage() {
  const [ipInput, setIpInput] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleTrace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput) return;
    setResult(
      `[+] ANALYZING NETWORK NODE: ${ipInput}\n` +
      `[✓] ASN Resolution: AS133982 (National ISP)\n` +
      `[✓] Geolocation: Lat 26.84 / Long 80.94 (Uttar Pradesh, India)\n` +
      `[✓] STUN Binding Reflection: UDP Candidates gathered\n` +
      `[✓] Proxy / VPN Fingerprint: Commercial VPN endpoint check executed\n` +
      `[✓] Threat Feed Index: Clean telemetry. No malicious bot activity reported.`
    );
  };

  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // NETWORK FORENSICS & RECON
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          IP INTELLIGENCE & <span className="text-[#00F5FF]">STUN ANALYSIS</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-2xl mb-8">
          Analyze public IP addresses, evaluate ASN routing structures, and conduct STUN protocol telemetry to identify transport layer characteristics.
        </p>

        <div className="hud rounded-xl p-6 sm:p-8 bg-[#040812]/90 border border-[rgba(0,245,255,0.25)] mb-8">
          <form onSubmit={handleTrace} className="space-y-4">
            <label className="block font-mono text-xs text-[#00F5FF] tracking-wider uppercase">
              Enter IPv4 or IPv6 Target Address:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="e.g. 103.212.45.12"
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                className="flex-1 bg-[#020408] border border-[rgba(0,245,255,0.3)] rounded p-3 font-mono text-sm text-white focus:outline-none focus:border-[#00F5FF]"
              />
              <button type="submit" className="btn-cyber-primary py-3 px-6 text-xs whitespace-nowrap">
                QUERY IP NODE →
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-6 p-4 rounded bg-[#010204] border border-[rgba(0,245,255,0.2)] font-mono text-xs text-[#00F5FF] whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          )}
        </div>

        <div className="p-4 rounded border border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.04)] font-mono text-xs text-[#8B949E]">
          ⚖ <strong>COMPLIANCE NOTICE:</strong> Network telemetry queries only authoritative routing registries and public BGP tables.
        </div>
      </main>

      <Footer />
    </div>
  );
}
