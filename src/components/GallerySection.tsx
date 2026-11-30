import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { GalleryItem, Language } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { ArchitecturalImage, EDITORIAL_EASE, RevealBlock } from './ArchitecturalPrimitives';

interface GallerySectionProps {
  language: Language;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GallerySection({ language, onOpenLightbox }: GallerySectionProps) {
  const t = TRANSLATIONS[language].gallery;
  const [filter, setFilter] = useState<'all' | 'suites' | 'dining' | 'oasis'>('all');

  const filteredItems = t.items.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  return (
    <section id="galerie" className="bg-[#F6F4EF] text-[#1A1A1A] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-black/10">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B6F35] font-medium mb-3">
                {t.eyebrow}
              </p>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
                {t.title} <span className="italic text-[#9A7A3A]">{t.titleItalic}</span>
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.16}>
              <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                {t.subtitle}
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.2}>
            <div
              role="tablist"
              aria-label={t.eyebrow}
              className="inline-flex flex-wrap items-center border border-black/15 bg-white p-1 rounded-[2px]"
            >
              {(['all', 'suites', 'dining', 'oasis'] as const).map((tabKey) => (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={filter === tabKey}
                  onClick={() => setFilter(tabKey)}
                  className={`px-3.5 py-2 text-xs uppercase tracking-[0.14em] font-medium transition-colors rounded-[1px] whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tabKey
                      ? 'bg-[#142E46] text-[#F6F4EF]'
                      : 'text-[#5A5A5A] hover:text-[#142E46]'
                  }`}
                >
                  {t.filters[tabKey]}
                </button>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Staggered Architectural Mosaic */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {filteredItems.map((item, idx) => {
            const spanClass =
              filter === 'all'
                ? idx === 0 || idx === 3 || idx === 6
                  ? 'sm:col-span-2 lg:col-span-6'
                  : 'lg:col-span-3'
                : 'lg:col-span-6';

            const aspectClass =
              filter === 'all' && (idx === 0 || idx === 3 || idx === 6)
                ? 'aspect-[16/10]'
                : 'aspect-[4/3]';

            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, delay: (idx % 4) * 0.06, ease: EDITORIAL_EASE }}
                onClick={() => onOpenLightbox(filteredItems, idx)}
                className={`group relative w-full min-w-0 text-left overflow-hidden rounded-[2px] border border-black/10 bg-[#142E46] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] ${spanClass}`}
              >
                <ArchitecturalImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.title}
                  aspectClass={aspectClass}
                />

                {/* Hover Caption Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#142E46]/90 via-[#142E46]/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 sm:p-6">
                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#142E46]/85 border border-[#C8A45D]/40 text-[#F6F4EF] text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 rounded-[2px]">
                      <Maximize2 className="w-3 h-3 text-[#C8A45D]" />
                      <span>{t.zoomHint}</span>
                    </span>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#F6F4EF] font-normal">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Champagne bottom hairline */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
