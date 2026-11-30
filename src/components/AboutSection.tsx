import React from 'react';
import { Clock, ShieldCheck, Wifi } from 'lucide-react';
import { Language } from '../types/hotel';
import { HOTEL_IMAGES, TRANSLATIONS } from '../data/translations';
import { AnimatedCounter, ArchitecturalImage, RevealBlock } from './ArchitecturalPrimitives';

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  const t = TRANSLATIONS[language].about;

  return (
    <section id="apropos" className="bg-[#F6F4EF] text-[#1A1A1A] py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 min-w-0">
            <RevealBlock>
              <div className="flex items-center gap-5 mb-8">
                <img
                  src="/assets/aistudio/image_ff2140ad_38b2f2fb.png"
                  alt="Emblème Golden Tulip"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
                <div className="h-10 w-[1px] bg-black/15" aria-hidden="true" />
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B6F35] font-medium">
                  {t.eyebrow}
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1}>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
                {t.title}{' '}
                <span className="italic text-[#9A7A3A]">{t.titleItalic}</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.2}>
              <p className="mt-6 text-base sm:text-lg text-[#1A1A1A]/85 leading-relaxed font-normal">
                {t.lead}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                {t.body}
              </p>
            </RevealBlock>

            {/* Check-in / Check-out / Complimentary Architectural Strip */}
            <RevealBlock delay={0.3}>
              <div className="mt-10 pt-8 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C8A45D]" />
                    <span>{t.checkInLabel}</span>
                  </div>
                  <p className="text-sm font-medium text-[#1A1A1A] tabular-nums">
                    {t.checkInValue}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C8A45D]" />
                    <span>{t.checkOutLabel}</span>
                  </div>
                  <p className="text-sm font-medium text-[#1A1A1A] tabular-nums">
                    {t.checkOutValue}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                    <Wifi className="w-3.5 h-3.5 text-[#C8A45D]" />
                    <span>{t.perksLabel}</span>
                  </div>
                  <p className="text-sm font-medium text-[#1A1A1A]">
                    {t.perksValue}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Right Architectural Visual */}
          <div className="lg:col-span-6">
            <ArchitecturalImage
              src={HOTEL_IMAGES.realExterior}
              fallbackSrc={HOTEL_IMAGES.genExterior}
              alt="Golden Tulip Kin-Oasis Kinshasa Architecture"
              aspectClass="aspect-[4/3]"
              className="rounded-[2px]"
            />
          </div>
        </div>

        {/* 4 Animated Key Metrics */}
        <div className="mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <AnimatedCounter
            value={t.stats.rating.value}
            decimals={t.stats.rating.decimals}
            suffix={t.stats.rating.suffix}
            label={t.stats.rating.label}
          />
          <AnimatedCounter
            value={t.stats.events.value}
            decimals={t.stats.events.decimals}
            suffix={t.stats.events.suffix}
            label={t.stats.events.label}
          />
          <AnimatedCounter
            value={t.stats.service.value}
            decimals={t.stats.service.decimals}
            suffix={t.stats.service.suffix}
            label={t.stats.service.label}
          />
          <AnimatedCounter
            value={t.stats.airport.value}
            decimals={t.stats.airport.decimals}
            suffix={t.stats.airport.suffix}
            label={t.stats.airport.label}
          />
        </div>
      </div>
    </section>
  );
}
