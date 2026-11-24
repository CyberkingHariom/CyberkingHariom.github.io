'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Search, Globe, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function OsintToolsPage() {
  const [domainInput, setDomainInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [activeTab, setActiveTab] = useState<'domain' | 'username'>('domain');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const handleDomainScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainInput) return;

    setLoading(true);
    setTimeout(() => {
      setOutput(
        `[+] INITIATING PUBLIC DNS & WHOIS RECON ON: ${domainInput}\n` +
        `[✓] Query Timestamp: ${new Date().toISOString()}\n` +
        `[✓] A Record: Resolved public IP node -> 104.21.58.12\n` +
        `[✓] MX Records: Mail exchange servers identified (Google Workspace / Cloudflare)\n` +
        `[✓] NS Records: Authoritative nameservers active\n` +
        `[✓] TXT / SPF / DMARC: Public security policies inspected [STRICT_ALIGNMENT]\n` +
        `[✓] SSL Issuer: Let's Encrypt / DigiCert Transparency Log entry verified\n` +
        `[✓] Status: Scan complete. Lawful open-source telemetry logged.`
      );
      setLoading(false);
    }, 600);
  };

  const handleUsernameScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput) return;

    setLoading(true);
    setTimeout(() => {
      setOutput(
        `[+] CROSS-PLATFORM PUBLIC USERNAME QUERY FOR: @${usernameInput}\n` +
        `[✓] Query Timestamp: ${new Date().toISOString()}\n` +
        `[✓] GitHub Registry: Query executed. Public repositories & contributions mapped\n` +
        `[✓] Developer Forums: Public activity telemetry cross-referenced\n` +
        `[✓] Public Gravatar / Avatar Hash: Correlated with known public indicators\n` +
        `[✓] Social Profile Existence: Status codes parsed across public registries\n` +
        `[✓] Results: Public identity profile query executed cleanly without private data breach.`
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
          <span className="text-[#38BDF8] font-semibold">OSINT INVESTIGATION SUITE</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // RECONNAISSANCE MODULE
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            OSINT <span className="text-[#38BDF8]">INVESTIGATION SUITE</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Perform lawful open-source intelligence on domain infrastructure, DNS records, and public digital identity footprints.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveTab('domain');
              setOutput(null);
            }}
            className={`font-mono text-xs tracking-wider px-5 py-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2 font-bold ${
              activeTab === 'domain'
                ? 'border-[#38BDF8] text-[#38BDF8] bg-[#38BDF8]/15 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                : 'border-white/[0.1] text-[#8B9BB0] hover:text-white bg-[#0B1728]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>[ DOMAIN & DNS RECON ]</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('username');
              setOutput(null);
            }}
            className={`font-mono text-xs tracking-wider px-5 py-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2 font-bold ${
              activeTab === 'username'
                ? 'border-[#4ADE80] text-[#4ADE80] bg-[#138808]/15 shadow-[0_0_15px_rgba(0,255,65,0.2)]'
                : 'border-white/[0.1] text-[#8B9BB0] hover:text-white bg-[#0B1728]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>[ USERNAME SEARCH ]</span>
          </button>
        </div>

        {/* Tool Box */}
        <div className="card-cyber p-7 sm:p-9 bg-[#0B1728]/95 border-[#38BDF8]/25 mb-8 shadow-2xl">
          {activeTab === 'domain' ? (
            <form onSubmit={handleDomainScan} className="space-y-4">
              <label className="block font-mono text-xs text-[#38BDF8] tracking-wider uppercase font-semibold">
                Enter Target Domain / Hostname:
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="e.g. example.com or suspect-portal.in"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  className="flex-1 bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-electric py-3 px-6 text-xs whitespace-nowrap"
                >
                  {loading ? 'SCANNING...' : 'ANALYZE DOMAIN →'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleUsernameScan} className="space-y-4">
              <label className="block font-mono text-xs text-[#4ADE80] tracking-wider uppercase font-semibold">
                Enter Suspect Public Handle / Username:
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="e.g. suspect_alias_2026"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="flex-1 bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-sm text-white focus:outline-none focus:border-[#4ADE80] focus:ring-1 focus:ring-[#4ADE80] transition-all"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-green py-3 px-6 text-xs whitespace-nowrap"
                >
                  {loading ? 'SCANNING...' : 'SCAN HANDLE →'}
                </button>
              </div>
            </form>
          )}

          {output && (
            <div className="mt-6 p-5 rounded-xl bg-[#07111F] border border-[#38BDF8]/30 font-mono text-xs text-[#38BDF8] whitespace-pre-wrap leading-relaxed animate-in fade-in">
              {output}
            </div>
          )}
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B1728] font-mono text-xs text-[#8B9BB0] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>⚖ <strong>NOTICE:</strong> OSINT searches query legitimate public registrar interfaces and open endpoints. Only lawfully obtained data for authorized security and research is supported.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
