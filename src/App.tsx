import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApplySection } from './components/ApplySection';
import { BenefitsSection } from './components/BenefitsSection';
import { DatesSection } from './components/DatesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { RegistrationModal } from './components/RegistrationModal';
import { RequirementsSection } from './components/RequirementsSection';

export function App() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <div id="top" />
        <Hero />
        <AboutSection />
        <OverviewSection />
        <RequirementsSection />
        <BenefitsSection />
        <DatesSection />
        <ApplySection onOpenRegistrationModal={() => setRegistrationModalOpen(true)} />
      </main>

      <Footer />

      <RegistrationModal
        isOpen={registrationModalOpen}
        onClose={() => setRegistrationModalOpen(false)}
      />
    </>
  );
}

export default App;
