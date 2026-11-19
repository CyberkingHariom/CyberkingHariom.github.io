'use client';

import Navbar from '@/components/Navbar';
import AtmosphereBg from '@/components/AtmosphereBg';
import Footer from '@/components/Footer';
import ProjectsSection from '@/components/ProjectsSection';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#020408] text-[#F0F6FC]">
      <AtmosphereBg />
      <Navbar />
      <div className="pt-20">
        <ProjectsSection />
      </div>
      <Footer />
    </div>
  );
}
