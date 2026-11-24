'use client';

import Link from 'next/link';
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CdrAnalyzerPage() {
  return (
    <div className="min-h-screen bg-[#07111F] flex flex-col text-[#F1F5F9]">
      {/* Workbench Cyber Top Bar */}
      <header className="h-16 bg-[#0B1728] border-b border-[#38BDF8]/25 px-4 sm:px-6 flex items-center justify-between z-20 shadow-md">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="font-mono text-xs text-[#B8C4D6] hover:text-[#38BDF8] flex items-center gap-1.5 transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">BACK TO PLATFORM</span>
            <span className="sm:hidden">BACK</span>
          </Link>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#138808] animate-pulse" />
            <span className="font-orbitron font-bold text-xs sm:text-sm tracking-wider text-white">
              CDR ANALYSIS ENGINE <span className="text-[#FF9933]">v2</span>
            </span>
            <span className="badge-pill-green font-mono text-[9px] hidden md:inline-flex">
              CLIENT RUNTIME ACTIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/tools/cdr-analyzer.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-electric py-1.5 px-4 text-[11px] rounded-xl flex items-center gap-1.5"
          >
            <span>STANDALONE FULLSCREEN</span>
            <ExternalLink className="w-3 h-3" />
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
