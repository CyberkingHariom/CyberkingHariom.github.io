'use client';

import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import ToolsSection from '@/components/ToolsSection';

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] relative selection:bg-[#38BDF8]/30 selection:text-white">
      <AtmosphereBg />
      <Navbar />
      <div className="pt-16">
        <ToolsSection />
      </div>
      <Footer />
    </div>
  );
}
