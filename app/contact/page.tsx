'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { useSiteConfig } from '@/components/siteConfig';
import { Mail, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { YouTubeIcon, InstagramIcon, GitHubIcon, LinkedInIcon } from '@/components/SocialIcons';

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  YOUTUBE: YouTubeIcon,
  INSTAGRAM: InstagramIcon,
  GITHUB: GitHubIcon,
  LINKEDIN: LinkedInIcon,
};

export default function ContactPage() {
  const { config } = useSiteConfig();
  const contact = config.contact;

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
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">SECURE CONTACT DESK</span>
        </nav>

        <div className="space-y-3 mb-12">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // SECURE COMMUNICATION CHANNEL
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            CONTACT & <span className="text-[#38BDF8]">INQUIRY DESK</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed max-w-2xl">
            Reach out for law enforcement casework assistance, digital forensics support, tool access, or security research inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="card-cyber p-7 sm:p-9 bg-[#0B1728]/95 border-[#38BDF8]/25 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#138808]/20 border border-[#138808] flex items-center justify-center mx-auto text-[#4ADE80]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-orbitron font-bold text-lg text-white">
                    MESSAGE QUEUED FOR REVIEW
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] max-w-md mx-auto leading-relaxed">
                    Your transmission has been queued. For urgent investigative inquiries, you may also email directly to{' '}
                    <strong className="text-[#38BDF8]">{contact.email || 'thecyberindia.official@gmail.com'}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline py-2.5 px-6 text-xs mt-4"
                  >
                    SEND ANOTHER TRANSMISSION
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                      Full Name / Officer Alias:
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#07111F] border border-[#38BDF8]/25 rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                      placeholder="e.g. Officer Vikram / Security Researcher"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                        Email Address:
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#07111F] border border-[#38BDF8]/25 rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                        placeholder="e.g. name@agency.gov.in"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                        Organization / Agency:
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full bg-[#07111F] border border-[#38BDF8]/25 rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                        placeholder="e.g. State Cyber Cell / Independent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                      Inquiry Category:
                    </label>
                    <select
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full bg-[#07111F] border border-[#38BDF8]/25 rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                    >
                      <option value="Casework Assistance">Casework & Investigation Support</option>
                      <option value="Tool Access">CDR / IPDR Tool Technical Support</option>
                      <option value="Android Development">Secure Android App Development</option>
                      <option value="OSINT Training">OSINT Training & Cyber Awareness</option>
                      <option value="General Collaboration">General Research & Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                      Detailed Transmission Message:
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#07111F] border border-[#38BDF8]/25 rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
                      placeholder="Specify your inquiry, casework questions, or requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-electric w-full py-4 text-xs font-bold tracking-wider"
                  >
                    [ TRANSMIT SECURE MESSAGE → ]
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="card-cyber p-7 bg-[#0B1728]/95 border-[#38BDF8]/25">
              <div className="font-mono text-xs text-[#38BDF8] tracking-widest mb-2 uppercase font-semibold">
                OFFICIAL DIRECT DESK
              </div>
              <div className="font-orbitron font-bold text-sm sm:text-base text-white break-all mb-2">
                {contact.email || 'thecyberindia.official@gmail.com'}
              </div>
              <p className="font-sans text-xs text-[#B8C4D6] leading-[1.8]">
                Direct official correspondence for case diary consultations, law enforcement verification, and responsible disclosures.
              </p>
            </div>

            {/* Social channels */}
            <div className="card-cyber p-7 bg-[#0B1728]/95 border-white/[0.08]">
              <div className="font-mono text-xs text-[#38BDF8] tracking-widest mb-4 uppercase font-semibold">
                VERIFIED SOCIAL MEDIA CHANNELS
              </div>
              <div className="space-y-3">
                {contact.socials.map((s) => {
                  const IconComp = SOCIAL_ICONS[s.label] || Mail;
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[#07111F] border border-white/[0.08] hover:border-[#38BDF8]/50 transition-all text-decoration-none group"
                    >
                      <div className="flex items-center gap-3">
                        <IconComp className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="font-orbitron text-xs font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                            {s.label}
                          </div>
                          <div className="font-mono text-[10px] text-[#8B9BB0]">
                            {s.handle}
                          </div>
                        </div>
                      </div>
                      <span className="text-[#38BDF8] text-xs">↗</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
