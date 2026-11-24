'use client';

import Link from 'next/link';
import { useSiteConfig } from './siteConfig';
import { Bot, Crosshair, PhoneCall, Globe, ExternalLink } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';

const ICON_MAP: Record<string, React.ElementType> = {
  'P-001': Bot,
  'P-002': Crosshair,
  'P-003': PhoneCall,
  'P-004': Globe,
};

export default function ProjectsSection() {
  const { config } = useSiteConfig();
  const projects = config.projects.filter((p) => p.published);

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#0B1728]/80">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
            // 06 — ACTIVE BUILDS & RESEARCH LAB
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            FEATURED <span className="text-[#38BDF8]">PROJECTS</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            Original forensic and intelligence engineering solutions developed by Hariom Singh and The Cyber India team.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((p) => {
            const IconComp = ICON_MAP[p.id] || Globe;

            return (
              <div
                key={p.id}
                className="card-cyber p-7 sm:p-9 flex flex-col justify-between hover:border-[#38BDF8]/60 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#07111F] border border-white/[0.08] flex items-center justify-center group-hover:border-[#38BDF8] transition-colors">
                        <IconComp className="w-5 h-5 text-[#38BDF8]" />
                      </div>
                      <span className="font-mono text-xs text-[#8B9BB0] tracking-widest font-bold">
                        {p.id}
                      </span>
                    </div>

                    <span
                      className="font-mono text-[10px] tracking-wider px-3 py-1 rounded-full font-bold border"
                      style={{
                        color: p.statusColor || '#38BDF8',
                        borderColor: `${p.statusColor || '#38BDF8'}40`,
                        background: `${p.statusColor || '#38BDF8'}15`,
                      }}
                    >
                      {p.status}
                    </span>
                  </div>

                  <h3 className="font-orbitron font-bold text-xl text-white tracking-wide pt-1 group-hover:text-[#38BDF8] transition-colors">
                    {p.name}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                    {p.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="badge-pill-neutral font-medium text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {p.link ? (
                  <div className="pt-8">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full text-center py-3 text-xs tracking-wider font-bold group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/10 group-hover:text-white flex items-center justify-center gap-2"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>VIEW ON GITHUB</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="pt-8">
                    <Link
                      href="/contact"
                      className="btn-outline w-full text-center py-3 text-xs tracking-wider font-bold group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/10 group-hover:text-white flex items-center justify-center gap-2"
                    >
                      <span>REQUEST SYSTEM DEPLOYMENT</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
