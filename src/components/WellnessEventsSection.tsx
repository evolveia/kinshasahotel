import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { GalleryItem, Language } from '../types/hotel';
import { HOTEL_IMAGES, TRANSLATIONS } from '../data/translations';
import { ArchitecturalImage, RevealBlock } from './ArchitecturalPrimitives';

interface WellnessEventsSectionProps {
  language: Language;
  onInquireEvents: () => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function WellnessEventsSection({
  language,
  onInquireEvents,
  onOpenLightbox,
}: WellnessEventsSectionProps) {
  const t = TRANSLATIONS[language].wellness;
  const zoomHint = TRANSLATIONS[language].gallery.zoomHint;

  const wellnessLightboxItems: GalleryItem[] = [
    {
      id: 'wellness-pool',
      category: 'oasis',
      categoryLabel: t.leisureSubtitle,
      title: t.leisureTitle,
      description: t.leisureFeatures.join(' · '),
      image: HOTEL_IMAGES.genPool,
      fallbackImage: HOTEL_IMAGES.genExterior,
    },
    {
      id: 'wellness-conf',
      category: 'oasis',
      categoryLabel: t.eventsSubtitle,
      title: t.eventsTitle,
      description: t.eventsFeatures.join(' · '),
      image: HOTEL_IMAGES.genConference,
      fallbackImage: HOTEL_IMAGES.genExterior,
    },
  ];

  return (
    <section id="bien-etre" className="bg-[#142E46] text-[#F6F4EF] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-2xl pb-14 border-b border-white/10">
          <RevealBlock>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D] font-medium mb-3">
              {t.eyebrow}
            </p>
          </RevealBlock>
          <RevealBlock delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#F6F4EF] text-balance">
              {t.title} <span className="italic text-[#C8A45D]">{t.titleItalic}</span>
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.18}>
            <p className="mt-4 text-sm sm:text-base text-[#F6F4EF]/75 leading-relaxed">
              {t.subtitle}
            </p>
          </RevealBlock>
        </div>

        {/* Two Balanced Architectural Feature Columns */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Card 1: Pool, Fitness 24h & Sports Courts */}
          <article className="group relative flex flex-col min-w-0 bg-[#0F2438] border border-white/10 rounded-[2px] overflow-hidden">
            <button
              type="button"
              onClick={() => onOpenLightbox(wellnessLightboxItems, 0)}
              aria-label={`${zoomHint}: ${t.leisureTitle}`}
              className="relative overflow-hidden text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
            >
              <ArchitecturalImage
                src={HOTEL_IMAGES.genPool}
                fallbackSrc={HOTEL_IMAGES.genExterior}
                alt={t.leisureTitle}
                aspectClass="aspect-[4/3]"
              />
              <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#142E46]/85 border border-[#C8A45D]/40 text-[#F6F4EF] text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2px]">
                <Maximize2 className="w-3 h-3 text-[#C8A45D]" />
                <span>{zoomHint}</span>
              </span>
            </button>

            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D]">
                  {t.leisureSubtitle}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#F6F4EF] font-normal">
                  {t.leisureTitle}
                </h3>
                <ul className="mt-6 space-y-3 pt-6 border-t border-white/10">
                  {t.leisureFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#F6F4EF]/80 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-4 h-[1px] bg-[#C8A45D] shrink-0 mt-2.5"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
            />
          </article>

          {/* Card 2: Conferences & Grand Galas (up to 400 guests) */}
          <article className="group relative flex flex-col min-w-0 bg-[#0F2438] border border-white/10 rounded-[2px] overflow-hidden">
            <button
              type="button"
              onClick={() => onOpenLightbox(wellnessLightboxItems, 1)}
              aria-label={`${zoomHint}: ${t.eventsTitle}`}
              className="relative overflow-hidden text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
            >
              <ArchitecturalImage
                src={HOTEL_IMAGES.genConference}
                fallbackSrc={HOTEL_IMAGES.genExterior}
                alt={t.eventsTitle}
                aspectClass="aspect-[4/3]"
              />
              <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#142E46]/85 border border-[#C8A45D]/40 text-[#F6F4EF] text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2px]">
                <Maximize2 className="w-3 h-3 text-[#C8A45D]" />
                <span>{zoomHint}</span>
              </span>
            </button>

            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D]">
                  {t.eventsSubtitle}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#F6F4EF] font-normal">
                  {t.eventsTitle}
                </h3>
                <ul className="mt-6 space-y-3 pt-6 border-t border-white/10">
                  {t.eventsFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#F6F4EF]/80 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-4 h-[1px] bg-[#C8A45D] shrink-0 mt-2.5"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={onInquireEvents}
                  className="group/btn inline-flex items-center gap-3 px-6 py-3 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.18em] font-semibold rounded-[2px] cursor-pointer"
                >
                  <span>{t.inquireEvents}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
