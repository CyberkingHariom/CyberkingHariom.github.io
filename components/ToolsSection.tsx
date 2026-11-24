'use client';

import Link from 'next/link';
import { useSiteConfig } from './siteConfig';
import {
  PhoneCall,
  Globe2,
  Search,
  Radio,
  Hash,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  '📊': PhoneCall,
  '🌐': Globe2,
  '🔍': Search,
  '📡': Radio,
  '#': Hash,
};

export default function ToolsSection() {
  const { config } = useSiteConfig();
  const tools = config.tools.filter((t) => t.enabled);

  const primaryTools = tools.filter((t) => t.isPrimary);
  const secondaryTools = tools.filter((t) => !t.isPrimary);

  return (
    <section id="tools" className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#07111F]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#FF9933] uppercase font-bold">
            // 03 — LAW ENFORCEMENT & INVESTIGATION ARSENAL
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            INTELLIGENCE & <span className="text-[#38BDF8]">FORENSIC TOOLS</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            Proprietary utilities engineered for law enforcement officers, cybercrime investigators, and security researchers. Designed for 100% client-side privacy, lawful analysis, and court admissibility.
          </p>
        </div>

        {/* ══════════ TOP ROW: TWO CRITICAL PRIMARY ENGINES (CDR & IPDR) ══════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {primaryTools.map((tool) => {
            const IconComp = ICON_MAP[tool.icon] || PhoneCall;
            const isCdr = tool.id === 'cdr-analyzer';

            return (
              <div
                key={tool.id}
                className={`card-cyber p-8 sm:p-10 flex flex-col justify-between ${
                  isCdr ? 'hover:border-[#FF9933]/60' : 'hover:border-[#138808]/60'
                }`}
              >
                <div className="space-y-6">
                  {/* Header Badge */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span
                      className={
                        isCdr
                          ? 'badge-pill-saffron font-bold text-[10px]'
                          : 'badge-pill-green font-bold text-[10px]'
                      }
                    >
                      {tool.badge}
                    </span>
                    <span className="font-mono text-[10px] text-[#8B9BB0] tracking-widest uppercase bg-[#0B1728] px-2.5 py-1 rounded-md border border-white/[0.06]">
                      AUTHORITY FORENSIC ENGINE
                    </span>
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-4 pt-1">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/[0.1] bg-[#0B1728]">
                      <IconComp
                        className={`w-7 h-7 ${isCdr ? 'text-[#FF9933]' : 'text-[#4ADE80]'}`}
                      />
                    </div>
                    <div>
                      <h3 className="font-orbitron font-black text-2xl text-white tracking-wide">
                        {tool.name}
                      </h3>
                      <div className="font-mono text-xs text-[#8B9BB0] tracking-wider mt-0.5">
                        STANDALONE CLIENT WORKBENCH
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                    {tool.desc}
                  </p>

                  {/* Features */}
                  <div className="space-y-2.5 pt-2">
                    {tool.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#F1F5F9] font-sans">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isCdr ? 'text-[#FF9933]' : 'text-[#4ADE80]'
                          }`}
                        />
                        <span className="leading-relaxed">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Privacy Specs */}
                  <div className="font-mono text-[10px] sm:text-[11px] tracking-wider text-[#B8C4D6] bg-[#07111F] p-3.5 rounded-xl border border-white/[0.08] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span>{tool.specs}</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-8">
                  <Link
                    href={tool.toolUrl}
                    className={
                      isCdr
                        ? 'btn-saffron w-full text-center py-3.5 text-xs font-bold'
                        : 'btn-green w-full text-center py-3.5 text-xs font-bold'
                    }
                  >
                    [ {tool.buttonText} → ]
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ══════════ SECONDARY TOOLS ROW (OSINT, IP INTEL, DIGITAL FORENSICS) ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {secondaryTools.map((tool) => {
            const IconComp = ICON_MAP[tool.icon] || Search;

            return (
              <div
                key={tool.id}
                className="card-cyber p-7 sm:p-8 flex flex-col justify-between hover:border-[#38BDF8]/60"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="badge-pill-neutral font-bold text-[10px]">
                      {tool.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#0B1728] border border-white/[0.08] flex items-center justify-center">
                      <IconComp className="w-5 h-5 text-[#38BDF8]" />
                    </div>
                  </div>

                  <h3 className="font-orbitron font-bold text-base text-white tracking-wide pt-1">
                    {tool.name}
                  </h3>

                  <p className="font-sans text-xs text-[#B8C4D6] leading-[1.8]">
                    {tool.desc}
                  </p>

                  <ul className="space-y-2 pt-2 text-xs font-mono text-[#F1F5F9]/80">
                    {tool.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#38BDF8]">›</span>
                        <span className="leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href={tool.toolUrl}
                    className="btn-outline w-full text-center py-3 text-xs tracking-wider font-bold hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 hover:text-white"
                  >
                    [ {tool.buttonText} → ]
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legal & Responsible Notice */}
        <div className="mt-14 p-5 rounded-2xl bg-[#0B1728] border border-[#38BDF8]/20 text-center font-mono text-xs text-[#8B9BB0] leading-relaxed max-w-4xl mx-auto flex items-center justify-center gap-2">
          <span>⚖</span>
          <span>
            <strong className="text-[#38BDF8]">RESPONSIBLE USE NOTICE:</strong> All analysis utilities operate strictly on lawfully obtained records and public data. Unauthorized access or interception is strictly prohibited under the Indian Information Technology Act, 2000.
          </span>
        </div>
      </div>
    </section>
  );
}
