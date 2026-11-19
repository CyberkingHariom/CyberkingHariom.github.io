'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

const CELL_SERVICES = [
  {
    title: 'Digital Evidence Analysis',
    icon: '💾',
    desc: 'Extracting, indexing, and validating digital artifacts from seized storage drives, memory dumps, and communications logs while strictly preserving write-blocker integrity.',
  },
  {
    title: 'Cyber Fraud Investigation Support',
    icon: '⚖️',
    desc: 'Tracing fraudulent transaction paths across UPI handles, mule banking networks, and phishing payment gateways to assist victims and investigating officers.',
  },
  {
    title: 'CDR & IPDR Analysis',
    icon: '📊',
    desc: 'Processing complex telecom dumps into visual cell-site movement timelines, co-location graphs, and CGNAT IP translation match reports.',
  },
  {
    title: 'OSINT Investigation & Recon',
    icon: '🔍',
    desc: 'Rapid digital footprint mapping of cybercrime syndicates across public registries, domain registrar trails, and open communication channels.',
  },
  {
    title: 'Technical Report Preparation',
    icon: '📑',
    desc: 'Drafting structured technical reports and Section 65B Indian Evidence Act compliant certificates suitable for judicial proceedings and case diaries.',
  },
  {
    title: 'Digital Forensics & Triage',
    icon: '🔬',
    desc: 'On-scene digital triage support, evidence chain-of-custody documentation, and initial forensic triage to accelerate case breakthrough during the crucial first 48 hours.',
  },
  {
    title: 'Authorized Investigation Assistance',
    icon: '🛡️',
    desc: 'Independent technical consultancy and custom software automation provided to authorized law enforcement and cybercrime investigation units.',
  },
];

export default function CyberCellSupportPage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#FF6B35] tracking-widest mb-2 uppercase">
          // SERVICE MODULE 05
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          CYBER CELL <span className="text-[#FF6B35]">INVESTIGATION SUPPORT</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-3xl mb-12">
          Specialized technical assistance for state Cyber Cells and law enforcement officers. Providing evidence preservation, telecom data parsing, and court-admissible forensic documentation.
        </p>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CELL_SERVICES.map((s) => (
            <div
              key={s.title}
              className="hud rounded-xl p-6 bg-[#040912]/85 border border-[rgba(255,107,53,0.25)] flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl mb-3 block">{s.icon}</span>
                <h3 className="font-orbitron font-bold text-base text-white mb-2">
                  {s.title}
                </h3>
                <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clear Legal Independence Notice */}
        <div className="p-6 rounded-xl bg-[rgba(255,107,53,0.05)] border border-[rgba(255,107,53,0.3)] mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl">⚖️</span>
            <h4 className="font-orbitron font-bold text-sm text-[#FF9933]">
              INDEPENDENT TECHNICAL PLATFORM CLARIFICATION
            </h4>
          </div>
          <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
            THE CYBER INDIA is an independent cybersecurity research and technical platform founded by Hariom Singh. We are not a government agency, nor do we claim official sovereign authority. Our casework support is provided as independent technical assistance, research, and analysis to authorized law enforcement officers and organizations in strict compliance with applicable laws.
          </p>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Link href="/contact" className="btn-cyber-primary py-3.5 px-8 text-xs font-bold">
            [ CONTACT FOR CASEWORK ASSISTANCE ]
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
