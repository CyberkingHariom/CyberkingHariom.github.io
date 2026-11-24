'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSiteConfig } from './siteConfig';
import { Shield, Terminal, ArrowRight, UserCheck } from 'lucide-react';

export default function AboutSection() {
  const { config } = useSiteConfig();
  const founder = config.founder;

  const [visible, setVisible] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const terminalLines = founder.terminalLines && founder.terminalLines.length > 0
    ? founder.terminalLines
    : [
        { text: '> LOADING OPERATOR DOSSIER...', color: '#8B9BB0' },
        { text: '> NAME: HARIOM SINGH', color: '#F1F5F9' },
        { text: '> ROLE: LEAD CYBERCRIME INVESTIGATOR & FOUNDER', color: '#38BDF8' },
        { text: '> MISSION: SOVEREIGN CYBER DEFENSE & TELECOM FORENSICS', color: '#FF9933' },
        { text: '> LOCATION: GORAKHPUR, UTTAR PRADESH, INDIA 🇮🇳', color: '#F1F5F9' },
        { text: '> EDUCATION: BCA — COMPUTER APPLICATIONS', color: '#B8C4D6' },
        { text: '> LEA CASEWORK: DEFRONIX & POLICE CASE ASSISTANCE', color: '#FF9933' },
        { text: '> STATUS: 🟢 ACTIVE FOR LAWFUL DEFENSIVE COLLABORATION', color: '#138808' },
      ];

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    terminalLines.forEach((l, i) =>
      setTimeout(() => setVisible((v) => [...v, i]), i * 220)
    );
  }, [started, terminalLines]);

  return (
    <section id="about" ref={ref} className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#07111F]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
            // 05 — OPERATOR PROFILE & DOSSIER
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            FOUNDER <span className="text-[#38BDF8]">DOSSIER</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            An independent cyber intelligence and technology initiative focused on OSINT research, digital investigation, telecom analytics, cybersecurity education and development of privacy-conscious investigation utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Terminal View */}
          <div className="lg:col-span-7">
            <div className="card-cyber p-6 sm:p-8 font-mono text-xs bg-[#0B1728]/95 border-[#38BDF8]/20 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF003C]" />
                  <div className="w-3 h-3 rounded-full bg-[#FF9933]" />
                  <div className="w-3 h-3 rounded-full bg-[#138808]" />
                </div>
                <div className="flex items-center gap-2 text-[#8B9BB0] text-[10px] uppercase tracking-widest font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>TCI_TERMINAL v2.5 [SECURE_SHELL]</span>
                </div>
              </div>

              <div className="space-y-3 pt-1 leading-relaxed">
                {terminalLines.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      color: visible.includes(i) ? line.color : 'transparent',
                      transition: 'color 0.3s ease',
                    }}
                    className="font-mono text-xs sm:text-sm tracking-wide"
                  >
                    {line.text}
                  </div>
                ))}
                {visible.length >= terminalLines.length && (
                  <div className="text-[#38BDF8] pt-1">
                    {'> '}<span className="animate-pulse">█</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Founder Profile Card */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-5">
            <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-tr from-[#FF9933] via-white to-[#138808] shadow-[0_0_35px_rgba(56,189,248,0.25)]">
              <img
                src={founder.avatar || '/profile.jpg'}
                alt={founder.name || 'Hariom Singh'}
                className="w-full h-full rounded-full object-cover bg-[#07111F]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
                }}
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-orbitron font-bold text-2xl text-white tracking-wider">
                {founder.name || 'HARIOM SINGH'}
              </h3>
              <div className="font-mono text-xs text-[#38BDF8] tracking-widest font-semibold uppercase">
                {founder.role || 'LEAD CYBERCRIME INVESTIGATOR & FOUNDER'}
              </div>
              <div className="font-mono text-[11px] text-[#8B9BB0]">
                {founder.location || 'Gorakhpur, Uttar Pradesh, India 🇮🇳'}
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8] max-w-md">
              {founder.bio && founder.bio[0]
                ? founder.bio[0]
                : 'An independent cyber intelligence operator dedicated to protecting India through OSINT, digital investigation, and telecom analytics. Pioneer of the CDR and IPDR analysis engines.'}
            </p>

            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Link
                href="/about"
                className="btn-outline py-2.5 px-6 text-xs flex items-center gap-1.5"
              >
                <span>FULL BIOGRAPHY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="btn-electric py-2.5 px-6 text-xs"
              >
                CONNECT DIRECTLY
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
