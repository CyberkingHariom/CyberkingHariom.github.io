'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

const SOCIALS = [
  { label: 'YOUTUBE', url: 'https://youtube.com/@thecyberindia', color: '#FF003C', handle: '@thecyberindia' },
  { label: 'INSTAGRAM', url: 'https://instagram.com/thecyberindia', color: '#FF9933', handle: '@thecyberindia' },
  { label: 'GITHUB', url: 'https://github.com/TheCyberIndia', color: '#00F5FF', handle: 'TheCyberIndia' },
  { label: 'LINKEDIN', url: 'https://linkedin.com/in/hariom-singh-', color: '#00F5FF', handle: 'Hariom Singh' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    reason: 'Casework Assistance',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00F5FF]/70 tracking-widest mb-2 uppercase">
          // SECURE CHANNEL
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          CONTACT & <span className="text-[#00F5FF]">INQUIRY DESK</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-2xl mb-12">
          Reach out for law enforcement casework assistance, digital forensics support, tool access, or security research inquiries.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="hud rounded-xl p-6 sm:p-8 bg-[#040812]/90 border border-[rgba(0,245,255,0.25)]">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="text-4xl">✓</div>
                  <h3 className="font-orbitron font-bold text-lg text-white">
                    MESSAGE LOGGED IN QUEUE
                  </h3>
                  <p className="font-sans text-xs text-[#8B949E] max-w-md mx-auto">
                    Your transmission has been queued for review. For urgent matters, you may also email directly to{' '}
                    <strong className="text-[#00F5FF]">thecyberindia.official@gmail.com</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-cyber-secondary py-2 px-6 text-xs mt-4"
                  >
                    SEND ANOTHER TRANSMISSION
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-mono text-xs text-[#8B949E] mb-1.5 uppercase">
                      Full Name / Officer Alias:
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#020408] border border-[rgba(0,245,255,0.25)] rounded p-3 font-sans text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                      placeholder="e.g. Officer Vikram / Researcher"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-[#8B949E] mb-1.5 uppercase">
                        Email Address:
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#020408] border border-[rgba(0,245,255,0.25)] rounded p-3 font-sans text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                        placeholder="e.g. name@agency.gov.in"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-[#8B949E] mb-1.5 uppercase">
                        Organization / Agency:
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full bg-[#020408] border border-[rgba(0,245,255,0.25)] rounded p-3 font-sans text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                        placeholder="e.g. Cyber Cell / Independent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-[#8B949E] mb-1.5 uppercase">
                      Inquiry Category:
                    </label>
                    <select
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full bg-[#020408] border border-[rgba(0,245,255,0.25)] rounded p-3 font-sans text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                    >
                      <option value="Casework Assistance">Casework & Investigation Support</option>
                      <option value="Tool Access">CDR / IPDR Tool Technical Support</option>
                      <option value="Android Development">Secure Android App Development</option>
                      <option value="OSINT Training">OSINT Training & Cyber Awareness</option>
                      <option value="General Collaboration">General Research & Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-[#8B949E] mb-1.5 uppercase">
                      Detailed Transmission Message:
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#020408] border border-[rgba(0,245,255,0.25)] rounded p-3 font-sans text-sm text-white focus:outline-none focus:border-[#00F5FF]"
                      placeholder="Specify your inquiry or casework requirements..."
                    />
                  </div>

                  <button type="submit" className="btn-cyber-primary w-full py-4 text-xs font-bold tracking-widest">
                    [ TRANSMIT SECURE MESSAGE → ]
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="hud rounded-xl p-6 bg-[#040812]/90 border border-[rgba(0,245,255,0.2)]">
              <div className="font-mono text-xs text-[#00F5FF] tracking-widest mb-2 uppercase">
                OFFICIAL DIRECT DESK
              </div>
              <div className="font-orbitron font-bold text-sm text-white break-all mb-2">
                thecyberindia.official@gmail.com
              </div>
              <p className="font-sans text-xs text-[#8B949E] leading-relaxed">
                Direct official correspondence for case diary consultations, law enforcement verification, and responsible disclosures.
              </p>
            </div>

            {/* Social channels */}
            <div className="hud rounded-xl p-6 bg-[#040812]/90 border border-[rgba(0,245,255,0.2)]">
              <div className="font-mono text-xs text-[#00F5FF] tracking-widest mb-4 uppercase">
                VERIFIED SOCIAL MEDIA CHANNELS
              </div>
              <div className="space-y-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded bg-[#020408] border border-[rgba(255,255,255,0.06)] hover:border-[#00F5FF]/40 transition-all text-decoration-none group"
                  >
                    <div>
                      <div className="font-orbitron text-xs font-bold text-white group-hover:text-[#00F5FF] transition-colors">
                        {s.label}
                      </div>
                      <div className="font-mono text-[10px] text-[#8B949E]">
                        {s.handle}
                      </div>
                    </div>
                    <span className="text-[#00F5FF] text-xs">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
