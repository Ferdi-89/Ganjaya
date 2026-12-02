import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApplySection } from './components/ApplySection';
import { BenefitsSection } from './components/BenefitsSection';
import { CompanySection } from './components/CompanySection';
import { DatesSection } from './components/DatesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { RegistrationModal } from './components/RegistrationModal';
import { RequirementsSection } from './components/RequirementsSection';

function isRootPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export function App() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const showNotFound = typeof window !== 'undefined' && !isRootPath(window.location.pathname);

  if (showNotFound) {
    return (
      <>
        <Navbar />
        <main id="main-content" className="not-found-main">
          <div className="wrap not-found-box">
            <p className="not-found-code">404 · PAGE NOT FOUND</p>
            <h1 className="section-heading">This page is outside the program dossier.</h1>
            <p className="not-found-desc">
              Return to the International Internship Program Cambodia 2027 overview to view
              eligibility requirements, benefits, and registration instructions.
            </p>
            <div className="not-found-actions">
              <a className="btn btn-primary" href="/">
                RETURN TO PROGRAM OVERVIEW
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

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
        <CompanySection />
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
