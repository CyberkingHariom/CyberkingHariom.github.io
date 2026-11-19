'use client';

import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // DOSSIER 001 — FOUNDER & MISSION
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          ABOUT <span className="text-[#00F5FF]">THE CYBER INDIA</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          An independent sovereign cybersecurity initiative focused on open-source intelligence (OSINT), telecom forensics (CDR/IPDR), and technical investigation assistance for law enforcement.
        </p>

        {/* Founder Card */}
        <div className="hud rounded-2xl p-8 sm:p-10 bg-[#040812]/90 border border-[rgba(0,245,255,0.25)] mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex flex-col items-center">
            <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-[#00F5FF] shadow-[0_0_30px_rgba(0,245,255,0.3)] mb-4">
              <img
                src="/profile.jpg"
                alt="Hariom Singh"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/avatar.jpg';
                }}
              />
            </div>
            <h2 className="font-orbitron font-bold text-base text-white text-center">
              HARIOM SINGH
            </h2>
            <div className="font-mono text-xs text-[#FF9933] text-center mt-0.5">
              FOUNDER & LEAD INVESTIGATOR
            </div>
            <div className="font-mono text-[10px] text-[#8B949E] text-center mt-1">
              Gorakhpur, Uttar Pradesh, India 🇮🇳
            </div>
          </div>

          <div className="md:col-span-8 space-y-4 text-sm font-sans text-[#8B949E] leading-relaxed">
            <p>
              <strong className="text-white">Hariom Singh</strong> is a dedicated cybersecurity researcher and digital forensic specialist from Gorakhpur, Uttar Pradesh. Holding a Bachelor of Computer Applications (BCA), he has focused his work on solving real-world digital crime challenges faced by everyday citizens and investigating officers.
            </p>
            <p>
              Having gained valuable law enforcement investigation experience during casework with Defronix Cyber Security and state police cyber cells, he observed firsthand the systemic delays caused by proprietary telecom formatting and lack of accessible forensic parsing tools.
            </p>
            <p>
              In response, he founded <strong className="text-white">THE CYBER INDIA</strong> to create high-speed, privacy-first forensic tools like the CDR and IPDR Analyzers—enabling investigators to parse complex telecom dumps in minutes rather than weeks.
            </p>
          </div>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="hud rounded-xl p-6 bg-[#040912]/80 border border-[rgba(0,245,255,0.2)]">
            <div className="font-orbitron font-bold text-sm text-[#00F5FF] mb-2">
              01. LAWFUL RECON
            </div>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
              We operate strictly within the bounds of lawful public records, official authorizations, and evidence admissibility standards.
            </p>
          </div>

          <div className="hud rounded-xl p-6 bg-[#040912]/80 border border-[rgba(255,153,51,0.2)]">
            <div className="font-orbitron font-bold text-sm text-[#FF9933] mb-2">
              02. CLIENT-SIDE PRIVACY
            </div>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
              All analysis tools run 100% in your browser. Seized evidence and citizen data are never transmitted or stored on remote servers.
            </p>
          </div>

          <div className="hud rounded-xl p-6 bg-[#040912]/80 border border-[rgba(0,255,65,0.2)]">
            <div className="font-orbitron font-bold text-sm text-[#00FF41] mb-2">
              03. NATION FIRST
            </div>
            <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
              Committed to supporting India&apos;s cyber defense perimeter and protecting vulnerable victims against organized fraud syndicates.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
