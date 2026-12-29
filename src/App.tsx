import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EmberRoomSection from './components/EmberRoomSection';
import TonightsSpecialSection from './components/TonightsSpecialSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MenuOverlay from './components/MenuOverlay';
import DishDetailModal from './components/DishDetailModal';
import { EVENT_OFFERINGS, type SignatureItem } from './data/zorbaData';

export default function App() {
  const [selectedEventId, setSelectedEventId] = useState<string>(
    EVENT_OFFERINGS[0].id
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeDish, setActiveDish] = useState<SignatureItem | null>(null);

  // Lock background page scroll only while an overlay is open
  useEffect(() => {
    const anyOpen = isMobileMenuOpen || Boolean(activeDish);
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, activeDish]);

  // Close mobile drawer automatically if viewport widens to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#080707] text-[#F5EFE6]">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      <main>
        <HeroSection />

        <AboutSection />

        <EmberRoomSection
          selectedEventId={selectedEventId}
          onSelectEvent={setSelectedEventId}
        />

        <TonightsSpecialSection
          onSelectDish={(dish) => setActiveDish(dish)}
        />

        <GallerySection />

        <ContactSection />
      </main>

      <Footer />

      <MenuOverlay
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <DishDetailModal
        dish={activeDish}
        onClose={() => setActiveDish(null)}
      />
    </div>
  );
}
