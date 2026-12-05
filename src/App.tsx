import { useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WaterProblemSection } from './components/WaterProblemSection';
import { ServicesShowcase } from './components/ServicesShowcase';
import { SystemInspectionSection } from './components/SystemInspectionSection';
import { ServiceJourneySection } from './components/ServiceJourneySection';
import { SpacesSolutionsSection } from './components/SpacesSolutionsSection';
import { TrustAndTestimonialsSection } from './components/TrustAndTestimonialsSection';
import { BangaloreCoverageSection } from './components/BangaloreCoverageSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import type { ServiceOption } from './data/siteContent';

export default function App() {
  const formContainerRef = useRef<HTMLDivElement | null>(null);
  const [preselectedService, setPreselectedService] = useState<ServiceOption | undefined>(
    undefined
  );
  const [preselectedLocation, setPreselectedLocation] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);

  const scrollToEnquiryForm = () => {
    formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      const firstInput = document.getElementById('hero-fullName');
      firstInput?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSelectService = (service?: ServiceOption, note?: string) => {
    if (service) setPreselectedService(service);
    if (note !== undefined) setPreselectedNote(note);
    scrollToEnquiryForm();
  };

  const handleEnquireLocation = (location: string, service?: ServiceOption) => {
    setPreselectedLocation(location);
    if (service) setPreselectedService(service);
    scrollToEnquiryForm();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FDFCDC] text-[#000814]">
        <Navbar onBookService={() => handleSelectService()} />

        <main>
          <HeroSection
            preselectedService={preselectedService}
            preselectedLocation={preselectedLocation}
            preselectedNote={preselectedNote}
            formContainerRef={formContainerRef}
            onFocusForm={scrollToEnquiryForm}
          />

          <WaterProblemSection onSelectService={handleSelectService} />

          <ServicesShowcase onSelectService={handleSelectService} />

          <SystemInspectionSection onBookInspection={handleSelectService} />

          <ServiceJourneySection />

          <SpacesSolutionsSection onDiscussRequirements={handleSelectService} />

          <TrustAndTestimonialsSection />

          <BangaloreCoverageSection onEnquireLocation={handleEnquireLocation} />

          <FaqSection />
        </main>

        <FinalCtaAndFooter onBookService={(service) => handleSelectService(service)} />
      </div>
    </MotionConfig>
  );
}
