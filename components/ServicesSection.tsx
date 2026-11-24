'use client';

import Link from 'next/link';
import { useSiteConfig } from './siteConfig';
import {
  Smartphone,
  PhoneCall,
  Globe2,
  Search,
  Shield,
  Flag,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  '📱': Smartphone,
  '📊': PhoneCall,
  '🌐': Globe2,
  '🔍': Search,
  '🛡️': Shield,
  '🇮🇳': Flag,
  Smartphone,
  PhoneCall,
  Globe2,
  Search,
  Shield,
  Flag,
};

export default function ServicesSection() {
  const { config } = useSiteConfig();
  const services = config.services.filter((s) => s.published);

  return (
    <section id="services" className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#07111F]/60">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
            // 01 — SPECIALIZED CAPABILITIES & SERVICES
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            MISSION <span className="text-[#38BDF8]">SERVICES</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            High-precision cybersecurity, mobile engineering, and forensic casework services built on integrity, lawful procedures, and authentic Indian innovation.
          </p>
        </div>

        {/* ══════════ SERVICES GRID ══════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Shield;
            const isElectric = service.accent === 'electric';
            const isSaffron = service.accent === 'saffron';
            const isGreen = service.accent === 'green';

            return (
              <div
                key={service.id}
                className="card-cyber p-7 sm:p-8 flex flex-col justify-between group hover:border-[#38BDF8]/60"
              >
                <div className="space-y-4">
                  {/* Card Top Metadata */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#0B1728] border border-white/[0.08] flex items-center justify-center group-hover:border-[#38BDF8] group-hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] transition-all">
                      <IconComponent className="w-6 h-6 text-[#38BDF8]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8B9BB0] tracking-widest uppercase bg-[#0B1728] px-2.5 py-1 rounded-md border border-white/[0.06]">
                      [{service.code}]
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-orbitron font-bold text-lg text-white tracking-wide pt-1 group-hover:text-[#38BDF8] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-[#B8C4D6] leading-[1.8]">
                    {service.short}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="badge-pill-neutral font-medium text-[10px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Proper View Service Spec Button */}
                <div className="pt-8">
                  <Link
                    href={service.link}
                    className="btn-outline w-full text-center py-3 text-xs font-mono tracking-wider font-bold group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/10 group-hover:text-white flex items-center justify-center gap-2"
                  >
                    <span>VIEW SERVICE SPEC</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
