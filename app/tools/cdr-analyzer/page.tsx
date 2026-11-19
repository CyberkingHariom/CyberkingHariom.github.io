'use client';

import Link from 'next/link';

export default function CdrAnalyzerPage() {
  return (
    <div className="min-h-screen bg-[#020408] flex flex-col text-[#F0F6FC]">
      {/* Workbench Cyber Top Bar */}
      <header className="h-16 bg-[#070B12] border-b border-[rgba(255,153,51,0.25)] px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-mono text-xs text-[#94A3B8] hover:text-[#FF9933] flex items-center gap-1.5 transition-colors font-semibold"
          >
            <span>←</span>
            <span>BACK TO PLATFORM</span>
          </Link>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FF41] animate-pulse" />
            <span className="font-orbitron font-bold text-sm tracking-wider text-white">
              CDR ANALYSIS TOOL <span className="text-[#FF9933]">v2</span>
            </span>
            <span className="badge-pill-green font-mono text-[9px] ml-2">
              ACTIVE ENCRYPTED RUNTIME
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/tools/cdr-analyzer.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tci-saffron py-2 px-5 text-[11px] rounded-xl flex items-center gap-2"
          >
            <span>OPEN FULLSCREEN STANDALONE</span>
            <span className="text-xs">↗</span>
          </a>
        </div>
      </header>

      {/* Embedded Live Tool Frame */}
      <main className="flex-1 w-full relative">
        <iframe
          src="/tools/cdr-analyzer.html"
          title="CDR Analysis Tool v2"
          className="w-full h-full border-none absolute inset-0 bg-[#070a0f]"
          allow="fullscreen; clipboard-read; clipboard-write"
        />
      </main>
    </div>
  );
}
