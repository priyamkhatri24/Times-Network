import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HealthImperativeSection } from './components/HealthImperativeSection';
import { HealthFirstCodeSection } from './components/HealthFirstCodeSection';
import { AgendaSpeakersSection } from './components/AgendaSpeakersSection';
import { AwardsSection } from './components/AwardsSection';
import { TimesNetworkSection } from './components/TimesNetworkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { InquiryType } from './utils/summitLogic';

export default function App() {
  const [selectedInquiryType, setSelectedInquiryType] = useState<InquiryType>('Delegate Pass');
  const [selectedAwardCategory, setSelectedAwardCategory] = useState<string>('');

  const scrollToRegister = useCallback(() => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectInquiry = useCallback(
    (type: InquiryType) => {
      setSelectedInquiryType(type);
      scrollToRegister();
    },
    [scrollToRegister]
  );

  const handleNominateCategory = useCallback(
    (categoryTitle: string) => {
      setSelectedInquiryType('Award Nomination');
      setSelectedAwardCategory(categoryTitle);
      scrollToRegister();
    },
    [scrollToRegister]
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#18130E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#93602C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onSelectInquiry={handleSelectInquiry} />

      <main id="main-content">
        <HeroSection onSelectInquiry={handleSelectInquiry} />
        <HealthImperativeSection />
        <HealthFirstCodeSection />
        <AgendaSpeakersSection />
        <AwardsSection onNominateCategory={handleNominateCategory} />
        <TimesNetworkSection />
        <ContactSection
          selectedInquiryType={selectedInquiryType}
          selectedAwardCategory={selectedAwardCategory}
          onInquiryTypeChange={setSelectedInquiryType}
          onAwardCategoryChange={setSelectedAwardCategory}
        />
      </main>

      <Footer />
    </div>
  );
}
