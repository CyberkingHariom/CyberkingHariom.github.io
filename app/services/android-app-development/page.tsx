'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import {
  Smartphone,
  ShieldCheck,
  Palette,
  Lock,
  Building2,
  Wrench,
  CheckCircle2,
  Cpu,
  ArrowRight,
  ShieldAlert,
  Terminal,
  Layers,
} from 'lucide-react';

const SERVICE_MODULES = [
  {
    num: '01',
    title: 'CUSTOM ANDROID DEVELOPMENT',
    desc: 'Custom Android applications designed around specific business, enterprise and operational requirements.',
    icon: Smartphone,
    color: '#38BDF8',
    highlights: [
      'Modern native Kotlin & Jetpack Compose architecture',
      'Offline-first synchronization & Room database caching',
      'Coroutines & Flow asynchronous high-throughput processing',
      'Tailored business & operational workflow logic',
    ],
  },
  {
    num: '02',
    title: 'SECURE APPLICATION ARCHITECTURE',
    desc: 'Modern application architecture, secure storage, authentication and secure API integration.',
    icon: Lock,
    color: '#FF9933',
    highlights: [
      'Hardware-backed Android Keystore cryptographic keys',
      'EncryptedSharedPreferences & SQLCipher local storage',
      'TLS 1.3 certificate pinning & strict Network Security Config',
      'Biometric authentication & JWT secure session life-cycle',
    ],
  },
  {
    num: '03',
    title: 'UI/UX & INTERFACE DESIGN',
    desc: 'Professional mobile interfaces with modern design, smooth interactions and responsive experiences.',
    icon: Palette,
    color: '#38BDF8',
    highlights: [
      'Cinematic dark-mode interfaces & Material 3 theming',
      'Low-latency touch interactions & micro-animations',
      'Adaptive layouts optimized for phones, tablets & foldables',
      'WCAG AA accessible contrast & readable typography',
    ],
  },
  {
    num: '04',
    title: 'MOBILE SECURITY TESTING',
    desc: 'Authorized security testing, secure coding reviews and OWASP Mobile security practices.',
    icon: ShieldCheck,
    color: '#138808',
    highlights: [
      'OWASP Mobile Application Security Verification (MASVS)',
      'Static & dynamic binary analysis (SAST & DAST)',
      'Root & emulator detection, anti-tamper & integrity checks',
      'Decompilation resistance & ProGuard/R8 obfuscation',
    ],
  },
  {
    num: '05',
    title: 'ENTERPRISE MOBILE SOLUTIONS',
    desc: 'Enterprise applications, consent-based device management and deployment workflows.',
    icon: Building2,
    color: '#38BDF8',
    highlights: [
      'Consent-based Android Enterprise Device Policy Controllers (DPC)',
      'Persistent foreground notifications & explicit user consent',
      'Private enterprise internal app distribution portals',
      'Zero covert tracking & strict ethical compliance',
    ],
  },
  {
    num: '06',
    title: 'PERFORMANCE & MAINTENANCE',
    desc: 'Application performance optimization, compatibility testing, bug fixes and long-term maintenance.',
    icon: Wrench,
    color: '#FF9933',
    highlights: [
      'Memory leak profiling & UI frame rendering optimization (60/120fps)',
      'Target SDK API upgrades & Android OS backward compatibility',
      'Continuous security patch monitoring & dependency auditing',
      'Crashlytics telemetry triage & rapid emergency hotfixes',
    ],
  },
];

const ARCH_STACK = [
  { label: 'Language', val: 'Kotlin 2.0+ Native' },
  { label: 'UI Toolkit', val: 'Jetpack Compose & Material 3' },
  { label: 'Security Baseline', val: 'OWASP Mobile Top 10' },
  { label: 'Key Storage', val: 'Android Hardware Keystore' },
  { label: 'Local DB', val: 'Room DB + SQLCipher AES-256' },
  { label: 'Network Security', val: 'OkHttp + Certificate Pinning' },
];

