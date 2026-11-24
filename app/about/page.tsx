'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { useSiteConfig } from '@/components/siteConfig';
import { Shield, Award, Landmark, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const { config } = useSiteConfig();
  const founder = config.founder;

  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">ABOUT THE FOUNDER & PLATFORM</span>
        </nav>

        {/* Header */}
        <div className="space-y-3 mb-12">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // DOSSIER 001 — FOUNDER & MISSION
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            ABOUT <span className="text-[#38BDF8]">THE CYBER INDIA</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed max-w-3xl">
            An independent sovereign cybersecurity initiative focused on open-source intelligence (OSINT), telecom forensics (CDR/IPDR), and technical investigation assistance for law enforcement.
          </p>
        </div>

        {/* Founder Card */}
        <div className="card-cyber p-8 sm:p-12 mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#0B1728]/95 border-[#38BDF8]/25 shadow-2xl">
          <div className="md:col-span-5 flex flex-col items-center text-center space-y-4">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#FF9933] via-white to-[#138808] shadow-[0_0_35px_rgba(56,189,248,0.3)]">
              <img
                src={founder.avatar || '/profile.jpg'}
                alt={founder.name || 'Hariom Singh'}
                className="w-full h-full object-cover rounded-full bg-[#07111F]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
                }}
              />
            </div>
            <div>
              <h2 className="font-orbitron font-black text-xl sm:text-2xl text-white">
                {founder.name || 'HARIOM SINGH'}
              </h2>
              <div className="font-mono text-xs text-[#38BDF8] mt-1 font-semibold uppercase">
                {founder.role || 'LEAD CYBERCRIME INVESTIGATOR & FOUNDER'}
              </div>
              <div className="font-mono text-xs text-[#8B9BB0] mt-1 flex items-center justify-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF9933]" />
                <span>{founder.location || 'Gorakhpur, Uttar Pradesh, India 🇮🇳'}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4 text-xs sm:text-sm font-sans text-[#B8C4D6] leading-[1.8]">
            <p>
              <strong className="text-white font-semibold">Hariom Singh</strong> is a dedicated cybersecurity researcher, telecom forensic specialist, and digital investigator from Gorakhpur, Uttar Pradesh. Holding a Bachelor of Computer Applications (BCA), he has dedicated his work to addressing real-world cybercrime challenges faced by citizens and investigating officers.
            </p>
            <p>
              Having gained valuable investigation casework experience with Defronix Cyber Security and state police cyber cells, he observed firsthand the systemic delays caused by proprietary telecom formatting and the lack of accessible forensic parsing tools.
            </p>
            <p>
              In response, he founded <strong className="text-white font-semibold">THE CYBER INDIA</strong> to create high-speed, privacy-first forensic engines like the CDR and IPDR Analyzers—enabling investigators to parse complex telecom dumps in minutes rather than weeks.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-electric py-2.5 px-6 text-xs"
              >
                [ CONNECT WITH HARIOM ]
              </Link>
              <Link
                href="/#tools"
                className="btn-outline py-2.5 px-6 text-xs"
              >
                [ EXPLORE TOOL ARSENAL ]
              </Link>
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="card-cyber p-6 sm:p-7 hover:border-[#38BDF8]/50">
            <div className="font-orbitron font-bold text-sm text-[#38BDF8] mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>01. LAWFUL RECON</span>
            </div>
            <p className="font-sans text-xs text-[#B8C4D6] leading-relaxed">
              We operate strictly within the bounds of lawful public records, official authorizations, and evidence admissibility standards.
            </p>
          </div>

          <div className="card-cyber p-6 sm:p-7 hover:border-[#FF9933]/50">
            <div className="font-orbitron font-bold text-sm text-[#FF9933] mb-2 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>02. CLIENT-SIDE PRIVACY</span>
            </div>
            <p className="font-sans text-xs text-[#B8C4D6] leading-relaxed">
              All analysis tools run 100% in your browser. Seized evidence and citizen data are never transmitted or stored on remote servers.
            </p>
          </div>

          <div className="card-cyber p-6 sm:p-7 hover:border-[#138808]/50">
            <div className="font-orbitron font-bold text-sm text-[#4ADE80] mb-2 flex items-center gap-2">
              <Landmark className="w-4 h-4" />
              <span>03. NATION FIRST</span>
            </div>
            <p className="font-sans text-xs text-[#B8C4D6] leading-relaxed">
              Committed to supporting India&apos;s cyber defense perimeter and protecting vulnerable victims against organized fraud syndicates.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
