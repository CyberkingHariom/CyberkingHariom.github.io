'use client';

import AtmosphereBg from '@/components/AtmosphereBg';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ToolsSection from '@/components/ToolsSection';
import ServicesSection from '@/components/ServicesSection';
import IndiaSection from '@/components/IndiaSection';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import TickerBanner from '@/components/TickerBanner';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#05080E] text-[#F8FAFC] pb-14 selection:bg-[#FF9933]/30 selection:text-white">
      {/* Interactive Cyber Cursor */}
      <CustomCursor />

      {/* Unified AAA Atmospheric Background: Grid + Moving Particles + Smoke Lighting */}
      <AtmosphereBg />

      {/* Subtle CRT Scanline Texture Overlay */}
      <div className="scanline" aria-hidden="true" />

      {/* Global Glass Navigation */}
      <Navbar />

      {/* Full-Screen Cinematic Hero Section with Cyber Warrior Video */}
      <HeroSection />

      {/* Critical Forensic Arsenal: CDR & IPDR Analysis Tools */}
      <ToolsSection />

      {/* Mission Services Directory: Android, CDR, IPDR, OSINT, Cyber Cell, India Intel */}
      <ServicesSection />

      {/* Sovereign Cyber Defense & Armed Forces Inspired Tactical Doctrine */}
      <IndiaSection />

      {/* Skill Matrix & Operational Capabilities */}
      <CapabilitiesSection />

      {/* Operator Dossier: Founder Hariom Singh */}
      <AboutSection />

      {/* Active Builds & Open Source Projects */}
      <ProjectsSection />

      {/* Secure Channel & Verified Communication Portal */}
      <ContactSection />

      {/* Platform Footer */}
      <Footer />

      {/* Live Operational Status Ticker Banner */}
      <TickerBanner />
    </main>
  );
}
