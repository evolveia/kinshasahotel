import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types/hotel';
import { TRANSLATIONS } from '../data/translations';
import { EDITORIAL_EASE, FlagFrance, FlagUK } from './ArchitecturalPrimitives';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#suites', label: t.suites },
    { href: '#gastronomie', label: t.dining },
    { href: '#galerie', label: t.wellness },
    { href: '#localisation', label: t.location },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#142E46]/95 backdrop-blur-md border-b border-[#C8A45D]/30 py-3'
            : 'bg-gradient-to-b from-[#142E46]/85 via-[#142E46]/40 to-transparent border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Brand Wordmark Logo */}
          <a
            href="#hero"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A45D]"
            aria-label="Golden Tulip Kin-Oasis Kinshasa"
          >
            <img
              src="/assets/aistudio/image_71fb15e3_368caf1f.png"
              alt="Golden Tulip Kin-Oasis Kinshasa"
              className="h-6 sm:h-8 w-auto max-w-[140px] sm:max-w-none object-contain"
            />
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-[#F6F4EF]/85 font-medium"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 whitespace-nowrap shrink-0 hover:text-[#F6F4EF] transition-colors"
              >
                <span>{item.label}</span>
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* Zone 3: 2-Language Flag Selector (FR default | EN) + Primary Booking CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center border border-white/15 bg-[#0F2438]/75 rounded-[2px] p-0.5"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('fr')}
                aria-pressed={language === 'fr'}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'fr'
                    ? 'bg-[#C8A45D] text-[#142E46]'
                    : 'text-[#F6F4EF]/75 hover:text-[#F6F4EF]'
                }`}
              >
                <FlagFrance className="w-3.5 h-2.5" />
                <span>FR</span>
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#C8A45D] text-[#142E46]'
                    : 'text-[#F6F4EF]/75 hover:text-[#F6F4EF]'
                }`}
              >
                <FlagUK className="w-3.5 h-2.5" />
                <span>EN</span>
              </button>
            </div>

            <a
              href="#reservation"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
            >
              {t.conciergeCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t.menuLabel}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 text-[#F6F4EF] border border-white/15 rounded-[2px] hover:border-[#C8A45D]/60 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-[62px] z-30 bg-[#142E46]/98 backdrop-blur-lg border-b border-[#C8A45D]/25 px-6 py-8 lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="text-sm uppercase tracking-[0.18em] text-[#F6F4EF] hover:text-[#C8A45D] transition-colors py-1 border-b border-white/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={handleLinkClick}
                className="mt-2 w-full py-3 text-center bg-[#C8A45D] text-[#142E46] text-xs uppercase tracking-[0.18em] font-semibold rounded-[2px] hover:bg-[#D9B978] transition-colors"
              >
                {t.conciergeCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
