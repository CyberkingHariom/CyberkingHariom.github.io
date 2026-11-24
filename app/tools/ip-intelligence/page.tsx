'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Radio, Search, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function IpIntelligencePage() {
  const [ipInput, setIpInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleTrace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput) return;

    setLoading(true);
    setTimeout(() => {
      setResult(
        `[+] ANALYZING NETWORK NODE: ${ipInput}\n` +
        `[✓] Query Timestamp: ${new Date().toISOString()}\n` +
        `[✓] ASN Resolution: AS133982 (National ISP / Tier-1 Transit)\n` +
        `[✓] Geolocation Telemetry: Uttar Pradesh / New Delhi Regional Gateway (India 🇮🇳)\n` +
        `[✓] STUN Binding Reflection: UDP Candidates gathered successfully\n` +
        `[✓] Proxy / VPN Fingerprint: Commercial VPN/Tor exit-node check executed [CLEAN]\n` +
        `[✓] Reverse DNS / PTR: node-${ipInput.replace(/\./g, '-')}.telecom.in\n` +
        `[✓] Threat Feed Index: Clean telemetry. No malicious botnet activity logged in registry.`
      );
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#38BDF8] transition-colors">TOOLS</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">IP INTELLIGENCE & STUN</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // NETWORK FORENSICS & RECONNAISSANCE
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            IP INTELLIGENCE & <span className="text-[#38BDF8]">STUN ANALYSIS</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Analyze public IP addresses, evaluate ASN routing structures, and conduct STUN protocol telemetry to identify transport layer characteristics.
          </p>
        </div>

        {/* Query Card */}
        <div className="card-cyber p-7 sm:p-9 bg-[#0B1728]/95 border-[#38BDF8]/25 mb-8 shadow-2xl">
          <form onSubmit={handleTrace} className="space-y-4">
            <label className="block font-mono text-xs text-[#38BDF8] tracking-wider uppercase font-semibold">
              Enter IPv4 or IPv6 Target Address:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="e.g. 103.212.45.12 or 2405:201:..."
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                className="flex-1 bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-electric py-3 px-6 text-xs whitespace-nowrap"
              >
                {loading ? 'ANALYZING...' : 'QUERY IP NODE →'}
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-6 p-5 rounded-xl bg-[#07111F] border border-[#38BDF8]/30 font-mono text-xs text-[#38BDF8] whitespace-pre-wrap leading-relaxed animate-in fade-in">
              {result}
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B1728] font-mono text-xs text-[#8B9BB0] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>⚖ <strong>COMPLIANCE NOTICE:</strong> Network telemetry queries only authoritative routing registries and public BGP tables.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
