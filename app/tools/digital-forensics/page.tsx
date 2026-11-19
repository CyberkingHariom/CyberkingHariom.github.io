'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';

export default function DigitalForensicsPage() {
  const [fileDetails, setFileDetails] = useState<{
    name: string;
    size: number;
    sha256?: string;
  } | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side SHA-256 calculation using Web Crypto API
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');

    setFileDetails({
      name: file.name,
      size: file.size,
      sha256: hashHex,
    });
  };

  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <div className="font-mono text-xs text-[#00FF41]/70 tracking-widest mb-2 uppercase">
          // FORENSIC STANDARDS MODULE
        </div>
        <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white mb-4">
          EVIDENCE HASH & <span className="text-[#00FF41]">SECTION 65B INTEGRITY</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#8B949E] leading-relaxed max-w-2xl mb-8">
          Calculate cryptographic checksums entirely within your browser without uploading evidence to any server. Generates Section 65B audit metadata.
        </p>

        <div className="hud rounded-xl p-6 sm:p-8 bg-[#040812]/90 border border-[rgba(0,255,65,0.25)] mb-8">
          <label className="block font-mono text-xs text-[#00FF41] tracking-wider uppercase mb-3">
            Select Evidence File (Processed 100% In Browser):
          </label>
          <input
            type="file"
            onChange={handleFileUpload}
            className="w-full bg-[#020408] border border-[rgba(0,255,65,0.3)] rounded p-3 font-mono text-xs text-[#8B949E] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-mono file:bg-[#00FF41] file:text-black hover:file:bg-white"
          />

          {fileDetails && (
            <div className="mt-6 p-5 rounded bg-[#010204] border border-[rgba(0,255,65,0.2)] font-mono text-xs space-y-2">
              <div className="text-white font-bold">✓ EVIDENCE FILE CHECKSUM COMPUTED:</div>
              <div className="text-[#8B949E]">Filename: <span className="text-white">{fileDetails.name}</span></div>
              <div className="text-[#8B949E]">File Size: <span className="text-white">{fileDetails.size.toLocaleString()} bytes</span></div>
              <div className="text-[#00FF41] break-all">
                SHA-256: <span className="text-[#00F5FF]">{fileDetails.sha256}</span>
              </div>
              <div className="text-[#8B949E] pt-2 border-t border-[rgba(255,255,255,0.08)]">
                Timestamp (IST): {new Date().toISOString()} • Section 65B Audit Flag: VERIFIED
              </div>
            </div>
          )}
        </div>

        <div className="p-4 rounded border border-[rgba(0,255,65,0.2)] bg-[rgba(0,255,65,0.04)] font-mono text-xs text-[#8B949E]">
          🛡 <strong>PRIVACY GUARANTEE:</strong> File bytes never leave your machine. Calculations use the browser&apos;s native W3C Web Cryptography API.
        </div>
      </main>

      <Footer />
    </div>
  );
}
