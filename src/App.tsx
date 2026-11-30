import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { GalleryItem, Language } from './types/hotel';
import { ReadingProgressBar } from './components/ArchitecturalPrimitives';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { AboutSection } from './components/AboutSection';
import { ReservationFormSection } from './components/ReservationFormSection';
import { GastronomySection } from './components/GastronomySection';
import { SuitesSection } from './components/SuitesSection';
import { GallerySection } from './components/GallerySection';
import { WellnessEventsSection } from './components/WellnessEventsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { ConciergeChatbot } from './components/ConciergeChatbot';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  // Default language is French per project specification
  const [language, setLanguage] = useState<Language>('fr');
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [prefilledTopic, setPrefilledTopic] = useState<string | null>(null);

  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const openConciergeWithTopic = (topic?: string) => {
    if (topic) {
      setPrefilledTopic(topic);
    }
    setConciergeOpen(true);
  };

  const handleOpenLightbox = (items: GalleryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#142E46] text-[#F6F4EF]">
        <ReadingProgressBar />

        <Header language={language} onLanguageChange={setLanguage} />

        <main>
          <HeroBanner
            language={language}
            onOpenConcierge={() => openConciergeWithTopic()}
          />

          <AboutSection language={language} />

          <ReservationFormSection
            language={language}
            onContinueWithConcierge={(summaryText) =>
              openConciergeWithTopic(summaryText)
            }
          />

          <GastronomySection
            language={language}
            onReserveTable={(venueName) =>
              openConciergeWithTopic(
                language === 'fr'
                  ? `Table au ${venueName}`
                  : `Table at ${venueName}`
              )
            }
            onOpenLightbox={handleOpenLightbox}
          />

          <SuitesSection
            language={language}
            onSelectSuiteForConcierge={(suiteName) =>
              openConciergeWithTopic(
                language === 'fr'
                  ? `Réserver : ${suiteName}`
                  : `Reserve: ${suiteName}`
              )
            }
            onOpenLightbox={handleOpenLightbox}
          />

          <GallerySection
            language={language}
            onOpenLightbox={handleOpenLightbox}
          />

          <WellnessEventsSection
            language={language}
            onInquireEvents={() =>
              openConciergeWithTopic(
                language === 'fr'
                  ? 'Événement / Conférence (jusqu’à 400 pers.)'
                  : 'Event / Conference (up to 400 guests)'
              )
            }
            onOpenLightbox={handleOpenLightbox}
          />

          <LocationSection language={language} />
        </main>

        <Footer language={language} />

        <LightboxModal
          items={lightboxItems}
          activeIndex={lightboxIndex}
          language={language}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(idx) => setLightboxIndex(idx)}
        />

        <ConciergeChatbot
          language={language}
          isOpen={conciergeOpen}
          onToggle={setConciergeOpen}
          prefilledTopic={prefilledTopic}
          onClearPrefilledTopic={() => setPrefilledTopic(null)}
        />
      </div>
    </MotionConfig>
  );
}
