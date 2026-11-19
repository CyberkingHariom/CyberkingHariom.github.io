'use client';

import Link from 'next/link';

export default function IpdrAnalyzerPage() {
  return (
    <div className="min-h-screen bg-[#020408] flex flex-col text-[#F0F6FC]">
      {/* Workbench Cyber Top Bar */}
      <header className="h-16 bg-[#040810] border-b border-[rgba(255,153,51,0.25)] px-4 sm:px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-mono text-xs text-[#8B949E] hover:text-[#FF9933] flex items-center gap-1.5 transition-colors"
          >
            <span>←</span>
            <span>BACK TO PLATFORM</span>
          </Link>
          <span className="text-[#8B949E]/40">|</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9933] animate-pulse" />
            <span className="font-orbitron font-bold text-sm tracking-wider text-white">
              IPDR ANALYSIS TOOL <span className="text-[#FF9933]">v5</span>
            </span>
            <span className="font-mono text-[9px] bg-[#FF9933]/10 text-[#FF9933] border border-[#FF9933]/30 px-2 py-0.5 rounded ml-2">
              NAT SESSION FORENSICS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/tools/ipdr-analyzer.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber-saffron py-2 px-4 text-[11px] rounded flex items-center gap-2"
          >
            <span>OPEN FULLSCREEN STANDALONE</span>
            <span className="text-xs">↗</span>
          </a>
        </div>
      </header>

      {/* Embedded Live Tool Frame */}
      <main className="flex-1 w-full relative">
        <iframe
          src="/tools/ipdr-analyzer.html"
          title="IPDR Analysis Tool v5"
          className="w-full h-full border-none absolute inset-0 bg-[#080c14]"
          allow="fullscreen; clipboard-read; clipboard-write"
        />
      </main>
    </div>
  );
}
