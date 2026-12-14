import { useEffect } from 'react';
import { applyBrandTheme } from './utils/applyBrandTheme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EssenceSection } from './components/EssenceSection';
import { ServicesMenu } from './components/ServicesMenu';
import { SignatureRituals } from './components/SignatureRituals';
import { AtmosphereGallery } from './components/AtmosphereGallery';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  useEffect(() => {
    applyBrandTheme();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-stone)] text-[var(--ink-primary)]">
      <Header />

      <main id="contenido-principal">
        <Hero />
        <EssenceSection />
        <ServicesMenu />
        <SignatureRituals />
        <AtmosphereGallery />
        <TestimonialsSection />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
