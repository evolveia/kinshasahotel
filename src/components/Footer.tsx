import React from 'react';
import { Language } from '../types/hotel';
import { GOOGLE_MAPS_URL, TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
}

function IconX({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconFacebook({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.9.2-1.5 1.5-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.5v3h2.7v8h3.3z" />
    </svg>
  );
}

function IconInstagram({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconTikTok({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52V6.94a4.85 4.85 0 0 1-1-.25z" />
    </svg>
  );
}

export function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language].footer;
  const nav = TRANSLATIONS[language].nav;
  const location = TRANSLATIONS[language].location;
  const year = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'X (Twitter)',
      href: 'https://x.com/goldentulip',
      icon: <IconX className="w-4 h-4" />,
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/GoldenTulipHotels',
      icon: <IconFacebook className="w-4 h-4" />,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/goldentuliphotels',
      icon: <IconInstagram className="w-4 h-4" />,
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@goldentuliphotels',
      icon: <IconTikTok className="w-4 h-4" />,
    },
  ];

  return (
    <footer className="bg-[#142E46] text-[#F6F4EF] border-t border-white/10 pt-20 pb-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand & Social Media Column */}
          <div className="md:col-span-4 min-w-0">
            <img
              src="/assets/aistudio/image_71fb15e3_368caf1f.png"
              alt="Golden Tulip Kin-Oasis Kinshasa"
              className="h-8 sm:h-9 w-auto object-contain"
            />
            <p className="mt-5 text-sm text-[#F6F4EF]/70 leading-relaxed max-w-xs">
              {t.tagline}
            </p>

            {/* Social Media Links: X, Facebook, Instagram, TikTok */}
            <div className="mt-7">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-3">
                {t.followUs}
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 flex items-center justify-center border border-white/15 bg-[#0F2438] text-[#F6F4EF]/80 hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors rounded-[2px]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Address Column */}
          <div className="md:col-span-3 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-4">
              {t.addressTitle}
            </p>
            <p className="text-sm text-[#F6F4EF]/80 leading-relaxed">
              {location.addressValue}
            </p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs uppercase tracking-[0.16em] text-[#C8A45D] hover:text-[#D9B978] transition-colors"
            >
              {location.openMaps}
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-4">
              {t.navigationTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F6F4EF]/75">
              <li>
                <a href="#suites" className="hover:text-[#C8A45D] transition-colors">
                  {nav.suites}
                </a>
              </li>
              <li>
                <a href="#gastronomie" className="hover:text-[#C8A45D] transition-colors">
                  {nav.dining}
                </a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-[#C8A45D] transition-colors">
                  {nav.wellness}
                </a>
              </li>
              <li>
                <a href="#localisation" className="hover:text-[#C8A45D] transition-colors">
                  {nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Stay Info Column */}
          <div className="md:col-span-3 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-4">
              {t.stayInfoTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F6F4EF]/75">
              <li>{t.checkInOut}</li>
              <li>{t.complimentary}</li>
              <li>{t.airportNote}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F4EF]/50">
          <p>
            © {year} {t.rights}
          </p>
          <p className="uppercase tracking-[0.18em] text-[#C8A45D]/70">
            Kinshasa · République Démocratique du Congo
          </p>
        </div>
      </div>
    </footer>
  );
}
