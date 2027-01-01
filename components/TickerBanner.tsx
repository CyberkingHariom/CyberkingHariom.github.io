'use client';

const ITEMS = [
  '🇮🇳 JAI HIND',
  '⚡ CYBER DEFENSE OPERATIONS: ACTIVE',
  '🔍 OSINT RECONNAISSANCE: ONLINE',
  '🛡️ SECURING INDIAN CYBERSPACE THROUGH INTELLIGENCE',
  '📊 CDR & IPDR CELL FORENSICS: READY',
  '🟢 SOVEREIGN STATUS: VIGILANT',
];

export default function TickerBanner() {
  const text = ITEMS.join('      ◈      ');
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#04070A]/95 border-t border-[#00D4FF]/20 py-2.5 overflow-hidden backdrop-blur-md">
      <div
        className="flex items-center whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-[#C3D3DC]"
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
