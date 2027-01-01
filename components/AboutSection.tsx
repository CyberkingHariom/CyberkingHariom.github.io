'use client';

import Link from 'next/link';
import { Shield, Terminal, ArrowRight } from 'lucide-react';

// 2027-01-01 preview: same section position/id as before, personal portfolio
// details (photo, location, education, dossier terminal) removed at Hariom's request.
export default function AboutSection() {
  const lines = [
    { text: '> THE CYBER INDIA', color: '#EDF6FA' },
    { text: '> FOCUS: OSINT • CYBERCRIME INVESTIGATION • AWARENESS', color: '#00D4FF' },
    { text: '> WORK: PUBLIC-SOURCE RESEARCH & EDUCATION', color: '#FFB020' },
    { text: '> STATUS: ACTIVE', color: '#2EE66B' },
  ];
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#04070A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#00D4FF] uppercase font-bold">
            // 05 — ABOUT
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            ABOUT <span className="text-[#00D4FF]">THE CYBER INDIA</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#C3D3DC] leading-relaxed pt-1">
            An independent cyber intelligence and technology initiative focused on OSINT research,
            digital investigation, telecom analytics, cybersecurity education and
            privacy-conscious investigation utilities.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="card-cyber p-6 sm:p-8 font-mono text-xs bg-[#0A1118]/95 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-[#8FA6B5] text-[10px] uppercase tracking-widest font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>THE CYBER INDIA</span>
                </div>
                <Shield className="w-4 h-4 text-[#00D4FF]" />
              </div>
              <div className="space-y-3 pt-1 leading-relaxed">
                {lines.map((line, i) => (
                  <div key={i} style={{ color: line.color }} className="font-mono text-xs sm:text-sm tracking-wide break-words">
                    {line.text}
                  </div>
                ))}
                <div className="text-[#00D4FF] pt-1">{'> '}<span className="animate-pulse">█</span></div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-5">
            <p className="font-sans text-sm text-[#C3D3DC] leading-[1.8] max-w-md">
              Public-source research, lawful investigation support and cyber awareness —
              explained in simple language for everyone.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Link href="/contact" className="btn-electric py-2.5 px-6 text-xs flex items-center gap-1.5">
                <span>CONTACT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
