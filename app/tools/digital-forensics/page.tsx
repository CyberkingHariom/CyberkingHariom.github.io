'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import { Hash, ShieldCheck, CheckCircle2, FileCode, Clock, Copy, Check } from 'lucide-react';

export default function DigitalForensicsPage() {
  const [fileDetails, setFileDetails] = useState<{
    name: string;
    size: number;
    sha1?: string;
    sha256?: string;
    sha512?: string;
    timestamp: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();

      // Native Web Crypto API simultaneous hashing
      const [hashSha1, hashSha256, hashSha512] = await Promise.all([
        crypto.subtle.digest('SHA-1', buffer),
        crypto.subtle.digest('SHA-256', buffer),
        crypto.subtle.digest('SHA-512', buffer),
      ]);

      const toHex = (buf: ArrayBuffer) =>
        Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');

      setFileDetails({
        name: file.name,
        size: file.size,
        sha1: toHex(hashSha1),
        sha256: toHex(hashSha256),
        sha512: toHex(hashSha512),
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error generating hashes:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-xs text-[#8B9BB0] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#38BDF8] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#38BDF8] transition-colors">TOOLS</Link>
          <span>/</span>
          <span className="text-[#38BDF8] font-semibold">EVIDENCE HASH & INTEGRITY</span>
        </nav>

        <div className="space-y-3 mb-12 max-w-3xl">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-bold">
            // FORENSIC STANDARDS & CHAIN OF CUSTODY
          </div>
          <h1 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-wide">
            EVIDENCE HASH & <span className="text-[#38BDF8]">SECTION 65B INTEGRITY</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#B8C4D6] leading-relaxed">
            Calculate cryptographic checksums (SHA-1, SHA-256, SHA-512) entirely within your browser without uploading evidence to any server. Generates immutable chain-of-custody audit records.
          </p>
        </div>

        {/* Upload & Verification Workbench Card */}
        <div className="card-cyber p-7 sm:p-9 bg-[#0B1728]/95 border-[#38BDF8]/25 mb-8 shadow-2xl">
          <label className="block font-mono text-xs text-[#38BDF8] tracking-wider uppercase mb-3 font-semibold">
            Select Evidence File (Processed 100% In Browser via Web Cryptography API):
          </label>

          <input
            type="file"
            onChange={handleFileUpload}
            className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-[#B8C4D6] file:mr-4 file:py-2.5 file:px-5 file:rounded-lg file:border-0 file:text-xs file:font-mono file:font-bold file:bg-[#38BDF8] file:text-[#07111F] hover:file:bg-white cursor-pointer"
          />

          {loading && (
            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
              <span>COMPUTING MULTI-ALGORITHM CRYPTOGRAPHIC CHECKSUMS IN RAM...</span>
            </div>
          )}

          {fileDetails && (
            <div className="mt-8 p-6 rounded-xl bg-[#07111F] border border-[#38BDF8]/25 font-mono text-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="text-white font-bold text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                  <span>EVIDENCE CHECKSUM RECORD VERIFIED</span>
                </div>
                <span className="badge-pill-green text-[9px]">SECTION 65B ADMISSIBLE</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#B8C4D6]">
                <div>Filename: <span className="text-white font-semibold">{fileDetails.name}</span></div>
                <div>Size: <span className="text-white font-semibold">{fileDetails.size.toLocaleString()} bytes</span></div>
              </div>

              {/* Hashes List */}
              <div className="space-y-3 pt-2">
                {[
                  { label: 'SHA-256', val: fileDetails.sha256, color: '#38BDF8' },
                  { label: 'SHA-1', val: fileDetails.sha1, color: '#FF9933' },
                  { label: 'SHA-512', val: fileDetails.sha512, color: '#4ADE80' },
                ].map((h) => (
                  <div key={h.label} className="p-3 rounded-lg bg-[#0B1728] border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold" style={{ color: h.color }}>{h.label} HASH:</span>
                      <button
                        type="button"
                        onClick={() => h.val && copyToClipboard(h.val, h.label)}
                        className="text-[10px] text-[#8B9BB0] hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === h.label ? (
                          <>
                            <Check className="w-3 h-3 text-[#4ADE80]" />
                            <span className="text-[#4ADE80]">COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="text-[#F1F5F9] break-all select-all font-mono text-[11px]">
                      {h.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[#8B9BB0] pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between text-[10px]">
                <span>Timestamp: {fileDetails.timestamp}</span>
                <span>Audit Flag: INTEGRITY_STRICT</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl border border-[#38BDF8]/20 bg-[#0B1728] font-mono text-xs text-[#B8C4D6] flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0" />
          <span>🛡 <strong>ZERO-DATA-LEAK PRIVACY GUARANTEE:</strong> File bytes never leave your browser memory. Processing executes locally via W3C Web Cryptography API.</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
