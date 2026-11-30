import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { GalleryItem, Language } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { ArchitecturalImage, RevealBlock } from './ArchitecturalPrimitives';

interface GastronomySectionProps {
  language: Language;
  onReserveTable: (venueName: string) => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GastronomySection({
  language,
  onReserveTable,
  onOpenLightbox,
}: GastronomySectionProps) {
  const t = TRANSLATIONS[language].dining;
  const zoomHint = TRANSLATIONS[language].gallery.zoomHint;

  const diningGalleryItems: GalleryItem[] = t.venues.map((v) => ({
    id: `dining-lb-${v.id}`,
    category: 'dining',
    categoryLabel: `${v.cuisine} · ${v.hours}`,
    title: v.name,
    description: v.description,
    image: v.image,
    fallbackImage: v.fallbackImage,
  }));

  return (
    <section id="gastronomie" className="bg-[#FFFFFF] text-[#1A1A1A] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-2xl pb-14 border-b border-black/10">
          <RevealBlock>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B6F35] font-medium mb-3">
              {t.eyebrow}
            </p>
          </RevealBlock>
          <RevealBlock delay={0.1}>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
              {t.title} <span className="italic text-[#9A7A3A]">{t.titleItalic}</span>
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.18}>
            <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
              {t.subtitle}
            </p>
          </RevealBlock>
        </div>

        {/* Alternating Asymmetric Editorial Rows */}
        <div className="mt-14 sm:mt-16 space-y-16 sm:space-y-20 lg:space-y-28">
          {t.venues.map((venue, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={venue.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center"
              >
                {/* Clickable Image Column */}
                <div
                  className={`lg:col-span-7 min-w-0 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(diningGalleryItems, idx)}
                    aria-label={`${zoomHint}: ${venue.name}`}
                    className="relative w-full text-left overflow-hidden rounded-[2px] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
                  >
                    <ArchitecturalImage
                      src={venue.image}
                      fallbackSrc={venue.fallbackImage}
                      alt={venue.name}
                      aspectClass="aspect-[16/10]"
                      className="rounded-[2px]"
                    />
                    <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#142E46]/85 border border-[#C8A45D]/40 text-[#F6F4EF] text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2px]">
                      <Maximize2 className="w-3 h-3 text-[#C8A45D]" />
                      <span>{zoomHint}</span>
                    </span>
                  </button>
                </div>

                {/* Copy Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <RevealBlock>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#8B6F35] font-medium">
                      <span className="tabular-nums">{venue.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{venue.cuisine}</span>
                    </div>
                  </RevealBlock>

                  <RevealBlock delay={0.08}>
                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight text-balance">
                      {venue.name}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#5A5A5A]">
                      {venue.hours}
                    </p>
                  </RevealBlock>

                  <RevealBlock delay={0.16}>
                    <p className="mt-5 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                      {venue.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 pt-5 border-t border-black/10">
                      {venue.features.map((feat) => (
                        <li
                          key={feat}
                          className="text-sm text-[#1A1A1A]/85 flex items-center gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="w-4 h-[1px] bg-[#C8A45D] shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => onReserveTable(venue.name)}
                        className="group/btn inline-flex items-center gap-3 px-6 py-3 border border-[#142E46] text-[#142E46] hover:bg-[#142E46] hover:text-[#F6F4EF] transition-colors text-xs uppercase tracking-[0.18em] font-medium rounded-[2px] cursor-pointer"
                      >
                        <span>{t.reserveTable}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </RevealBlock>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
