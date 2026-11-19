'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

const CAPABILITIES = [
  {
    title: 'Custom Android App Development',
    icon: '⚙️',
    desc: 'High-performance native Android applications built with Kotlin, modern architecture components, and resilient background synchronization.',
  },
  {
    title: 'Android UI/UX Design & Architecture',
    icon: '🎨',
    desc: 'Intuitive, accessible, and cinematic user interfaces designed with Material 3, dynamic theming, and low-latency interaction models.',
  },
  {
    title: 'Application Security Testing (AST)',
    icon: '🛡️',
    desc: 'Static and dynamic analysis (SAST/DAST), decompilation resistance verification, cryptographic key storage validation, and vulnerability remediation.',
  },
  {
    title: 'Secure App Development',
    icon: '🔒',
    desc: 'Strict adherence to OWASP Mobile Top 10 standards, certificate pinning, secure storage (Android Keystore / EncryptedSharedPreferences), and memory protection.',
  },
  {
    title: 'Authorized Device Management (MDM)',
    icon: '📱',
    desc: 'Consent-based enterprise device administration with persistent visible status indicators, explicit user authorization, and zero stealth operations.',
  },
  {
    title: 'Maintenance, Audits & Support',
    icon: '🔄',
    desc: 'Long-term security patch monitoring, OS API level upgrades, runtime crash diagnostics, and Section 65B security posture compliance.',
  },
];

export default function AndroidAppDevPage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // SERVICE MODULE 01
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          ANDROID APP <span className="text-[#00F5FF]">DEVELOPMENT</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          Engineering secure, resilient, and high-performance Android solutions. From custom enterprise utilities and security-hardened client applications to consent-based remote device administration systems.
        </p>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(0,245,255,0.2)] flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl mb-4 block">{cap.icon}</span>
                <h3 className="font-orbitron font-bold text-base text-white mb-2.5">
                  {cap.title}
                </h3>
                <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Strict Ethical & Legal Compliance Box */}
        <div className="p-6 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.25)] mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xl">⚖️</span>
            <h4 className="font-orbitron font-bold text-sm text-white">
              ETHICAL ARCHITECTURE & TRANSPARENCY MANDATE
            </h4>
          </div>
          <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
            THE CYBER INDIA develops exclusively transparent, lawful software. We strictly prohibit and refuse development of covert spyware, hidden Remote Access Trojans (RATs), stealth background installations, or antivirus evasion routines. All remote administration solutions utilize explicit user consent, visible foreground status notifications, and user-controlled permission models.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/contact" className="btn-cyber-primary py-3.5 px-8 text-xs font-bold">
            [ INITIATE DEVELOPMENT INQUIRY ]
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
