'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function OsintToolsPage() {
  const [domainInput, setDomainInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [activeTab, setActiveTab] = useState<'domain' | 'username'>('domain');
  const [mockOutput, setMockOutput] = useState<string | null>(null);

  const handleDomainScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainInput) return;
    setMockOutput(
      `[+] INITIATING PUBLIC DNS & WHOIS RECON ON: ${domainInput}\n` +
      `[✓] A Record: Resolved public IP\n` +
      `[✓] MX Records: Mail exchange servers identified\n` +
      `[✓] NS Records: Nameservers verified\n` +
      `[✓] TXT / SPF / DMARC: Public security policies inspected\n` +
      `[✓] Status: Scan complete. Lawful open-source telemetry logged.`
    );
  };

  const handleUsernameScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput) return;
    setMockOutput(
      `[+] INITIATING CROSS-PLATFORM PUBLIC USERNAME QUERY FOR: @${usernameInput}\n` +
      `[✓] GitHub API: Querying public user registry...\n` +
      `[✓] Social Profile Existence: Checking status codes...\n` +
      `[✓] Public Gravatar / Avatar Hash: Correlating...\n` +
      `[✓] Results: Public identity profile query executed.`
    );
  };

  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // RECONNAISSANCE MODULE
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          OSINT <span className="text-[#00F5FF]">INVESTIGATION SUITE</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-2xl mb-8">
          Perform lawful open-source intelligence on domain infrastructure, DNS records, and public digital identity footprints.
        </p>

        {/* Tab Selector */}
        <div className="flex gap-3 mb-8">
          <button
            type="button"
            onClick={() => { setActiveTab('domain'); setMockOutput(null); }}
            className={`font-mono text-xs tracking-wider px-5 py-2.5 rounded border transition-all ${
              activeTab === 'domain'
                ? 'border-[#00F5FF] text-[#00F5FF] bg-[#00F5FF]/10'
                : 'border-[rgba(0,245,255,0.2)] text-[#8B949E] hover:text-white'
            }`}
          >
            [ DOMAIN & DNS RECON ]
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('username'); setMockOutput(null); }}
            className={`font-mono text-xs tracking-wider px-5 py-2.5 rounded border transition-all ${
              activeTab === 'username'
                ? 'border-[#00FF41] text-[#00FF41] bg-[#00FF41]/10'
                : 'border-[rgba(0,245,255,0.2)] text-[#8B949E] hover:text-white'
            }`}
          >
            [ USERNAME SEARCH ]
          </button>
        </div>

        {/* Tool Box */}
        <div className="hud rounded-xl p-6 sm:p-8 bg-[#040812]/90 border border-[rgba(0,245,255,0.25)] mb-8">
          {activeTab === 'domain' ? (
            <form onSubmit={handleDomainScan} className="space-y-4">
              <label className="block font-mono text-xs text-[#00F5FF] tracking-wider uppercase">
                Enter Target Domain / Hostname:
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="e.g. example.com or suspect-portal.in"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  className="flex-1 bg-[#020408] border border-[rgba(0,245,255,0.3)] rounded p-3 font-mono text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                />
                <button type="submit" className="btn-cyber-primary py-3 px-6 text-xs whitespace-nowrap">
                  ANALYZE DOMAIN →
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleUsernameScan} className="space-y-4">
              <label className="block font-mono text-xs text-[#00FF41] tracking-wider uppercase">
                Enter Suspect Public Handle / Username:
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="e.g. suspect_alias_2026"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="flex-1 bg-[#020408] border border-[rgba(0,255,65,0.3)] rounded p-3 font-mono text-sm text-white focus:outline-none focus:border-[#00FF41]"
                />
                <button type="submit" className="btn-cyber-green py-3 px-6 text-xs whitespace-nowrap">
                  SCAN HANDLE →
                </button>
              </div>
            </form>
          )}

          {mockOutput && (
            <div className="mt-6 p-4 rounded bg-[#010204] border border-[rgba(0,245,255,0.2)] font-mono text-xs text-[#00F5FF] whitespace-pre-wrap leading-relaxed">
              {mockOutput}
            </div>
          )}
        </div>

        {/* Responsible Notice */}
        <div className="p-4 rounded border border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.04)] font-mono text-xs text-[#8B949E]">
          ⚖ <strong>NOTICE:</strong> OSINT searches query legitimate public registrar interfaces and open endpoints. Only lawfully obtained data for authorized security and research is supported.
        </div>
      </main>

      <Footer />
    </div>
  );
}
