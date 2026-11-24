'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSiteConfig } from './siteConfig';

export default function Navbar() {
  const { config } = useSiteConfig();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 220);
  };

  const navItems = config.navigation.filter((item) => item.enabled);

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07111F]/90 backdrop-blur-xl border-b border-[#38BDF8]/20 shadow-[0_12px_36px_rgba(7,17,31,0.9)]'
          : 'bg-[#07111F]/60 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Title with Official TCI Artwork */}
        <Link
          href="/"
          className="flex items-center gap-3.5 group text-decoration-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          aria-label="THE CYBER INDIA - Home"
        >
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#38BDF8]/40 bg-[#0B1728] shadow-[0_0_15px_rgba(56,189,248,0.2)] group-hover:border-[#38BDF8] group-hover:shadow-[0_0_22px_rgba(56,189,248,0.45)] transition-all flex items-center justify-center">
            <img
              src={config.settings.logoUrl || '/profile.jpg'}
              alt="THE CYBER INDIA Emblem"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-1 flex">
              <span className="w-1/3 bg-[#FF9933]" />
              <span className="w-1/3 bg-white" />
              <span className="w-1/3 bg-[#138808]" />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="font-orbitron font-black text-base sm:text-lg tracking-[0.14em] text-white flex items-center gap-1.5 leading-tight group-hover:text-[#F1F5F9]">
              <span>THE</span>
              <span className="text-[#38BDF8] group-hover:text-white transition-colors">CYBER</span>
              <span className="text-white">INDIA</span>
              <span className="text-sm">🇮🇳</span>
            </div>
            <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.24em] text-[#8B9BB0] mt-0.5 uppercase font-medium">
              CYBER INTELLIGENCE PLATFORM
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {navItems.map((item) => {
            const hasSub = item.subItems && item.subItems.length > 0;
            const active = isActive(item.href);
            const isContact = item.label === 'CONTACT';

            if (isContact) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="relative group px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase border border-[#38BDF8]/40 bg-[#101D30]/90 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#07111F] hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all duration-200"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] group-hover:bg-[#07111F] transition-colors" />
                    <span>CONTACT</span>
                  </span>
                </Link>
              );
            }

            return (
              <div
                key={item.id}
                className="relative py-2"
                onMouseEnter={() => hasSub && handleMouseEnter(item.label)}
                onMouseLeave={hasSub ? handleMouseLeave : undefined}
              >
                {hasSub ? (
                  <button
                    type="button"
                    aria-expanded={activeDropdown === item.label}
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    className={`font-mono text-xs tracking-[0.14em] flex items-center gap-1.5 py-1 transition-colors cursor-pointer font-semibold ${
                      active || activeDropdown === item.label
                        ? 'text-[#38BDF8]'
                        : 'text-[#B8C4D6] hover:text-[#38BDF8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[8px] text-[#38BDF8] transition-transform duration-200 ${
                        activeDropdown === item.label ? 'rotate-180' : 'rotate-0'
                      }`}
                    >
                      ▼
                    </span>
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`relative font-mono text-xs tracking-[0.14em] py-1 transition-colors font-semibold block ${
                      active ? 'text-[#38BDF8]' : 'text-[#B8C4D6] hover:text-[#38BDF8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                    )}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {hasSub && activeDropdown === item.label && (
                  <div
                    className="absolute top-full left-0 w-72 bg-[#0B1728]/98 border border-[#38BDF8]/25 rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(7,17,31,0.95)] backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="font-mono text-[10px] text-[#8B9BB0] px-3 py-2 border-b border-white/[0.08] mb-1.5 uppercase tracking-widest font-semibold flex items-center justify-between">
                      <span>// {item.label} CATALOG</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-ping" />
                    </div>
                    <div className="space-y-1">
                      {item.subItems?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-sans text-xs text-[#F1F5F9] hover:text-[#38BDF8] hover:bg-[#14243A] transition-all group/sub"
                        >
                          <span className="font-medium group-hover/sub:translate-x-0.5 transition-transform">
                            {sub.label}
                          </span>
                          {sub.badge && (
                            <span
                              className={`font-mono text-[9px] px-2 py-0.5 rounded-full border ${
                                sub.badge === 'LIVE TOOL'
                                  ? 'border-[#138808]/50 text-[#4ADE80] bg-[#138808]/15'
                                  : sub.badge === 'SECURE'
                                    ? 'border-[#38BDF8]/50 text-[#38BDF8] bg-[#38BDF8]/15'
                                    : 'border-[#FF9933]/50 text-[#FF9933] bg-[#FF9933]/15'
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
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-[#38BDF8]/30 bg-[#0B1728] text-[#F1F5F9] hover:text-[#38BDF8] hover:border-[#38BDF8] transition-all focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <span className="font-mono text-xs font-bold px-1 text-[#38BDF8]">✕ CLOSE</span>
            ) : (
              <span className="font-mono text-xs font-bold px-1">☰ MENU</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07111F]/98 border-b border-[#38BDF8]/25 px-6 py-6 max-h-[85vh] overflow-y-auto backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <div key={item.id} className="border-b border-white/[0.06] pb-3">
                {item.subItems && item.subItems.length > 0 ? (
                  <div>
                    <div className="font-orbitron font-bold text-xs text-[#38BDF8] tracking-widest mb-2.5 uppercase flex items-center justify-between">
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#8B9BB0]">[{item.subItems.length}]</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 pl-3">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-1.5 text-xs text-[#B8C4D6] hover:text-[#38BDF8] transition-colors"
                        >
                          <span>{sub.label}</span>
                          {sub.badge && (
                            <span className="font-mono text-[9px] text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded-full border border-[#38BDF8]/30">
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
                    className={`font-orbitron text-xs tracking-wider block py-1 font-semibold transition-colors ${
                      isActive(item.href) ? 'text-[#38BDF8]' : 'text-[#F1F5F9] hover:text-[#38BDF8]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-electric w-full text-center py-3.5 text-xs font-mono tracking-wider font-bold mt-2"
            >
              [ ESTABLISH SECURE CONTACT ]
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
