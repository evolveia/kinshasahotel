import React, { useMemo, useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import { fr, enUS } from 'date-fns/locale';
import { addDays, differenceInCalendarDays, format } from 'date-fns';
import {
  ArrowRight,
  BedDouble,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { Language } from '../types/hotel';
import { TRANSLATIONS, WHATSAPP_NUMBER } from '../data/translations';
import { RevealBlock } from './ArchitecturalPrimitives';

registerLocale('fr', fr);
registerLocale('en', enUS);

interface ReservationFormSectionProps {
  language: Language;
  onContinueWithConcierge: (summaryText: string) => void;
}

export function ReservationFormSection({
  language,
  onContinueWithConcierge,
}: ReservationFormSectionProps) {
  const t = TRANSLATIONS[language].reservation;
  const suites = TRANSLATIONS[language].suites.items;

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [checkIn, setCheckIn] = useState<Date | null>(() => addDays(today, 2));
  const [checkOut, setCheckOut] = useState<Date | null>(() => addDays(today, 5));
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [categoryId, setCategoryId] = useState<string>(suites[suites.length - 1].id);
  const [submitted, setSubmitted] = useState(false);

  const selectedSuite = suites.find((s) => s.id === categoryId) ?? suites[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const diff = differenceInCalendarDays(checkOut, checkIn);
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const handleCheckInChange = (date: Date | null) => {
    setCheckIn(date);
    setSubmitted(false);
    if (date && (!checkOut || differenceInCalendarDays(checkOut, date) < 1)) {
      setCheckOut(addDays(date, 1));
    }
  };

  const handleCheckOutChange = (date: Date | null) => {
    setCheckOut(date);
    setSubmitted(false);
  };

  const localeObj = language === 'fr' ? fr : enUS;
  const formattedCheckIn = checkIn
    ? format(checkIn, 'dd MMM yyyy', { locale: localeObj })
    : '—';
  const formattedCheckOut = checkOut
    ? format(checkOut, 'dd MMM yyyy', { locale: localeObj })
    : '—';

  const guestSummary =
    children > 0
      ? `${adults} ${t.adultsLabel}, ${children} ${t.childrenLabel}`
      : `${adults} ${t.adultsLabel}`;

  const nightsText = `${nights} ${nights === 1 ? t.nightSingular : t.nightPlural}`;

  const whatsappUrl = useMemo(() => {
    const lines = [
      t.whatsappMessageHeader,
      '',
      `• ${t.categoryLabel}: ${selectedSuite.name}`,
      `• ${t.checkInLabel}: ${formattedCheckIn}`,
      `• ${t.checkOutLabel}: ${formattedCheckOut} (${nightsText})`,
      `• ${t.guestsLabel}: ${guestSummary}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  }, [
    t,
    selectedSuite.name,
    formattedCheckIn,
    formattedCheckOut,
    nightsText,
    guestSummary,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservation"
      className="bg-[#142E46] text-[#F6F4EF] py-20 lg:py-28 border-y border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl pb-12">
          <RevealBlock>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D] font-medium mb-3">
              {t.eyebrow}
            </p>
          </RevealBlock>
          <RevealBlock delay={0.08}>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#F6F4EF] text-balance">
              {t.title} <span className="italic text-[#C8A45D]">{t.titleItalic}</span>
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.16}>
            <p className="mt-4 text-sm sm:text-base text-[#F6F4EF]/75 leading-relaxed">
              {t.subtitle}
            </p>
          </RevealBlock>
        </div>

        {/* High-Fidelity Royal Navy & Champagne Gold Booking Pavilion */}
        <RevealBlock delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="bg-[#0F2438] border border-[#C8A45D]/35 rounded-[2px] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 sm:gap-6 items-end">
              {/* Check-in Date */}
              <div className="xl:col-span-3 min-w-0">
                <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-2.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.checkInLabel}</span>
                </label>
                <DatePicker
                  selected={checkIn}
                  onChange={handleCheckInChange}
                  selectsStart
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={today}
                  locale={language}
                  dateFormat="dd MMM yyyy"
                  calendarClassName="gt-calendar"
                  wrapperClassName="gt-datepicker-wrapper"
                  className="w-full bg-[#142E46] border border-white/15 focus:border-[#C8A45D] focus:outline-none px-4 py-3.5 text-sm text-[#F6F4EF] tabular-nums rounded-[2px] cursor-pointer"
                />
              </div>

              {/* Check-out Date */}
              <div className="xl:col-span-3 min-w-0">
                <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-2.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.checkOutLabel}</span>
                </label>
                <DatePicker
                  selected={checkOut}
                  onChange={handleCheckOutChange}
                  selectsEnd
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
                  locale={language}
                  dateFormat="dd MMM yyyy"
                  calendarClassName="gt-calendar"
                  wrapperClassName="gt-datepicker-wrapper"
                  className="w-full bg-[#142E46] border border-white/15 focus:border-[#C8A45D] focus:outline-none px-4 py-3.5 text-sm text-[#F6F4EF] tabular-nums rounded-[2px] cursor-pointer"
                />
              </div>

              {/* Guests Stepper */}
              <div className="xl:col-span-3 min-w-0">
                <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-2.5">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.guestsLabel}</span>
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {/* Adults */}
                  <div className="flex items-center justify-between gap-1 bg-[#142E46] border border-white/15 px-2.5 py-2.5 rounded-[2px] min-w-0">
                    <span className="text-[11px] text-[#F6F4EF]/75 truncate">{t.adultsLabel}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setAdults((a) => Math.max(1, a - 1));
                          setSubmitted(false);
                        }}
                        aria-label={`Decrease ${t.adultsLabel}`}
                        className="w-6 h-6 flex items-center justify-center border border-white/15 text-[#F6F4EF]/80 hover:border-[#C8A45D] hover:text-[#C8A45D] rounded-[2px] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium tabular-nums min-w-[14px] text-center">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setAdults((a) => Math.min(6, a + 1));
                          setSubmitted(false);
                        }}
                        aria-label={`Increase ${t.adultsLabel}`}
                        className="w-6 h-6 flex items-center justify-center border border-white/15 text-[#F6F4EF]/80 hover:border-[#C8A45D] hover:text-[#C8A45D] rounded-[2px] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between gap-1 bg-[#142E46] border border-white/15 px-2.5 py-2.5 rounded-[2px] min-w-0">
                    <span className="text-[11px] text-[#F6F4EF]/75 truncate">{t.childrenLabel}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setChildren((c) => Math.max(0, c - 1));
                          setSubmitted(false);
                        }}
                        aria-label={`Decrease ${t.childrenLabel}`}
                        className="w-6 h-6 flex items-center justify-center border border-white/15 text-[#F6F4EF]/80 hover:border-[#C8A45D] hover:text-[#C8A45D] rounded-[2px] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium tabular-nums min-w-[14px] text-center">
                        {children}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setChildren((c) => Math.min(4, c + 1));
                          setSubmitted(false);
                        }}
                        aria-label={`Increase ${t.childrenLabel}`}
                        className="w-6 h-6 flex items-center justify-center border border-white/15 text-[#F6F4EF]/80 hover:border-[#C8A45D] hover:text-[#C8A45D] rounded-[2px] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Category */}
              <div className="xl:col-span-3 min-w-0">
                <label
                  htmlFor="reservation-category"
                  className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium mb-2.5"
                >
                  <BedDouble className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.categoryLabel}</span>
                </label>
                <select
                  id="reservation-category"
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(e.target.value);
                    setSubmitted(false);
                  }}
                  className="w-full bg-[#142E46] border border-white/15 focus:border-[#C8A45D] focus:outline-none px-4 py-3.5 text-sm text-[#F6F4EF] rounded-[2px] cursor-pointer"
                >
                  {suites.map((suite) => (
                    <option key={suite.id} value={suite.id} className="bg-[#142E46]">
                      {suite.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stay Summary & Action Footer */}
            <div className="mt-8 pt-7 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F6F4EF]/80">
                <div>
                  <span className="text-[#C8A45D] uppercase tracking-[0.14em] text-[11px] mr-2">
                    {t.nightsLabel}:
                  </span>
                  <span className="font-medium tabular-nums text-[#F6F4EF]">{nightsText}</span>
                </div>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <div className="tabular-nums">
                  {formattedCheckIn} → {formattedCheckOut}
                </div>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <div>{selectedSuite.name}</div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onContinueWithConcierge(
                      `${selectedSuite.name} · ${formattedCheckIn} → ${formattedCheckOut} (${nightsText}) · ${guestSummary}`
                    )
                  }
                  className="px-5 py-3.5 border border-white/25 text-[#F6F4EF] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors text-xs uppercase tracking-[0.16em] font-medium rounded-[2px] whitespace-nowrap cursor-pointer"
                >
                  {t.submitConcierge}
                </button>

                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] whitespace-nowrap cursor-pointer"
                >
                  <span>{t.submitWhatsapp}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Confirmed State with Direct WhatsApp Handoff */}
            {submitted && (
              <div className="mt-6 pt-5 border-t border-[#C8A45D]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm text-[#F6F4EF]">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0" />
                  <span>
                    {t.confirmedBadge}:{' '}
                    <strong className="font-medium text-[#C8A45D]">
                      {selectedSuite.name}
                    </strong>{' '}
                    ({formattedCheckIn} → {formattedCheckOut} · {guestSummary})
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] whitespace-nowrap shrink-0"
                >
                  <span>{t.submitWhatsapp}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </form>
        </RevealBlock>
      </div>
    </section>
  );
}
