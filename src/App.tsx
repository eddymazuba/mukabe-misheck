/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Footer } from './components/Footer';
import { JournalModal } from './components/JournalModal';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { GALLERY_ITEMS, PHOTOGRAPHER_PROFILE } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { JournalPost, PageId, ServicePackage } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<JournalPost | null>(null);
  const [preselectedSession, setPreselectedSession] = useState<string | undefined>(undefined);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLightboxById = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handleBookCategory = (category: string) => {
    const mapping: Record<string, string> = {
      Weddings: 'Full-Day Wedding Storytelling',
      Portraits: 'Editorial & Studio Portraiture',
      Events: 'Corporate, Gala & Cultural Events',
      Artistic: 'Fine Art & Brand Lookbooks',
    };
    setPreselectedSession(mapping[category] || 'Editorial & Studio Portraiture');
    navigateTo('contact');
  };

  const handleSelectPackage = (pkg: ServicePackage) => {
    setPreselectedSession(pkg.name);
    navigateTo('contact');
  };

  const whatsappHref = `https://wa.me/${PHOTOGRAPHER_PROFILE.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Misheck, I would like to inquire about booking a photography session.',
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0E14] text-[#F9FAFB]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenLightbox={(index) => setLightboxIndex(index)}
            onSelectJournal={setSelectedJournal}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onNavigate={navigateTo} onSelectJournal={setSelectedJournal} />
        )}

        {activePage === 'portfolio' && (
          <PortfolioPage
            onOpenLightboxById={handleOpenLightboxById}
            onBookCategory={handleBookCategory}
          />
        )}

        {activePage === 'services' && <ServicesPage onSelectPackage={handleSelectPackage} />}

        {activePage === 'testimonials' && <TestimonialsPage onNavigate={navigateTo} />}

        {activePage === 'contact' && <ContactPage preselectedSession={preselectedSession} />}
      </main>

      <Footer onNavigate={navigateTo} onSelectJournal={setSelectedJournal} />

      {/* Compact WhatsApp Quick Contact Link */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Misheck Justin Mukabe on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigateIndex={(index) => setLightboxIndex(index)}
        onBookCategory={handleBookCategory}
      />

      <JournalModal
        post={selectedJournal}
        onClose={() => setSelectedJournal(null)}
        onBookNow={() => navigateTo('contact')}
      />
    </div>
  );
}
