import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { Language } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { EDITORIAL_EASE } from './ArchitecturalPrimitives';

interface HeroBannerProps {
  language: Language;
  onOpenConcierge: () => void;
}

export function HeroBanner({ language, onOpenConcierge }: HeroBannerProps) {
  const t = TRANSLATIONS[language].hero;
  const slides = t.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [fallbackActive, setFallbackActive] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[activeIndex];
  const imgSrc = fallbackActive[currentSlide.id]
    ? currentSlide.fallbackImage
    : currentSlide.image;

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-screen min-h-[620px] sm:min-h-[680px] max-h-[1080px] overflow-hidden bg-[#142E46] flex items-end"
    >
      {/* Background Crossfade + Ken Burns Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.0 }}
          animate={{ opacity: 1, scale: 1.07 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: EDITORIAL_EASE },
            scale: { duration: 7.5, ease: 'linear' },
          }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={imgSrc}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            onError={() =>
              setFallbackActive((prev) => ({
                ...prev,
                [currentSlide.id]: true,
              }))
            }
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Measured Atmospheric Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#142E46] via-[#142E46]/55 to-[#142E46]/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#142E46]/80 via-[#142E46]/25 to-transparent pointer-events-none"
      />

      {/* Side Minimalist Arrows */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label={t.prevSlide}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center border border-white/20 bg-[#142E46]/55 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px] cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={goToNext}
        aria-label={t.nextSlide}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center border border-white/20 bg-[#142E46]/55 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px] cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
      </button>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-12 sm:pb-20 pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${language}-${currentSlide.id}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              >
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C8A45D] font-medium mb-4">
                  {currentSlide.eyebrow}
                </p>

                <h1 className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.03] font-normal text-[#F6F4EF] tracking-[-0.01em] text-balance max-w-3xl">
                  {currentSlide.title}{' '}
                  <span className="italic text-[#C8A45D] font-normal">
                    {currentSlide.italicWord}
                  </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#F6F4EF]/85 max-w-xl leading-relaxed font-light">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#suites"
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.18em] font-semibold rounded-[2px] whitespace-nowrap shrink-0"
              >
                <span>{t.exploreSuites}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenConcierge}
                className="group inline-flex items-center gap-3 px-7 py-3.5 border border-white/30 bg-[#142E46]/60 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors text-xs uppercase tracking-[0.18em] font-medium rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#C8A45D]" strokeWidth={1.5} />
                <span>{t.speakConcierge}</span>
              </button>
            </div>
          </div>

          {/* Minimalist Horizontal Line Indicators Only (Zero Thumbnails) */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#F6F4EF]/75 tabular-nums">
              <span className="text-[#C8A45D] font-medium">
                0{activeIndex + 1}
              </span>
              <span aria-hidden="true" className="text-white/30">
                /
              </span>
              <span>0{slides.length}</span>
            </div>

            <div className="flex items-center gap-2.5 w-full max-w-[220px] lg:justify-end">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Slide 0${idx + 1}`}
                    className="group relative py-3 flex-1 cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      className={`block h-[2px] w-full transition-colors duration-300 ${
                        isActive ? 'bg-[#C8A45D]' : 'bg-white/25 group-hover:bg-white/55'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
