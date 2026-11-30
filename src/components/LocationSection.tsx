import React from 'react';
import { ExternalLink, MapPin, Plane } from 'lucide-react';
import { Language } from '../types/hotel';
import { GOOGLE_MAPS_URL, TRANSLATIONS } from '../data/translations';
import { RevealBlock } from './ArchitecturalPrimitives';

interface LocationSectionProps {
  language: Language;
}

export function LocationSection({ language }: LocationSectionProps) {
  const t = TRANSLATIONS[language].location;

  return (
    <section id="localisation" className="bg-[#F6F4EF] text-[#1A1A1A] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Address, Google Maps CTA & Real Distances */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between">
            <div>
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
                <div className="mt-8 pt-6 border-t border-black/10">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A5A5A] mb-2">
                    {t.addressLabel}
                  </p>
                  <p className="text-base font-medium text-[#1A1A1A] leading-relaxed flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                    <span>{t.addressValue}</span>
                  </p>

                  <div className="mt-6">
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#142E46] text-[#F6F4EF] hover:bg-[#C8A45D] hover:text-[#142E46] transition-colors text-xs uppercase tracking-[0.18em] font-medium rounded-[2px]"
                    >
                      <span>{t.openMaps}</span>
                      <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* Landmarks & Distances */}
            <RevealBlock delay={0.24}>
              <div className="mt-10 pt-8 border-t border-black/10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B6F35] font-medium mb-4">
                  {t.distancesTitle}
                </p>
                <ul className="divide-y divide-black/10">
                  {t.landmarks.map((landmark) => (
                    <li
                      key={landmark.name}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <span className="text-sm font-medium text-[#1A1A1A]">
                          {landmark.name}
                        </span>
                        {landmark.note && (
                          <span className="block text-xs text-[#5A5A5A] mt-0.5">
                            {landmark.note}
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-medium text-[#8B6F35] tabular-nums whitespace-nowrap shrink-0">
                        {landmark.distance}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 flex items-center gap-2 text-xs text-[#5A5A5A]">
                  <Plane className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
                  <span>{t.transferNote}</span>
                </p>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Embedded Interactive Map centered on Cité Kin-Oasis / Kinshasa */}
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <RevealBlock delay={0.15} className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-full border border-black/15 bg-[#E8E4DA] rounded-[2px] overflow-hidden">
                <iframe
                  title="Golden Tulip Kin-Oasis Kinshasa Map"
                  src="https://maps.google.com/maps?q=Golden%20Tulip%20Kin-Oasis%20Kinshasa%2C%20Avenue%20Kasa-Vubu%2C%20Kinshasa&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[420px] border-0 grayscale-[20%] contrast-[1.03]"
                  allowFullScreen
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
