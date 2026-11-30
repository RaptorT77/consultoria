import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { CredibilityBar } from './components/sections/CredibilityBar';
import { ServicesSection } from './components/sections/ServicesSection';
import { MethodologySection } from './components/sections/MethodologySection';
import { CaseStudySection } from './components/sections/CaseStudySection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { CapabilitiesSection } from './components/sections/CapabilitiesSection';
import { ContactSection } from './components/sections/ContactSection';
import { ShieldCheck, PhoneCall } from 'lucide-react';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-navy font-sans">
      {/* Top Utility Bar */}
      <div className="bg-[#051934] border-b border-white/10 text-gray-300 py-1.5 text-xs">
        <div className="max-w-7xl 2xl:max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col sm:flex-row items-center justify-between gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-white">Director Consulting Group</span>
            <span className="text-gray-400">| Turnaround Industrial & Mejora de Métricos</span>
          </div>
          <div className="flex items-center gap-4 text-gray-300">
            <div className="flex items-center gap-1">
              <PhoneCall className="w-3 h-3 text-brand-orange" />
              <span>Monterrey: +52 81 1692 9019</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Garantía de Productividad: Actual + X%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <Header />

      {/* Main Content Layout */}
      <main className="flex-grow">
        <Hero />
        <CredibilityBar />
        <ServicesSection />
        <MethodologySection />
        <CaseStudySection />
        <LeadershipSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>

      {/* Corporate Footer */}
      <Footer />
    </div>
  );
};

export default App;
