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
          ? 'bg-[#020408]/92 backdrop-blur-xl border-b border-[rgba(0,245,255,0.14)] shadow-[0_4px_30px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Tricolor Marker */}
        <Link href="/" className="flex items-center gap-3.5 group text-decoration-none">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[rgba(0,245,255,0.4)] bg-[#040810] flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.25)] group-hover:border-[#00F5FF] transition-all">
            <span className="font-mono text-xs font-bold text-[#00F5FF]">TCI</span>
            {/* Tricolor Indicator Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 flex">
              <span className="w-1/3 bg-[#FF9933]" />
              <span className="w-1/3 bg-[#FFFFFF]" />
              <span className="w-1/3 bg-[#00FF41]" />
            </div>
          </div>

          <div>
            <div className="font-orbitron font-black text-base tracking-[0.14em] text-white flex items-center gap-1.5 leading-none">
              <span>THE</span>
              <span className="text-[#FF9933]">CYBER</span>
              <span className="text-[#00FF41]">INDIA</span>
              <span className="text-sm">🇮🇳</span>
            </div>
            <div className="font-mono text-[9px] tracking-[0.22em] text-[#00F5FF]/60 mt-1 uppercase">
              CYBER INTELLIGENCE PLATFORM
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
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
                  className="font-mono text-xs tracking-[0.15em] text-[#F0F6FC]/75 hover:text-[#00F5FF] flex items-center gap-1.5 transition-colors cursor-pointer py-1"
                  onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                >
                  <span>{item.label}</span>
                  <span className="text-[9px] text-[#00F5FF]/70 transition-transform duration-200">
                    {activeDropdown === item.label ? '▲' : '▼'}
                  </span>
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="font-mono text-xs tracking-[0.15em] text-[#F0F6FC]/75 hover:text-[#00F5FF] transition-colors py-1 block"
                >
                  {item.label}
                </Link>
              )}

              {/* Submenu Dropdown */}
              {item.subItems && activeDropdown === item.label && (
                <div
                  className="absolute top-full left-0 w-64 bg-[#040810]/98 border border-[rgba(0,245,255,0.25)] rounded-lg p-2 shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-2xl animate-fade-in"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="font-mono text-[9px] text-[#00F5FF]/50 px-3 py-1.5 border-b border-[rgba(0,245,255,0.1)] mb-1 uppercase tracking-widest">
                    // {item.label} DIRECTORY
                  </div>
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center justify-between px-3 py-2 rounded font-sans text-xs text-[#F0F6FC]/85 hover:text-white hover:bg-[rgba(0,245,255,0.08)] transition-all group/item"
                    >
                      <span className="group-hover/item:text-[#00F5FF] transition-colors">
                        {sub.label}
                      </span>
                      {sub.badge && (
                        <span
                          className={`font-mono text-[8px] px-1.5 py-0.5 rounded border ${
                            sub.badge === 'LIVE TOOL'
                              ? 'border-[#00FF41]/40 text-[#00FF41] bg-[#00FF41]/10'
                              : 'border-[rgba(0,245,255,0.3)] text-[#00F5FF] bg-[rgba(0,245,255,0.06)]'
                          }`}
                        >
                          {sub.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Quick Contact Button */}
          <Link
            href="/contact"
            className="btn-cyber-primary py-2 px-5 text-[11px] rounded"
          >
            [ SECURE DESK ]
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded border border-[rgba(0,245,255,0.3)] bg-[#040810] text-[#00F5FF] font-mono text-sm focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕ CLOSE' : '☰ MENU'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#020408]/98 border-b border-[rgba(0,245,255,0.2)] px-6 py-6 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[rgba(0,245,255,0.08)] pb-3">
                {item.subItems ? (
                  <div>
                    <div className="font-orbitron font-bold text-xs text-[#00F5FF] tracking-wider mb-2">
                      {item.label}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 pl-3">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-1.5 text-xs text-[#F0F6FC]/80 hover:text-[#00F5FF]"
                        >
                          <span>{sub.label}</span>
                          {sub.badge && (
                            <span className="font-mono text-[8px] text-[#00FF41]">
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
                    className="font-orbitron text-xs tracking-wider text-[#F0F6FC] hover:text-[#00F5FF] block py-1"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-cyber-primary w-full text-center py-3 text-xs mt-2"
            >
              [ ESTABLISH SECURE CONTACT ]
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
