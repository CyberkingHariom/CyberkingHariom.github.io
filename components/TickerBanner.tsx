'use client';

const ITEMS = [
  '🇮🇳 JAI HIND',
  '⚡ CYBER DEFENSE OPERATIONS: ACTIVE',
  '🔍 OSINT RECONNAISSANCE: ONLINE',
  '🛡️ PROTECTING INDIA THROUGH CYBER INTELLIGENCE',
  '📊 CDR & IPDR FORENSICS: READY',
  '🟢 SOVEREIGN SYSTEM STATUS: OPERATIONAL',
];

export default function TickerBanner() {
  const text = ITEMS.join('      ◈      ');
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#05080E]/95 border-t border-[rgba(255,255,255,0.1)] py-2.5 overflow-hidden backdrop-blur-md">
      <div
        className="flex items-center whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-[#94A3B8]"
        style={{
          animation: 'ticker-scroll 50s linear infinite',
        }}
      >
        <span className="pr-12">{text}      ◈      </span>
        <span className="pr-12">{text}      ◈      </span>
      </div>
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
