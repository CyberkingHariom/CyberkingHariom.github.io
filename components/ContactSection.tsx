'use client';

const SOCIALS = [
  { label: 'YOUTUBE', url: 'https://youtube.com/@thecyberindia', color: '#FF003C', handle: '@thecyberindia' },
  { label: 'INSTAGRAM', url: 'https://instagram.com/thecyberindia', color: '#FF9933', handle: '@thecyberindia' },
  { label: 'GITHUB', url: 'https://github.com/TheCyberIndia', color: '#FFFFFF', handle: 'TheCyberIndia' },
  { label: 'LINKEDIN', url: 'https://linkedin.com/in/hariom-singh-', color: '#00FF41', handle: 'Hariom Singh' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-6 sm:px-8 lg:px-12 z-10 bg-[#05080E]">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="font-mono text-xs tracking-[0.3em] text-[#FF9933] uppercase font-bold">
          // 05 — ESTABLISH CONTACT
        </div>
        <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
          SECURE <span className="text-[#FF9933]">CHANNEL</span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
          FOR LAW ENFORCEMENT CASEWORK • TELECOM ANALYSIS • OSINT INQUIRIES • DEFENSE RESEARCH
        </p>

        {/* Action Button & Email with Generous Breathing Room */}
        <div className="py-6 space-y-4">
          <a
            href="mailto:thecyberindia.official@gmail.com"
            className="btn-tci-saffron inline-flex text-sm py-4 px-10 rounded-xl font-bold"
          >
            [ SEND ENCRYPTED MESSAGE ]
          </a>
          <div className="font-mono text-xs text-[#94A3B8] tracking-widest pt-2">
            thecyberindia.official@gmail.com
          </div>
        </div>

        {/* Divider */}
        <div className="divider-tricolor max-w-md my-8" />

        {/* Social Media Grid with Spacious Luxury Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-luxury p-5 flex flex-col items-center justify-center gap-1.5 text-decoration-none group hover:border-[#FF9933]"
            >
              <div className="font-orbitron text-xs font-bold text-white group-hover:text-[#FF9933] transition-colors">
                {s.label}
              </div>
              <div className="font-mono text-[10px] text-[#94A3B8]">
                {s.handle}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
