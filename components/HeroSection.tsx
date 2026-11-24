'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useSiteConfig } from './siteConfig';

export default function HeroSection() {
  const { config } = useSiteConfig();
  const hero = config.hero;

  const [typed, setTyped] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [sysTime, setSysTime] = useState('');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const operations = hero.activeOperations && hero.activeOperations.length > 0
    ? hero.activeOperations
    : ['TELECOM CDR & IPDR CELL ANALYSIS'];

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setSysTime(
        now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-US', { hour12: false }) + ' IST'
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Typewriter effect for active operations
  useEffect(() => {
    const currentRole = operations[roleIdx % operations.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typed.length < currentRole.length) {
          setTyped(currentRole.slice(0, typed.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2800);
        }
      } else {
        if (typed.length > 0) {
          setTyped(currentRole.slice(0, typed.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % operations.length);
        }
      }
    }, isDeleting ? 25 : 55);

    return () => clearTimeout(timeout);
  }, [typed, isDeleting, roleIdx, operations]);

  // Video Autoplay safety
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setVideoError(true);
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* ══════════ LEFT COLUMN: BRAND & VALUE PROPOSITION ══════════ */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-20 space-y-6">
          {/* Tactical Verification Badge & Clock */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs tracking-wider border border-[#38BDF8]/40 bg-[#101D30]/90 text-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
              <span className="font-semibold uppercase">{hero.badge || "INDIA'S CYBER INTELLIGENCE PLATFORM"}</span>
            </div>

            {sysTime && (
              <div className="font-mono text-[11px] tracking-wider text-[#8B9BB0] px-3 py-1 rounded-full bg-[#0B1728] border border-white/[0.08]">
                ⏱ {sysTime}
              </div>
            )}
          </div>

          {/* Top Brand Artwork & Title Lockup */}
          <div className="flex items-center gap-4 pt-1">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#38BDF8]/50 shadow-[0_0_25px_rgba(56,189,248,0.35)] shrink-0 bg-[#0B1728]">
              <img
                src={config.settings.logoUrl || '/profile.jpg'}
                alt="THE CYBER INDIA Official Brand"
                className="w-full h-full object-cover"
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

            <div>
              <h1 className="font-orbitron font-black text-3xl sm:text-5xl lg:text-6xl tracking-wide leading-[1.1] text-white">
                <span>{hero.headingPrefix || 'THE '}</span>
                <span className="text-[#38BDF8] drop-shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                  {hero.headingHighlight1 || 'CYBER '}
                </span>
                <span className="text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
                  {hero.headingHighlight2 || 'INDIA'}
                </span>
                <span className="text-2xl sm:text-4xl align-middle ml-2">🇮🇳</span>
              </h1>
              <div className="font-orbitron font-bold text-xs sm:text-sm text-[#FF9933] tracking-[0.2em] uppercase mt-1">
                INDIA&apos;S CYBER INTELLIGENCE PLATFORM
              </div>
            </div>
          </div>

          {/* Tri-Pillar Tagline */}
          <div className="flex items-center gap-4 font-mono text-xs sm:text-sm tracking-[0.25em] font-bold py-0.5">
            <span className="text-[#FF9933]">LEARN</span>
            <span className="text-white/30">•</span>
            <span className="text-white">INVESTIGATE</span>
            <span className="text-white/30">•</span>
            <span className="text-[#138808]">PROTECT</span>
          </div>

          {/* Mission Description with Founder Credit */}
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-[1.8] max-w-2xl">
            {hero.description || (
              <>
                Pioneering autonomous intelligence, CDR/IPDR telecom analytics, digital forensics, and proactive defense engineering to secure Indian cyberspace. Founded by{' '}
                <strong className="text-white font-semibold">{hero.founder || 'Hariom Singh'}</strong>.
              </>
            )}
          </p>

          {/* Live Operations Readout */}
          <div className="font-mono text-xs sm:text-sm tracking-wider text-[#F1F5F9] bg-[#101D30]/95 border border-[#38BDF8]/30 px-5 py-3.5 rounded-xl w-full max-w-xl flex items-center gap-3 shadow-lg backdrop-blur-md">
            <span className="text-[#38BDF8] font-bold whitespace-nowrap">{'>'} ACTIVE_OPERATIONS:</span>
            <span className="text-[#F1F5F9] font-medium overflow-hidden text-ellipsis whitespace-nowrap">{typed}</span>
            <span className="text-[#38BDF8] animate-pulse">█</span>
          </div>

          {/* Two Primary Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center pt-2">
            <Link
              href={hero.primaryCtaLink || '/#services'}
              className="btn-electric"
            >
              [ {hero.primaryCtaText || 'EXPLORE SERVICES'} ]
            </Link>

            <Link
              href={hero.secondaryCtaLink || '/#tools'}
              className="btn-outline hover:border-[#38BDF8]"
            >
              [ {hero.secondaryCtaText || 'EXPLORE TOOLS'} ]
            </Link>
          </div>

          {/* Verified Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] w-full max-w-xl">
            {hero.stats.map((st, i) => (
              <div
                key={i}
                className="card-cyber p-4 text-center"
              >
                <div
                  className="font-orbitron font-black text-xl sm:text-2xl"
                  style={{ color: st.color || '#38BDF8' }}
                >
                  {st.value}
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] text-[#8B9BB0] tracking-widest mt-1 uppercase font-semibold">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════ RIGHT COLUMN: ANONYMOUS CYBER WARRIOR HERO ══════════ */}
        <div className="lg:col-span-5 flex justify-center items-center relative z-20">
          <div className="hero-video-box">
            {!videoError ? (
              <video
                ref={videoRef}
                src={hero.videoUrl || '/media/cyber_warrior.mp4'}
                poster={hero.videoPoster || '/media/cyber_warrior_poster.jpg'}
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={() => setVideoLoaded(true)}
                onError={() => setVideoError(true)}
                className="hero-video-element transition-opacity duration-700"
                style={{ opacity: videoLoaded ? 1 : 0.95 }}
                aria-label="THE CYBER INDIA Cyber Warrior"
              />
            ) : (
              <img
                src={hero.videoPoster || '/media/cyber_warrior_poster.jpg'}
                alt="THE CYBER INDIA Cyber Warrior"
                className="hero-video-element"
              />
            )}

            {/* Overlay Badges */}
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest bg-[#07111F]/90 border border-[#38BDF8]/40 text-[#38BDF8] px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-ping" />
              <span>{hero.statusBadge || 'STATUS: VIGILANT'}</span>
            </div>

            <div className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest bg-[#07111F]/90 border border-white/[0.15] text-[#F1F5F9] px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#138808]" />
              <span className="font-semibold">THE CYBER INDIA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
