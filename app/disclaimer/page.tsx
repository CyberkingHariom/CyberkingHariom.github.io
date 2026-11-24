'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">LEGAL & RESPONSIBLE USE</span>
        </nav>

        <div className="space-y-3 mb-10">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // LEGAL COMPLIANCE & RESPONSIBLE USE MANDATE
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            RESPONSIBLE USE & <span className="text-[#38BDF8]">DISCLAIMER</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Statutory disclosure, lawful boundaries, and compliance notices governing tools and intelligence research on THE CYBER INDIA.
          </p>
        </div>

        <div className="card-cyber p-8 sm:p-12 bg-[#0B1728]/95 border-[#38BDF8]/20 space-y-8 text-sm leading-[1.8] text-[#B8C4D6]">
          <section className="space-y-2">
            <h2 className="font-orbitron font-bold text-base text-white tracking-wide">
              Platform Description
            </h2>
            <p>
              THE CYBER INDIA is an independent cybersecurity and technology initiative founded and operated by Hariom Singh. This platform is not an official government department, nor does it represent official sovereign authority. Casework assistance is provided strictly as independent technical consultancy and specialized forensic data parsing for authorized law enforcement officers and organizations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-orbitron font-bold text-base text-white tracking-wide">
              Authorized Purpose & Scope of Tools
            </h2>
            <p>
              Tools, scripts, research materials, and educational workbenches provided on THE CYBER INDIA are engineered exclusively for:
            </p>
            <ul className="space-y-2 pl-4 font-sans text-xs sm:text-sm text-[#F1F5F9]">
              {[
                'Authorized law enforcement investigation and case diary technical support',
                'Ethical defensive cybersecurity research and academic analysis',
                'Client-side digital evidence preservation and Section 65B hash verification',
                'Public cybersecurity awareness, fraud prevention, and victim assistance',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#138808] font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-orbitron font-bold text-base text-white tracking-wide">
              Statutory Compliance & User Responsibility
            </h2>
            <p>
              Users are solely responsible for ensuring that all data analyzed (including CDR, IPDR, and packet dumps) has been obtained in accordance with relevant procedural laws (including Section 91 CrPC / BNSS, Indian Information Technology Act 2000, and Indian Evidence Act Section 65B / BSA).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-orbitron font-bold text-base text-[#FF9933] tracking-wide">
              Strictly Prohibited Uses
            </h2>
            <ul className="space-y-2 pl-4 font-sans text-xs sm:text-sm text-[#F1F5F9]">
              {[
                'Unauthorized access to computer systems, telecom networks, or citizen accounts',
                'Development, deployment, or concealment of spyware, covert Trojans, or RATs',
                'Stalking, unauthorized surveillance, or harassment of individuals',
                'Any violation of the Information Technology Act, 2000 or applicable state laws',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#FF9933] font-bold">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2 pt-2 border-t border-white/[0.08]">
            <h2 className="font-orbitron font-bold text-base text-white tracking-wide">
              Contact for Compliance Inquiries
            </h2>
            <p>
              For legal inquiries, authorized law enforcement verifications, or responsible disclosures:
            </p>
            <div className="font-mono text-sm text-[#38BDF8] pt-1">
              thecyberindia.official@gmail.com
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
