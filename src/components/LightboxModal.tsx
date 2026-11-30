import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GalleryItem, Language } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { EDITORIAL_EASE } from './ArchitecturalPrimitives';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  language: Language;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

const ZOOM_STEPS = [1, 1.5, 2.2];

export function LightboxModal({
  items,
  activeIndex,
  language,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const t = TRANSLATIONS[language].lightbox;
  const [zoomIdx, setZoomIdx] = useState(0);
  const [showCaption, setShowCaption] = useState(true);
  const [fallbackActive, setFallbackActive] = useState<Record<string, boolean>>({});

  const isOpen = activeIndex !== null && items.length > 0;
  const currentItem = isOpen ? items[activeIndex] : null;
  const zoomScale = ZOOM_STEPS[zoomIdx];

  useEffect(() => {
    setZoomIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === '+' || e.key === '=') {
        setZoomIdx((prev) => Math.min(prev + 1, ZOOM_STEPS.length - 1));
      } else if (e.key === '-') {
        setZoomIdx((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !currentItem || activeIndex === null) {
    return null;
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomIdx((prev) => Math.min(prev + 1, ZOOM_STEPS.length - 1));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomIdx((prev) => Math.max(prev - 1, 0));
  };

  const handleResetZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomIdx(0);
  };

  const imgSrc = fallbackActive[currentItem.id]
    ? currentItem.fallbackImage
    : currentItem.image;

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#0D1E2E]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none"
        role="dialog"
        aria-modal="true"
        aria-label={currentItem.title}
      >
        {/* Top Control Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-20 flex items-center justify-between gap-4 max-w-[1380px] w-full mx-auto"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F6F4EF]/80 tabular-nums">
            <span className="text-[#C8A45D] font-medium">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span>{String(items.length).padStart(2, '0')}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 bg-[#142E46]/90 border border-white/15 p-1 rounded-[2px]">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoomIdx === 0}
              aria-label={t.zoomOut}
              title={t.zoomOut}
              className="p-2 text-[#F6F4EF]/80 hover:text-[#C8A45D] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#C8A45D] tabular-nums min-w-[46px] text-center">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoomIdx === ZOOM_STEPS.length - 1}
              aria-label={t.zoomIn}
              title={t.zoomIn}
              className="p-2 text-[#F6F4EF]/80 hover:text-[#C8A45D] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {zoomIdx > 0 && (
              <button
                type="button"
                onClick={handleResetZoom}
                aria-label={t.resetZoom}
                title={t.resetZoom}
                className="p-2 text-[#F6F4EF]/80 hover:text-[#C8A45D] transition-colors cursor-pointer border-l border-white/10"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowCaption((prev) => !prev);
              }}
              aria-label={t.toggleCaption}
              title={t.toggleCaption}
              className="p-2 text-[#F6F4EF]/80 hover:text-[#C8A45D] transition-colors cursor-pointer border-l border-white/10"
            >
              {showCaption ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              title={t.close}
              className="p-2 text-[#F6F4EF] hover:text-[#C8A45D] transition-colors cursor-pointer border-l border-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center Image Canvas */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden max-w-[1380px] w-full mx-auto">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.previous}
            className="absolute left-2 sm:left-4 z-20 w-11 h-11 flex items-center justify-center bg-[#142E46]/85 border border-white/20 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Animated Photo Viewport */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                setZoomIdx((prev) => (prev + 1) % ZOOM_STEPS.length);
              }}
              className={`relative max-h-[72vh] max-w-[88vw] lg:max-w-[78vw] overflow-hidden rounded-[2px] border border-white/15 bg-[#142E46] ${
                zoomIdx > 0 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              }`}
            >
              <motion.img
                src={imgSrc}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFallbackActive((prev) => ({ ...prev, [currentItem.id]: true }))
                }
                animate={{ scale: zoomScale }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                drag={zoomScale > 1}
                dragConstraints={{ left: -240, right: 240, top: -180, bottom: 180 }}
                dragElastic={0.08}
                className="max-h-[72vh] w-auto object-contain select-none"
              />

              {/* Elegant Overlay Description */}
              <AnimatePresence>
                {showCaption && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142E46]/95 via-[#142E46]/80 to-transparent px-6 pt-12 pb-5 pointer-events-auto"
                  >
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
                      {currentItem.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[#F6F4EF]">
                      {currentItem.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#F6F4EF]/85 max-w-2xl leading-relaxed">
                      {currentItem.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.next}
            className="absolute right-2 sm:right-4 z-20 w-11 h-11 flex items-center justify-center bg-[#142E46]/85 border border-white/20 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Bottom Minimalist Indicator Dots */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-2 max-w-[1380px] w-full mx-auto pb-1"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={item.title}
              className="py-2 px-0.5 cursor-pointer"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#C8A45D]'
                    : 'w-4 bg-white/25 hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
