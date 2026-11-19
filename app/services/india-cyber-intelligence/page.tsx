'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

const PILLARS = [
  {
    title: 'Indian Cybersecurity Awareness',
    icon: '🇮🇳',
    desc: 'Empowering Indian citizens, students, and businesses with practical cyber hygiene, awareness against social engineering, and password safety.',
  },
  {
    title: 'Cyber Fraud Prevention & Countermeasures',
    icon: '🛡️',
    desc: 'Analyzing emerging Indian cybercrime patterns: Part-Time Job scams, Digital Arrest extortion, APK-based Trojan malware, and fake trading apps.',
  },
  {
    title: 'Digital Investigation Research',
    icon: '🔬',
    desc: 'Publishing actionable investigative methodologies, telecom record decoding techniques, and open-source intelligence research tailored for Indian casework.',
  },
  {
    title: 'National Threat Intelligence',
    icon: '⚡',
    desc: 'Continuous tracking of regional threat actor syndicates, suspicious financial domains targeting Indian banks, and fraudulent government portals.',
  },
  {
    title: 'Security Education & Community Training',
    icon: '🎓',
    desc: 'Developing educational materials, hands-on OSINT challenges, and digital forensics workshops to train the next generation of Indian cyber defenders.',
  },
  {
    title: 'Cybersecurity News & Incident Alerts',
    icon: '📰',
    desc: 'Curated telemetry, vulnerability advisories, and critical incident alerts affecting the Indian digital ecosystem.',
  },
  {
    title: 'Responsible Security Research',
    icon: '🔒',
    desc: 'Strictly coordinated vulnerability disclosure and defensive research conducted in alignment with Indian regulatory frameworks.',
  },
];

export default function IndiaCyberIntelligencePage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        {/* Tricolor Military Header Bar */}
        <div className="flex items-center gap-1.5 mb-6">
          <div className="h-1.5 w-16 rounded bg-[#FF9933] shadow-[0_0_12px_#FF9933]" />
          <div className="h-1.5 w-16 rounded bg-[#FFFFFF] shadow-[0_0_12px_#FFFFFF]" />
          <div className="h-1.5 w-16 rounded bg-[#00FF41] shadow-[0_0_12px_#00FF41]" />
        </div>

        <div className="font-mono text-xs text-[#FF9933] tracking-widest mb-2 uppercase">
          // SOVEREIGN DEFENSE DOCTRINE
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          INDIA CYBER <span className="bg-gradient-to-r from-[#FF9933] via-white to-[#00FF41] bg-clip-text text-transparent">INTELLIGENCE</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          Inspired by the valor and vigilance of the Indian Armed Forces and State Police Cyber Units. Dedicated to defending India's digital perimeter through research, intelligence, and community vigilance.
        </p>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(255,153,51,0.25)] flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl mb-3 block">{p.icon}</span>
                <h3 className="font-orbitron font-bold text-base text-white mb-2">
                  {p.title}
                </h3>
                <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Defense Creed Box */}
        <div className="hud rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto bg-[#040810] border border-[rgba(0,255,65,0.3)] mb-12">
          <div className="text-4xl mb-4">🇮🇳</div>
          <blockquote className="font-rajdhani font-bold text-xl sm:text-2xl text-white italic mb-4 leading-relaxed">
            &ldquo;Cyberspace is the fifth dimension of national defense. Every line of code, every decrypted artifact, and every de-anonymized criminal syndicate serves to safeguard the sovereign peace of our nation.&rdquo;
          </blockquote>
          <div className="font-mono text-xs text-[#FF9933] uppercase tracking-widest">
            — THE CYBER INDIA DEFENSE CREED
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link href="/contact" className="btn-cyber-primary py-3.5 px-8 text-xs font-bold">
            [ JOIN OR SUPPORT THE CYBER INDIA INITIATIVE ]
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
