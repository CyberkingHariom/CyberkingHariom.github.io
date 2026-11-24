'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Flag, ShieldCheck, Microscope, Zap, GraduationCap, Newspaper, Lock, ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    title: 'Indian Cybersecurity Awareness',
    icon: Flag,
    desc: 'Empowering Indian citizens, students, and businesses with practical cyber hygiene, awareness against social engineering, and password safety.',
  },
  {
    title: 'Cyber Fraud Prevention & Countermeasures',
    icon: ShieldCheck,
    desc: 'Analyzing emerging Indian cybercrime patterns: Part-Time Job scams, Digital Arrest extortion, APK-based Trojan malware, and fake trading apps.',
  },
  {
    title: 'Digital Investigation Research',
    icon: Microscope,
    desc: 'Publishing actionable investigative methodologies, telecom record decoding techniques, and open-source intelligence research tailored for Indian casework.',
  },
  {
    title: 'National Threat Intelligence',
    icon: Zap,
    desc: 'Continuous tracking of regional threat actor syndicates, suspicious financial domains targeting Indian banks, and fraudulent government portals.',
  },
  {
    title: 'Security Education & Community Training',
    icon: GraduationCap,
    desc: 'Developing educational materials, hands-on OSINT challenges, and digital forensics workshops to train the next generation of Indian cyber defenders.',
  },
  {
    title: 'Cybersecurity News & Incident Alerts',
    icon: Newspaper,
    desc: 'Curated telemetry, vulnerability advisories, and critical incident alerts affecting the Indian digital ecosystem.',
  },
  {
    title: 'Responsible Security Research',
    icon: Lock,
    desc: 'Strictly coordinated vulnerability disclosure and defensive research conducted in alignment with Indian regulatory frameworks.',
  },
];

export default function IndiaCyberIntelligencePage() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#38BDF8] transition-colors">SERVICES</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">INDIA CYBER INTELLIGENCE</span>
        </nav>

        {/* Tricolor Bar */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-1.5 w-16 rounded-full bg-[#FF9933] shadow-[0_0_12px_#FF9933]" />
          <div className="h-1.5 w-16 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]" />
          <div className="h-1.5 w-16 rounded-full bg-[#138808] shadow-[0_0_12px_#138808]" />
        </div>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#FF9933] tracking-widest uppercase font-bold">
            // SOVEREIGN DEFENSE DOCTRINE
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            INDIA CYBER <span className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] bg-clip-text text-transparent">INTELLIGENCE</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Inspired by the valor and vigilance of the Indian Armed Forces and State Police Cyber Units. Dedicated to defending India&apos;s digital perimeter through research, intelligence, and community vigilance.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {PILLARS.map((p) => {
            const IconComp = p.icon;
            return (
              <div
                key={p.title}
                className="card-cyber p-7 bg-[#0B1728]/95 border-white/[0.08] flex flex-col justify-between hover:border-[#38BDF8]/50 transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-white/[0.08] flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-orbitron font-bold text-base text-white group-hover:text-[#38BDF8] transition-colors">
                    {p.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Defense Creed Box */}
        <div className="card-cyber p-8 sm:p-12 text-center max-w-4xl mx-auto bg-[#101D30] border-[#38BDF8]/25 mb-12 shadow-2xl">
          <div className="text-4xl mb-3">🇮🇳</div>
          <blockquote className="font-raj font-bold text-xl sm:text-2xl text-white italic mb-3 leading-relaxed">
            &ldquo;Cyberspace is the fifth dimension of national defense. Every line of code, every decrypted artifact, and every de-anonymized criminal syndicate serves to safeguard the sovereign peace of our nation.&rdquo;
          </blockquote>
          <div className="font-mono text-xs text-[#FF9933] uppercase tracking-[0.25em] font-bold">
            — THE CYBER INDIA DEFENSE CREED
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link href="/contact" className="btn-electric py-3.5 px-8 text-xs font-bold">
            [ JOIN OR SUPPORT THE CYBER INDIA INITIATIVE ]
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
