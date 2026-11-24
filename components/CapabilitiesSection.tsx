'use client';

import { useEffect, useRef, useState } from 'react';
import { useSiteConfig } from './siteConfig';

function SkillBar({
  name,
  val,
  color,
  animate,
}: {
  name: string;
  val: number;
  color: string;
  animate: boolean;
}) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5 font-mono text-xs">
        <span className="text-[#F1F5F9] tracking-wide font-medium">{name}</span>
        <span className="font-orbitron font-bold" style={{ color }}>
          {val}%
        </span>
      </div>
      <div className="h-2 w-full bg-[#07111F] rounded-full overflow-hidden border border-white/[0.08]">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animate ? `${val}%` : '0%',
            background: color === '#FF9933'
              ? 'linear-gradient(90deg, #FF9933 0%, #FFB366 100%)'
              : color === '#138808' || color === '#00FF41'
                ? 'linear-gradient(90deg, #138808 0%, #4ADE80 100%)'
                : 'linear-gradient(90deg, #2563EB 0%, #38BDF8 100%)',
            boxShadow: `0 0 10px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

export default function CapabilitiesSection() {
  const { config } = useSiteConfig();
  const matrix = config.capabilities;

  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setAnimate(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="capabilities" ref={ref} className="relative py-28 px-4 sm:px-6 lg:px-8 z-10 bg-[#0B1728]/80">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="font-mono text-xs tracking-[0.25em] text-[#38BDF8] uppercase font-bold">
            // 04 — OPERATIONAL PROFICIENCY & CAPABILITIES
          </div>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wider">
            SKILL & CAPABILITY <span className="text-[#38BDF8]">MATRIX</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed pt-1">
            Verified technical competencies across cybercrime investigations, open-source intelligence, telecom analytics, and forensic data preservation.
          </p>
        </div>

        {/* Matrix Grid with Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {matrix.map((cat) => (
            <div
              key={cat.id}
              className="card-cyber p-7 sm:p-9 flex flex-col justify-between hover:border-[#38BDF8]/50"
            >
              {/* Category Header */}
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.08]">
                  <div
                    className="w-2.5 h-6 rounded-full"
                    style={{ background: cat.accentColor, boxShadow: `0 0 10px ${cat.accentColor}` }}
                  />
                  <h3 className="font-orbitron font-bold text-sm sm:text-base text-white tracking-wider">
                    {cat.cat}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {cat.items.map((item) => (
                    <SkillBar
                      key={item.name}
                      name={item.name}
                      val={item.val}
                      color={cat.accentColor}
                      animate={animate}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
