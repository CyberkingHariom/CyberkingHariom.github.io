'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { HardDrive, Scale, PhoneCall, Search, FileText, Microscope, Shield, ShieldAlert, ArrowRight } from 'lucide-react';

const CELL_SERVICES = [
  {
    title: 'Digital Evidence Analysis',
    icon: HardDrive,
    desc: 'Extracting, indexing, and validating digital artifacts from seized storage drives, memory dumps, and communications logs while strictly preserving write-blocker integrity.',
  },
  {
    title: 'Cyber Fraud Investigation Support',
    icon: Scale,
    desc: 'Tracing fraudulent transaction paths across UPI handles, mule banking networks, and phishing payment gateways to assist victims and investigating officers.',
  },
  {
    title: 'CDR & IPDR Analysis',
    icon: PhoneCall,
    desc: 'Processing complex telecom dumps into visual cell-site movement timelines, co-location graphs, and CGNAT IP translation match reports.',
  },
  {
    title: 'OSINT Investigation & Recon',
    icon: Search,
    desc: 'Rapid digital footprint mapping of cybercrime syndicates across public registries, domain registrar trails, and open communication channels.',
  },
  {
    title: 'Technical Report Preparation',
    icon: FileText,
    desc: 'Drafting structured technical reports and Section 65B Indian Evidence Act compliant certificates suitable for judicial proceedings and case diaries.',
  },
  {
    title: 'Digital Forensics & Triage',
    icon: Microscope,
    desc: 'On-scene digital triage support, evidence chain-of-custody documentation, and initial forensic triage to accelerate case breakthrough during the crucial first 48 hours.',
  },
  {
    title: 'Authorized Investigation Assistance',
    icon: Shield,
    desc: 'Independent technical consultancy and custom software automation provided to authorized law enforcement and cybercrime investigation units.',
  },
];

export default function CyberCellSupportPage() {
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
          <span className="text-[#38BDF8] font-semibold">CYBER CELL SUPPORT</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // SERVICE MODULE 05
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            CYBER CELL <span className="text-[#38BDF8]">INVESTIGATION SUPPORT</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Specialized technical assistance for state Cyber Cells and law enforcement officers. Providing evidence preservation, telecom data parsing, and court-admissible forensic documentation.
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CELL_SERVICES.map((s) => {
            const IconComp = s.icon;
            return (
              <div
                key={s.title}
                className="card-cyber p-7 bg-[#0B1728]/95 border-white/[0.08] flex flex-col justify-between hover:border-[#38BDF8]/50 transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#07111F] border border-white/[0.08] flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-orbitron font-bold text-base text-white group-hover:text-[#38BDF8] transition-colors">
                    {s.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clarification Box */}
        <div className="card-cyber p-8 bg-[#0B1728]/95 border-[#FF9933]/30 mb-12">
          <div className="flex items-center gap-3 mb-3">
            <ShieldAlert className="w-6 h-6 text-[#FF9933]" />
            <h4 className="font-orbitron font-bold text-base text-white">
              INDEPENDENT TECHNICAL PLATFORM CLARIFICATION
            </h4>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
            THE CYBER INDIA is an independent cybersecurity research and technical platform founded by Hariom Singh. We are not a government agency, nor do we claim official sovereign authority. Our casework support is provided as independent technical assistance, research, and analysis to authorized law enforcement officers and organizations in strict compliance with applicable laws.
          </p>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Link href="/contact" className="btn-electric py-3.5 px-8 text-xs font-bold">
            [ CONTACT FOR CASEWORK ASSISTANCE ]
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
