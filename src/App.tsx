/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { SERVICES } from './data/studioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);
  const [selectionVersion, setSelectionVersion] = useState<number>(0);

  const scrollToBooking = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
      setSelectionVersion((prev) => prev + 1);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#1B2B25]">
      <Header onBookClick={() => scrollToBooking()} />

      <main>
        <Hero onBookClick={() => scrollToBooking()} />
        <AboutSection />
        <ServicesSection onSelectService={scrollToBooking} />
        <GallerySection onRequestDesign={scrollToBooking} />
        <WhyChooseUs />
        <TestimonialsSection />
        <BookingSection
          preselectedService={selectedService}
          selectionVersion={selectionVersion}
        />
        <ContactSection />
      </main>

      <Footer onSelectService={scrollToBooking} />
      <WhatsAppFloat />
    </div>
  );
}
