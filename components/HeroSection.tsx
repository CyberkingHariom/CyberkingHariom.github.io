'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

const ROLES = [
  'CYBERCRIME INVESTIGATION & FORENSICS',
  'TELECOM CDR & IPDR CELL ANALYSIS',
  'OSINT & RECONNAISSANCE INTELLIGENCE',
  'STUN PROTOCOL REAL IP DETECTION',
  'DEFENSE CYBERSECURITY RESEARCH',
];

export default function HeroSection() {
  const [typed, setTyped] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [sysTime, setSysTime] = useState('');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  // Typewriter effect
  useEffect(() => {
    const currentRole = ROLES[roleIdx];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typed.length < currentRole.length) {
          setTyped(currentRole.slice(0, typed.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        if (typed.length > 0) {
          setTyped(currentRole.slice(0, typed.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, isDeleting ? 25 : 60);

    return () => clearTimeout(timeout);
  }, [typed, isDeleting, roleIdx]);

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
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-24 px-6 sm:px-8 lg:px-12 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* ══════════ LEFT COLUMN: BRAND & VALUE PROPOSITION ══════════ */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-20 space-y-6">
          {/* Tactical Verification Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full font-mono text-xs tracking-widest border border-[rgba(0,255,65,0.35)] bg-[rgba(0,255,65,0.08)] text-[#00FF41] shadow-[0_0_20px_rgba(0,255,65,0.15)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FF41] animate-ping" />
            <span className="font-semibold">AUTHENTIC SOVEREIGN CYBER DEFENSE INITIATIVE</span>
          </div>

          {/* Three-Color Typography Brand Title */}
          <h1 className="font-orbitron font-black text-4xl sm:text-6xl lg:text-7xl tracking-wider leading-[1.12]">
            <span className="text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">THE </span>
            <span className="text-[#FF9933] drop-shadow-[0_0_30px_rgba(255,153,51,0.5)]">CYBER </span>
            <span className="text-[#00FF41] drop-shadow-[0_0_30px_rgba(0,255,65,0.5)]">INDIA </span>
            <span className="text-3xl sm:text-5xl lg:text-6xl align-middle">🇮🇳</span>
          </h1>

          {/* Platform Identity */}
          <div className="font-orbitron font-bold text-lg sm:text-2xl text-white tracking-[0.18em] uppercase pt-1">
            INDIA&apos;S CYBER INTELLIGENCE PLATFORM
          </div>

          {/* Tri-Pillar Tagline with Generous Spacing */}
          <div className="flex items-center gap-6 font-mono text-sm sm:text-base tracking-[0.3em] font-bold py-1">
            <span className="text-[#FF9933]">LEARN</span>
            <span className="text-white/30">•</span>
            <span className="text-white">INVESTIGATE</span>
            <span className="text-white/30">•</span>
            <span className="text-[#00FF41]">PROTECT</span>
          </div>

          {/* Mission Description */}
          <p className="font-sans text-sm sm:text-base text-[#94A3B8] leading-[1.8] max-w-2xl">
            Pioneering autonomous intelligence, CDR/IPDR telecom analytics, digital forensics, and proactive defense engineering to secure Indian cyberspace. Founded by <strong className="text-white font-semibold">Hariom Singh</strong>.
          </p>

          {/* Animated Active Role Readout */}
          <div className="font-mono text-xs sm:text-sm tracking-wider text-white bg-[#0C121E]/90 border border-[rgba(255,255,255,0.14)] px-5 py-3.5 rounded-xl w-full max-w-xl flex items-center gap-3 shadow-lg">
            <span className="text-[#FF9933] font-bold">{'>'} ACTIVE_OPERATIONS:</span>
            <span className="text-white font-medium">{typed}</span>
            <span className="text-[#FF9933] animate-pulse">█</span>
          </div>

          {/* Two Primary Action Buttons */}
          <div className="flex flex-wrap gap-5 items-center pt-2">
            <Link
              href="/#services"
              className="btn-tci-saffron"
            >
              [ EXPLORE SERVICES ]
            </Link>

            <Link
              href="/#tools"
              className="btn-tci-green"
            >
              [ EXPLORE TOOLS ]
            </Link>
          </div>

          {/* Quick Metrics Bar with Generous Spacing */}
          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-8 border-t border-[rgba(255,255,255,0.1)] w-full max-w-xl">
            <div className="glass-card-luxury p-4 text-center">
              <div className="font-orbitron font-black text-xl sm:text-2xl text-white">100%</div>
              <div className="font-mono text-[10px] text-[#94A3B8] tracking-widest mt-1">CLIENT PRIVACY</div>
            </div>
            <div className="glass-card-luxury p-4 text-center">
              <div className="font-orbitron font-black text-xl sm:text-2xl text-[#FF9933]">2+</div>
              <div className="font-mono text-[10px] text-[#94A3B8] tracking-widest mt-1">FORENSIC ENGINES</div>
            </div>
            <div className="glass-card-luxury p-4 text-center">
              <div className="font-orbitron font-black text-xl sm:text-2xl text-[#00FF41]">SEC 65B</div>
              <div className="font-mono text-[10px] text-[#94A3B8] tracking-widest mt-1">LEGAL ADMISSIBLE</div>
            </div>
          </div>
        </div>

        {/* ══════════ RIGHT COLUMN: ANONYMOUS CYBER WARRIOR HERO ══════════ */}
        <div className="lg:col-span-5 flex justify-center items-center relative z-20">
          <div className="hero-video-box">
            {/* Video Character Element with Fallback */}
            {!videoError ? (
              <video
                ref={videoRef}
                src="/media/cyber_warrior.mp4"
                poster="/media/cyber_warrior_poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={() => setVideoLoaded(true)}
                onError={() => setVideoError(true)}
                className="hero-video-element transition-opacity duration-700"
                style={{ opacity: videoLoaded ? 1 : 0.9 }}
                aria-label="The Cyber India Anonymous Cyber Warrior character"
              />
            ) : (
              <img
                src="/media/cyber_warrior_poster.jpg"
                alt="The Cyber India Anonymous Cyber Warrior"
                className="hero-video-element"
              />
            )}

            {/* Character Info Overlay Badges */}
            <div className="absolute top-5 left-5 font-mono text-[10px] tracking-widest bg-[#05080E]/90 border border-[rgba(255,255,255,0.2)] text-white px-3.5 py-1.5 rounded-full backdrop-blur-md">
              STATUS: VIGILANT
            </div>

            <div className="absolute bottom-5 right-5 font-mono text-[10px] tracking-widest bg-[#05080E]/90 border border-[#00FF41]/40 text-[#00FF41] px-3.5 py-1.5 rounded-full backdrop-blur-md flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF41] animate-ping" />
              <span className="font-semibold">THE CYBER INDIA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
