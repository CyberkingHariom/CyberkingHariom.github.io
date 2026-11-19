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
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        if (typed.length > 0) {
          setTyped(currentRole.slice(0, typed.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, isDeleting ? 25 : 55);

    return () => clearTimeout(timeout);
  }, [typed, isDeleting, roleIdx]);

  // Video Autoplay safety
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback gracefully to poster image if browser blocks autoplay
        setVideoError(true);
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      {/* Corner HUD Brackets */}
      <div className="absolute top-24 left-6 w-12 h-12 border-t-2 border-l-2 border-[#00F5FF]/40 pointer-events-none hidden md:block" />
      <div className="absolute top-24 right-6 w-12 h-12 border-t-2 border-r-2 border-[#00F5FF]/40 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 left-6 w-12 h-12 border-b-2 border-l-2 border-[#00F5FF]/40 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-6 w-12 h-12 border-b-2 border-r-2 border-[#00F5FF]/40 pointer-events-none hidden md:block" />

      {/* Top Status Readout */}
      <div className="absolute top-24 right-8 text-right font-mono text-[10px] tracking-widest text-[#00F5FF]/40 hidden lg:block leading-relaxed">
        <div>SYS_TIME: <span className="text-[#00F5FF]">{sysTime}</span></div>
        <div>NODE: <span className="text-white">TCI-BHARAT-001</span></div>
        <div>ENCRYPTION: <span className="text-[#00FF41]">AES-256 GCM [ACTIVE]</span></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ══════════ LEFT COLUMN: BRAND & VALUE PROPOSITION ══════════ */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-20">
          {/* Tactical Verification Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-widest border border-[rgba(0,255,65,0.35)] bg-[rgba(0,255,65,0.06)] text-[#00FF41] mb-6 shadow-[0_0_15px_rgba(0,255,65,0.15)]">
            <span className="w-2 h-2 rounded-full bg-[#00FF41] animate-ping" />
            <span>AUTHENTIC SOVEREIGN CYBER DEFENSE INITIATIVE</span>
          </div>

          {/* Three-Color Typography Brand Title */}
          <h1 className="font-orbitron font-black text-4xl sm:text-6xl lg:text-7xl tracking-wider leading-[1.08] mb-4">
            <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">THE </span>
            <span className="text-[#FF9933] drop-shadow-[0_0_25px_rgba(255,153,51,0.5)]">CYBER </span>
            <span className="text-[#00FF41] drop-shadow-[0_0_25px_rgba(0,255,65,0.5)]">INDIA </span>
            <span className="text-3xl sm:text-5xl lg:text-6xl align-middle">🇮🇳</span>
          </h1>

          {/* Platform Identity */}
          <div className="font-orbitron font-bold text-lg sm:text-2xl text-[#00F5FF] tracking-[0.16em] mb-3 uppercase">
            INDIA'S CYBER INTELLIGENCE PLATFORM
          </div>

          {/* Tri-Pillar Tagline */}
          <div className="flex items-center gap-3 font-mono text-sm sm:text-base tracking-[0.25em] text-[#FF9933] mb-6 font-semibold">
            <span>LEARN</span>
            <span className="text-white/40">•</span>
            <span>INVESTIGATE</span>
            <span className="text-white/40">•</span>
            <span className="text-[#00FF41]">PROTECT</span>
          </div>

          {/* Mission Description */}
          <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-2xl mb-6">
            Pioneering autonomous intelligence, CDR/IPDR telecom analytics, digital forensics, and proactive defense engineering to secure Indian cyberspace. Founded by <strong className="text-white font-semibold">Hariom Singh</strong>.
          </p>

          {/* Animated Active Role Readout */}
          <div className="font-mono text-xs sm:text-sm tracking-wider text-[#00F5FF] mb-8 bg-[#040812]/80 border border-[rgba(0,245,255,0.2)] px-4 py-2.5 rounded-lg w-full max-w-xl flex items-center gap-2">
            <span className="text-[#FF9933]">{'>'} ACTIVE_OPERATIONS:</span>
            <span className="text-white">{typed}</span>
            <span className="text-[#00F5FF] animate-pulse">█</span>
          </div>

          {/* Two Primary Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <Link
              href="/#services"
              className="btn-cyber-primary text-xs sm:text-sm tracking-widest py-3.5 px-8 rounded font-mono font-bold"
            >
              [ EXPLORE SERVICES ]
            </Link>

            <Link
              href="/#tools"
              className="btn-cyber-secondary text-xs sm:text-sm tracking-widest py-3.5 px-8 rounded font-mono font-bold"
            >
              [ EXPLORE TOOLS ]
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 pt-6 border-t border-[rgba(0,245,255,0.12)] w-full max-w-xl">
            <div>
              <div className="font-orbitron font-black text-xl sm:text-2xl text-[#00F5FF]">100%</div>
              <div className="font-mono text-[9px] sm:text-[10px] text-[#8B949E] tracking-wider mt-0.5">STANDALONE PRIVACY</div>
            </div>
            <div>
              <div className="font-orbitron font-black text-xl sm:text-2xl text-[#FF9933]">2+</div>
              <div className="font-mono text-[9px] sm:text-[10px] text-[#8B949E] tracking-wider mt-0.5">FORENSIC CORE ENGINES</div>
            </div>
            <div>
              <div className="font-orbitron font-black text-xl sm:text-2xl text-[#00FF41]">SEC 65B</div>
              <div className="font-mono text-[9px] sm:text-[10px] text-[#8B949E] tracking-wider mt-0.5">LEGAL ADMISSIBLE</div>
            </div>
          </div>
        </div>

        {/* ══════════ RIGHT COLUMN: ANONYMOUS CYBER WARRIOR HERO ══════════ */}
        <div className="lg:col-span-5 flex justify-center items-center relative z-20">
          <div className="hero-warrior-wrapper">
            {/* Ambient Electric Cyan & Emerald Glow Pod */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-[#00F5FF]/15 via-[#FF9933]/10 to-[#00FF41]/15 blur-2xl pointer-events-none" />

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
                className="hero-warrior-video transition-opacity duration-700"
                style={{ opacity: videoLoaded ? 1 : 0.9 }}
                aria-label="The Cyber India Anonymous Cyber Warrior character"
              />
            ) : (
              /* Fallback static poster image if video playback fails */
              <img
                src="/media/cyber_warrior_poster.jpg"
                alt="The Cyber India Anonymous Cyber Warrior"
                className="hero-warrior-video"
              />
            )}

            {/* Character Info Overlay Badges */}
            <div className="absolute top-4 left-4 font-mono text-[9px] tracking-wider bg-[#020408]/85 border border-[#00F5FF]/30 text-[#00F5FF] px-2.5 py-1 rounded backdrop-blur-md">
              STATUS: VIGILANT
            </div>

            <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-wider bg-[#020408]/85 border border-[#00FF41]/30 text-[#00FF41] px-2.5 py-1 rounded backdrop-blur-md flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] animate-ping" />
              <span>THE CYBER INDIA</span>
            </div>

            {/* Future Three.js 3D GLB Integration Hook Placeholder */}
            <div id="threejs-warrior-canvas" className="hidden" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
