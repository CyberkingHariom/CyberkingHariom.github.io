'use client';

import AtmosphereBg from '@/components/AtmosphereBg';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import IndiaSection from '@/components/IndiaSection';
import ToolsSection from '@/components/ToolsSection';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import TickerBanner from '@/components/TickerBanner';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#07111F] text-[#F1F5F9] pb-14 selection:bg-[#38BDF8]/30 selection:text-white">
      {/* Interactive Cyber Cursor */}
      <CustomCursor />

      {/* Unified Deep Midnight Navy Atmospheric Background */}
      <AtmosphereBg />

      {/* Subtle CRT Scanline Texture Overlay */}
      <div className="scanline" aria-hidden="true" />

      {/* Global Glass Navigation */}
      <Navbar />

      {/* Full-Screen Cinematic Hero Section with Official TCI Branding & Video */}
      <HeroSection />

      {/* 01 — Mission Services Directory (Android, CDR, IPDR, OSINT, Cyber Cell, India Intel) */}
      <ServicesSection />

      {/* Trust strip — clients (names shown only with permission) */}
      <section className="tci-trust-strip" aria-label="Trusted by clients">
        <div className="tci-trust-inner">
          <p className="tci-trust-kicker">TRUSTED IN THE FIELD</p>
          <h2 className="tci-trust-title">4+ Clients and Growing</h2>
          <p className="tci-trust-text">
            Lawful, public-source cyber intelligence work trusted by clients across
            investigation support, OSINT research and cyber awareness. Client names
            are shared only with their permission — privacy first, always.
          </p>
          <div className="tci-trust-grid">
            <div className="tci-trust-card"><span>CLIENT 01</span><strong>Investigation Support</strong></div>
            <div className="tci-trust-card"><span>CLIENT 02</span><strong>OSINT Research</strong></div>
            <div className="tci-trust-card"><span>CLIENT 03</span><strong>Cyber Awareness</strong></div>
            <div className="tci-trust-card"><span>CLIENT 04</span><strong>Digital Forensics Support</strong></div>
          </div>
        </div>
      </section>

      {/* 02 — Cyber Defense Corps (Indian Armed Forces & Cyber Cell Inspired Doctrine) */}
      <IndiaSection />

      {/* 03 — Intelligence & Forensic Tools Section (Moved Down Per User Specification) */}
      <ToolsSection />

      {/* 04 — Skill Matrix & Operational Capabilities */}
      <CapabilitiesSection />

      {/* 05 — Founder Dossier (Hariom Singh Profile & Terminal) */}
      <AboutSection />

      {/* 06 — Featured Active Builds & Open Source Projects */}
      <ProjectsSection />

      {/* 07 — Secure Channel & Verified Communication Portal */}
      <ContactSection />

      {/* Platform Footer */}
      <Footer />

      {/* Live Operational Status Ticker Banner */}
      <TickerBanner />
    </main>
  );
}
