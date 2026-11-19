'use client';

import { useEffect, useRef, useState } from 'react';

const TERMINAL_LINES = [
  { text: '> LOADING OPERATOR DOSSIER...', color: '#94A3B8', delay: 0 },
  { text: '> NAME: HARIOM SINGH', color: '#FFFFFF', delay: 300 },
  { text: '> ROLE: CYBERCRIME INVESTIGATOR & OSINT SPECIALIST', color: '#00FF41', delay: 600 },
  { text: '> CLEARANCE: ALPHA — INVESTIGATION RESEARCH LEAD', color: '#FF9933', delay: 900 },
  { text: '> LOCATION: GORAKHPUR, UTTAR PRADESH, INDIA 🇮🇳', color: '#FFFFFF', delay: 1200 },
  { text: '> EDUCATION: BCA — COMPUTER APPLICATIONS', color: '#94A3B8', delay: 1500 },
  { text: '> LEA CASEWORK: DEFRONIX & POLICE CASE ASSISTANCE', color: '#FF9933', delay: 1800 },
  { text: '> STATUS: 🟢 ACTIVE FOR LAWFUL DEFENSIVE COLLABORATION', color: '#00FF41', delay: 2100 },
];

export default function AboutSection() {
  const [visible, setVisible] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) setStarted(true);
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    TERMINAL_LINES.forEach((l, i) => setTimeout(() => setVisible((v) => [...v, i]), l.delay));
  }, [started]);

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 sm:px-8 lg:px-12 z-10 bg-[#03060B]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="font-mono text-xs tracking-[0.3em] text-[#FF9933] uppercase font-bold">
            // 04 — OPERATOR PROFILE & DOSSIER
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            FOUNDER <span className="text-[#FF9933]">DOSSIER</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed pt-2">
            The background, investigative casework experience, and sovereign defense mission of Hariom Singh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Terminal View with Generous Spacing */}
          <div className="lg:col-span-7">
            <div className="glass-card-luxury p-8 sm:p-10 font-mono text-xs bg-[#070B12]/95 border border-[rgba(255,255,255,0.12)] space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.08)]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF003C]" />
                  <div className="w-3 h-3 rounded-full bg-[#FF9933]" />
                  <div className="w-3 h-3 rounded-full bg-[#00FF41]" />
                </div>
                <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">
                  TCI_TERMINAL v2.4.1 [ENCRYPTED]
                </span>
              </div>

              <div className="space-y-3.5 pt-2 leading-relaxed">
                {TERMINAL_LINES.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      color: visible.includes(i) ? line.color : 'transparent',
                      transition: 'color 0.4s ease',
                    }}
                    className="font-mono text-xs tracking-wide"
                  >
                    {line.text}
                  </div>
                ))}
                {visible.length >= TERMINAL_LINES.length && (
                  <div className="text-[#00FF41] pt-2">
                    {'> '}<span className="animate-pulse">█</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-6">
            <div className="relative w-48 h-48 rounded-full p-1 bg-gradient-to-tr from-[#FF9933] via-white to-[#00FF41] shadow-[0_0_35px_rgba(255,153,51,0.25)]">
              <img
                src="/profile.jpg"
                alt="Hariom Singh"
                className="w-full h-full rounded-full object-cover bg-[#070B12]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/avatar.jpg';
                }}
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-orbitron font-bold text-2xl text-white tracking-wider">
                HARIOM SINGH
              </h3>
              <div className="font-mono text-xs text-[#FF9933] tracking-widest font-semibold">
                LEAD CYBERCRIME INVESTIGATOR & FOUNDER
              </div>
            </div>

            <p className="font-sans text-sm text-[#94A3B8] leading-[1.8] max-w-md">
              An independent cyber intelligence operator dedicated to protecting India through OSINT, digital investigation, and telecom forensics. Pioneer of the CDR/IPDR analysis tools.
            </p>

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[rgba(0,255,65,0.3)] bg-[rgba(0,255,65,0.06)] font-mono text-xs text-[#00FF41] font-semibold">
              🇮🇳 JAI HIND — SOVEREIGN CYBER DEFENSE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
