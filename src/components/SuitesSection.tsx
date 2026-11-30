import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Maximize2, X } from 'lucide-react';
import { GalleryItem, Language, SuiteItem } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { ArchitecturalImage, EDITORIAL_EASE, RevealBlock } from './ArchitecturalPrimitives';

interface SuitesSectionProps {
  language: Language;
  onSelectSuiteForConcierge: (suiteName: string) => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function SuitesSection({
  language,
  onSelectSuiteForConcierge,
  onOpenLightbox,
}: SuitesSectionProps) {
  const t = TRANSLATIONS[language].suites;
  const zoomHint = TRANSLATIONS[language].gallery.zoomHint;
  const [filter, setFilter] = useState<'all' | 'room' | 'suite'>('all');
  const [selectedSuite, setSelectedSuite] = useState<SuiteItem | null>(null);

  const visibleSuites = t.items.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const suiteGalleryItems: GalleryItem[] = visibleSuites.map((s) => ({
    id: `suite-lb-${s.id}`,
    category: 'suites',
    categoryLabel: `${s.occupancy} · ${s.bedding}`,
    title: s.name,
    description: s.description,
    image: s.image,
    fallbackImage: s.fallbackImage,
  }));

  return (
    <section id="suites" className="bg-[#142E46] text-[#F6F4EF] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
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

          {/* Interactive Category Filter */}
          <RevealBlock delay={0.2}>
            <div
              role="tablist"
              aria-label={t.eyebrow}
              className="inline-flex items-center border border-white/15 bg-[#0F2438] p-1 rounded-[2px]"
            >
              {(['all', 'room', 'suite'] as const).map((tabKey) => (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={filter === tabKey}
                  onClick={() => setFilter(tabKey)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[1px] whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tabKey
                      ? 'bg-[#C8A45D] text-[#142E46]'
                      : 'text-[#F6F4EF]/70 hover:text-[#F6F4EF]'
                  }`}
                >
                  {t.filters[tabKey]}
                </button>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-10">
          {visibleSuites.map((suite, index) => {
            const spanClass =
              filter === 'all'
                ? index === 4
                  ? 'md:col-span-2 lg:col-span-3'
                  : index === 3
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2'
                : 'lg:col-span-3';

            return (
              <motion.article
                key={suite.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: index * 0.06, ease: EDITORIAL_EASE }}
                className={`group relative flex flex-col min-w-0 bg-[#0F2438] border border-white/10 rounded-[2px] overflow-hidden ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(suiteGalleryItems, index)}
                  aria-label={`${zoomHint}: ${suite.name}`}
                  className="relative overflow-hidden text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
                >
                  <ArchitecturalImage
                    src={suite.image}
                    fallbackSrc={suite.fallbackImage}
                    alt={suite.name}
                    aspectClass={filter === 'all' && index >= 3 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  />
                  <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#142E46]/85 border border-[#C8A45D]/40 text-[#F6F4EF] text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2px]">
                    <Maximize2 className="w-3 h-3 text-[#C8A45D]" />
                    <span>{zoomHint}</span>
                  </span>
                </button>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#C8A45D]">
                      <span>{suite.occupancy}</span>
                      <span aria-hidden="true">·</span>
                      <span>{suite.bedding}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-normal text-[#F6F4EF] tracking-tight">
                      {suite.name}
                    </h3>

                    <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#F6F4EF]/55">
                      {suite.highlights}
                    </p>

                    <p className="mt-4 text-sm text-[#F6F4EF]/75 leading-relaxed">
                      {suite.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedSuite(suite)}
                      className="text-xs uppercase tracking-[0.16em] text-[#F6F4EF]/80 hover:text-[#C8A45D] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.detailsAction}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectSuiteForConcierge(suite.name)}
                      className="group/btn inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C8A45D] hover:text-[#D9B978] font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.reserveAction}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>

                {/* Bottom champagne gold hairline reveal on hover */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
                />
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Suite Detail Inspection Modal */}
      <AnimatePresence>
        {selectedSuite && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedSuite(null)}
            className="fixed inset-0 z-50 bg-[#0D1E2E]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#0F2438] border border-white/15 rounded-[2px] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedSuite(null)}
                aria-label={t.closeModal}
                className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#142E46]/85 border border-white/20 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <ArchitecturalImage
                src={selectedSuite.image}
                fallbackSrc={selectedSuite.fallbackImage}
                alt={selectedSuite.name}
                aspectClass="aspect-[16/9]"
                hoverZoom={false}
              />

              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                  <span>{selectedSuite.occupancy}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSuite.bedding}</span>
                </div>

                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F6F4EF]">
                  {selectedSuite.name}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#F6F4EF]/80 leading-relaxed">
                  {selectedSuite.description}
                </p>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] mb-4">
                    {t.amenitiesTitle}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedSuite.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-start gap-2.5 text-sm text-[#F6F4EF]/85"
                      >
                        <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedSuite.name;
                      setSelectedSuite(null);
                      onSelectSuiteForConcierge(name);
                    }}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.18em] font-semibold rounded-[2px] cursor-pointer"
                  >
                    <span>{t.reserveAction}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
