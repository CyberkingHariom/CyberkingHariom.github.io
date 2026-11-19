'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface NavItem {
  label: string;
  href: string;
  subItems?: { label: string; href: string; badge?: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '/' },
  {
    label: 'SERVICES',
    href: '/#services',
    subItems: [
      { label: 'Android App Development', href: '/services/android-app-development', badge: 'SECURE' },
      { label: 'CDR Analysis', href: '/services/cdr-analysis', badge: 'TELECOM' },
      { label: 'IPDR Analysis', href: '/services/ipdr-analysis', badge: 'NETWORK' },
      { label: 'OSINT Intelligence', href: '/services/osint-intelligence', badge: 'RECON' },
      { label: 'Cyber Cell Support', href: '/services/cyber-cell-support', badge: 'DEFENSE' },
      { label: 'India Cyber Intelligence', href: '/services/india-cyber-intelligence', badge: 'SOVEREIGN' },
    ],
  },
  {
    label: 'TOOLS',
    href: '/#tools',
    subItems: [
      { label: 'CDR Analyzer', href: '/tools/cdr-analyzer', badge: 'LIVE TOOL' },
      { label: 'IPDR Analyzer', href: '/tools/ipdr-analyzer', badge: 'LIVE TOOL' },
      { label: 'OSINT Tools', href: '/tools/osint-tools', badge: 'INTEL' },
      { label: 'IP Intelligence', href: '/tools/ip-intelligence', badge: 'STUN' },
      { label: 'Digital Forensics', href: '/tools/digital-forensics', badge: 'SEC 65B' },
    ],
  },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'ABOUT US', href: '/about' },
  { label: 'CONTACT', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05080E]/95 backdrop-blur-2xl border-b border-[rgba(255,255,255,0.08)] shadow-[0_10px_35px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-24 flex items-center justify-between">
        {/* Brand Logo with Tricolor Marker */}
        <Link href="/" className="flex items-center gap-4 group text-decoration-none">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[rgba(255,255,255,0.18)] bg-[#0C121E] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] group-hover:border-[#FF9933] transition-all">
            <span className="font-mono text-sm font-black text-white">TCI</span>
            <div className="absolute bottom-0 left-0 right-0 h-1.5 flex">
              <span className="w-1/3 bg-[#FF9933]" />
              <span className="w-1/3 bg-[#FFFFFF]" />
              <span className="w-1/3 bg-[#00FF41]" />
            </div>
          </div>

          <div>
            <div className="font-orbitron font-black text-lg tracking-[0.16em] text-white flex items-center gap-2 leading-none">
              <span>THE</span>
              <span className="text-[#FF9933]">CYBER</span>
              <span className="text-[#00FF41]">INDIA</span>
              <span className="text-base">🇮🇳</span>
            </div>
            <div className="font-mono text-[10px] tracking-[0.25em] text-[#94A3B8] mt-1.5 uppercase font-medium">
              CYBER INTELLIGENCE PLATFORM
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              className="relative py-2"
              onMouseEnter={() => item.subItems && handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              {item.subItems ? (
                <button
                  type="button"
                  className="font-mono text-xs tracking-[0.16em] text-[#94A3B8] hover:text-white flex items-center gap-2 transition-colors cursor-pointer py-1 font-semibold"
                  onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                >
                  <span>{item.label}</span>
                  <span className="text-[9px] text-[#FF9933] transition-transform duration-200">
                    {activeDropdown === item.label ? '▲' : '▼'}
                  </span>
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="font-mono text-xs tracking-[0.16em] text-[#94A3B8] hover:text-white transition-colors py-1 block font-semibold"
                >
                  {item.label}
                </Link>
              )}

              {/* Submenu Dropdown */}
              {item.subItems && activeDropdown === item.label && (
                <div
                  className="absolute top-full left-0 w-72 bg-[#0C121E]/98 border border-[rgba(255,255,255,0.15)] rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="font-mono text-[10px] text-[#94A3B8] px-3 py-2 border-b border-[rgba(255,255,255,0.08)] mb-2 uppercase tracking-widest font-semibold">
                    // {item.label} DIRECTORY
                  </div>
                  <div className="space-y-1">
                    {item.subItems.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-sans text-xs text-[#E2E8F0] hover:text-white hover:bg-[rgba(255,255,255,0.08)] transition-all group/item"
                      >
                        <span className="group-hover/item:text-[#FF9933] transition-colors font-medium">
                          {sub.label}
                        </span>
                        {sub.badge && (
                          <span
                            className={`font-mono text-[9px] px-2 py-0.5 rounded-full border ${
                              sub.badge === 'LIVE TOOL'
                                ? 'border-[#00FF41]/40 text-[#00FF41] bg-[#00FF41]/10'
                                : 'border-[#FF9933]/40 text-[#FF9933] bg-[#FF9933]/10'
                            }`}
                          >
                            {sub.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Quick Contact Button */}
          <Link
            href="/contact"
            className="btn-tci-saffron py-2.5 px-6 text-xs rounded-xl"
          >
            [ SECURE DESK ]
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="px-4 py-2 rounded-xl border border-[rgba(255,255,255,0.2)] bg-[#0C121E] text-white font-mono text-xs tracking-wider focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕ CLOSE' : '☰ MENU'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#05080E]/98 border-b border-[rgba(255,255,255,0.1)] px-8 py-8 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[rgba(255,255,255,0.06)] pb-4">
                {item.subItems ? (
                  <div>
                    <div className="font-orbitron font-bold text-xs text-[#FF9933] tracking-widest mb-3 uppercase">
                      {item.label}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 pl-3">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-1.5 text-xs text-[#CBD5E1] hover:text-white"
                        >
                          <span>{sub.label}</span>
                          {sub.badge && (
                            <span className="font-mono text-[9px] text-[#00FF41]">
                              {sub.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-orbitron text-xs tracking-wider text-white hover:text-[#FF9933] block py-1 font-semibold"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-tci-saffron w-full text-center py-4 text-xs mt-2"
            >
              [ ESTABLISH SECURE CONTACT ]
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
