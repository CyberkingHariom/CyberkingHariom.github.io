'use client';

import { useSiteConfig } from './siteConfig';
import { Mail, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import { YouTubeIcon, InstagramIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  YOUTUBE: YouTubeIcon,
  INSTAGRAM: InstagramIcon,
  GITHUB: GitHubIcon,
  LINKEDIN: LinkedInIcon,
};

export default function ContactSection() {
  const { config } = useSiteConfig();
  const contact = config.contact;

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#07111F]">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
            // 07 — ESTABLISH SECURE CONTACT
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            {contact.heading || 'SECURE CHANNEL'}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#8B9BB0] max-w-2xl mx-auto leading-relaxed pt-1">
            {contact.subtitle || 'FOR LAW ENFORCEMENT CASEWORK • TELECOM ANALYSIS • OSINT INQUIRIES • DEFENSE RESEARCH'}
          </p>
        </div>

        {/* Action Button & Email */}
        <div className="py-4 space-y-4">
          <a
            href={`mailto:${contact.email || 'thecyberindia.official@gmail.com'}`}
            className="btn-electric inline-flex text-xs sm:text-sm py-4 px-10 rounded-xl font-bold shadow-lg"
          >
            <Mail className="w-4 h-4" />
            <span>[ SEND ENCRYPTED MESSAGE ]</span>
          </a>
          <div className="font-mono text-xs sm:text-sm text-[#38BDF8] tracking-widest pt-1 font-semibold">
            {contact.email || 'thecyberindia.official@gmail.com'}
          </div>
        </div>

        {/* Divider */}
        <div className="divider-tricolor max-w-md my-8" />

        {/* Social Media Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {contact.socials.map((s) => {
            const IconComp = SOCIAL_ICONS[s.label] || Mail;
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-cyber p-5 flex flex-col items-center justify-center gap-2 text-decoration-none group hover:border-[#38BDF8]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B1728] border border-white/[0.08] flex items-center justify-center group-hover:border-[#38BDF8] transition-colors">
                  <IconComp className="w-5 h-5 text-[#38BDF8] group-hover:scale-110 transition-transform" />
                </div>
                <div className="font-orbitron text-xs font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  {s.label}
                </div>
                <div className="font-mono text-[10px] text-[#8B9BB0]">
                  {s.handle}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