export default function AndroidAppDevPage() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#38BDF8] transition-colors">SERVICES</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">ANDROID APP DEVELOPMENT</span>
        </nav>

        {/* ══════════ HERO SECTION ══════════ */}
        <div className="relative card-cyber p-8 sm:p-12 lg:p-16 mb-16 overflow-hidden border-[#38BDF8]/25 bg-[#0B1728]/90">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#38BDF8]/10 via-[#2563EB]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs tracking-wider border border-[#38BDF8]/40 bg-[#101D30] text-[#38BDF8]">
              <Cpu className="w-3.5 h-3.5" />
              <span className="font-semibold uppercase">ENTERPRISE & DEFENSE MOBILE ENGINEERING</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-orbitron font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-wide leading-tight">
                ANDROID APPLICATION <span className="text-[#38BDF8]">DEVELOPMENT</span>
              </h1>
              <div className="font-orbitron font-bold text-lg sm:text-2xl text-[#FF9933] tracking-wider uppercase">
                Secure. Modern. Scalable.
              </div>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-[1.8]">
              Custom Android application development focused on secure architecture, modern UI/UX, privacy-conscious development, performance, and authorized mobile security testing.
            </p>

            <div className="flex flex-wrap gap-4 pt-3 items-center">
              <Link
                href="/contact"
                className="btn-electric"
              >
                [ REQUEST DEVELOPMENT ]
              </Link>

              <a
                href="#capabilities"
                className="btn-outline"
              >
                [ EXPLORE CAPABILITIES ]
              </a>
            </div>
          </div>

          {/* Quick Technical Architecture Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-12 pt-8 border-t border-white/[0.08]">
            {ARCH_STACK.map((item, idx) => (
              <div key={idx} className="bg-[#101D30] p-3 rounded-xl border border-white/[0.06] text-center">
                <div className="font-mono text-[10px] text-[#8B9BB0] uppercase">{item.label}</div>
                <div className="font-mono text-xs text-[#F1F5F9] font-bold mt-0.5">{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════ 6 PRECISION SERVICE MODULES ══════════ */}
        <section id="capabilities" className="space-y-8 mb-20">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
              // SERVICE CAPABILITIES & ENGINEERING MODULES
            </div>
            <h2 className="font-orbitron font-black text-2xl sm:text-4xl text-white tracking-wider">
              FULL-SPECTRUM <span className="text-[#38BDF8]">MOBILE SERVICES</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#8B949E] leading-relaxed">
              Every Android solution is engineered with strict cryptographic security, accessible user experience, and resilient native architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICE_MODULES.map((mod) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={mod.num}
                  className="card-cyber p-7 flex flex-col justify-between group hover:border-[#38BDF8]/60"
                >
                  <div className="space-y-5">
                    {/* Card Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#0B1728] border border-white/[0.1] flex items-center justify-center text-white group-hover:border-[#38BDF8] group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all">
                        <IconComp className="w-6 h-6 text-[#38BDF8]" />
                      </div>
                      <span className="font-orbitron font-black text-2xl text-[#8B9BB0]/30 group-hover:text-[#38BDF8]/60 transition-colors">
                        {mod.num}
                      </span>
                    </div>

                    {/* Card Title & Desc */}
                    <div>
                      <h3 className="font-orbitron font-bold text-base text-white tracking-wide mb-2 group-hover:text-[#38BDF8] transition-colors">
                        {mod.num} — {mod.title}
                      </h3>
                      <p className="font-sans text-xs text-[#B8C4D6] leading-[1.8]">
                        {mod.desc}
                      </p>
                    </div>

                    {/* Technical Highlights */}
                    <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                      {mod.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-[#F1F5F9]/90 font-sans">
                          <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/[0.06]">
                    <Link
                      href="/contact"
                      className="text-xs font-mono font-bold text-[#38BDF8] hover:text-white flex items-center gap-1.5 transition-colors group-hover:translate-x-1 duration-200"
                    >
                      <span>INQUIRE FOR THIS SPEC</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ══════════ ETHICAL ARCHITECTURE & LEGAL MANDATE ══════════ */}
        <section className="card-cyber p-8 sm:p-10 bg-[#0B1728]/95 border-[#FF9933]/30 mb-16 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-14 h-14 rounded-2xl bg-[#FF9933]/10 border border-[#FF9933]/40 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-7 h-7 text-[#FF9933]" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-orbitron font-bold text-lg text-white tracking-wide">
                  ETHICAL ARCHITECTURE & TRANSPARENCY MANDATE
                </h3>
                <span className="badge-pill-saffron text-[10px]">LEGAL COMPLIANCE</span>
              </div>

              <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                THE CYBER INDIA develops exclusively transparent, lawful software. We strictly prohibit and refuse development of covert spyware, hidden Remote Access Trojans (RATs), stealth background installations, or antivirus evasion routines. All remote administration solutions utilize explicit user consent, visible foreground status notifications, and user-controlled permission models compliant with the Indian Information Technology Act, 2000.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs text-[#8B9BB0]">
                <div className="flex items-center gap-2">
                  <span className="text-[#138808]">✓</span>
                  <span>100% Foreground Consent</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#138808]">✓</span>
                  <span>Zero Stealth Routines</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#138808]">✓</span>
                  <span>Section 65B Auditability</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ INITIATE DEVELOPMENT CTA ══════════ */}
        <section className="text-center p-10 sm:p-14 rounded-2xl bg-[#101D30] border border-[#38BDF8]/30 space-y-6">
          <div className="font-mono text-xs tracking-widest text-[#38BDF8] uppercase font-bold">
            // READY TO BUILD SECURE ANDROID SOFTWARE?
          </div>
          <h2 className="font-orbitron font-black text-2xl sm:text-4xl text-white tracking-wide">
            START YOUR CUSTOM MOBILE PROJECT
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] max-w-xl mx-auto leading-relaxed">
            Discuss your mobile security requirements, architecture specifications, or enterprise device management project directly with Hariom Singh and the engineering desk.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="btn-electric py-4 px-10 text-xs tracking-wider"
            >
              [ INITIATE DEVELOPMENT INQUIRY → ]
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
