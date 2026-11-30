import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, RotateCcw, Send, ExternalLink, X } from 'lucide-react';
import { ConciergeLead, Language } from '../types/hotel';
import { TRANSLATIONS, WHATSAPP_NUMBER } from '../data/translations';
import { EDITORIAL_EASE } from './ArchitecturalPrimitives';

type StepKey = 'name' | 'email' | 'phone' | 'request' | 'dates' | 'guests' | 'summary';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface ConciergeChatbotProps {
  language: Language;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  prefilledTopic: string | null;
  onClearPrefilledTopic: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ConciergeChatbot({
  language,
  isOpen,
  onToggle,
  prefilledTopic,
  onClearPrefilledTopic,
}: ConciergeChatbotProps) {
  const t = TRANSLATIONS[language].concierge;

  const [step, setStep] = useState<StepKey>('name');
  const [lead, setLead] = useState<ConciergeLead>({
    fullName: '',
    email: '',
    phone: '',
    request: '',
    dates: '',
    guests: '',
  });
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-welcome',
      sender: 'bot',
      text: TRANSLATIONS[language].concierge.prompts.welcome,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);

  // Scroll to bottom on new messages or typing state
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, step, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && step !== 'summary') {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  // Update initial greeting if user switches language before entering any answer
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'init-welcome') {
      setMessages([
        {
          id: 'init-welcome',
          sender: 'bot',
          text: t.prompts.welcome,
        },
      ]);
    }
  }, [language, t.prompts.welcome, messages.length]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const pushBotReply = (text: string, nextStep?: StepKey) => {
    setIsTyping(true);
    if (typingTimerRef.current) {
      window.clearTimeout(typingTimerRef.current);
    }
    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}-${Math.random()}`, sender: 'bot', text },
      ]);
      if (nextStep) {
        setStep(nextStep);
      }
    }, 520);
  };

  const handleRestart = () => {
    if (typingTimerRef.current) {
      window.clearTimeout(typingTimerRef.current);
    }
    setIsTyping(false);
    setStep('name');
    setLead({
      fullName: '',
      email: '',
      phone: '',
      request: '',
      dates: '',
      guests: '',
    });
    setInputValue('');
    onClearPrefilledTopic();
    setMessages([
      {
        id: 'init-welcome',
        sender: 'bot',
        text: TRANSLATIONS[language].concierge.prompts.welcome,
      },
    ]);
  };

  const processUserInput = (rawText: string) => {
    const value = rawText.trim();
    if (!value || isTyping || step === 'summary') return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}-${Math.random()}`, sender: 'user', text: value },
    ]);
    setInputValue('');

    if (step === 'name') {
      const updated = { ...lead, fullName: value };
      setLead(updated);
      pushBotReply(t.prompts.askEmail.replace('{name}', value), 'email');
      return;
    }

    if (step === 'email') {
      if (!EMAIL_REGEX.test(value)) {
        pushBotReply(t.prompts.invalidEmail);
        return;
      }
      const updated = { ...lead, email: value };
      setLead(updated);
      pushBotReply(t.prompts.askPhone, 'phone');
      return;
    }

    if (step === 'phone') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        pushBotReply(t.prompts.invalidPhone);
        return;
      }
      const updated = { ...lead, phone: value };
      setLead(updated);
      pushBotReply(t.prompts.askRequest, 'request');
      return;
    }

    if (step === 'request') {
      const updated = { ...lead, request: value };
      setLead(updated);
      onClearPrefilledTopic();
      pushBotReply(t.prompts.askDates, 'dates');
      return;
    }

    if (step === 'dates') {
      const updated = { ...lead, dates: value };
      setLead(updated);
      pushBotReply(t.prompts.askGuests, 'guests');
      return;
    }

    if (step === 'guests') {
      const updated = { ...lead, guests: value };
      setLead(updated);
      pushBotReply(
        t.prompts.summaryIntro.replace('{name}', updated.fullName),
        'summary'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processUserInput(inputValue);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      t.whatsappHeader,
      '',
      `• ${t.summary.name}: ${lead.fullName}`,
      `• ${t.summary.email}: ${lead.email}`,
      `• ${t.summary.phone}: ${lead.phone}`,
      `• ${t.summary.request}: ${lead.request}`,
      `• ${t.summary.dates}: ${lead.dates}`,
      `• ${t.summary.guests}: ${lead.guests}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const quickReplyOptions: string[] = (() => {
    if (isTyping) return [];
    if (step === 'request') {
      return prefilledTopic
        ? [prefilledTopic, ...t.quickRequests.filter((item) => item !== prefilledTopic)]
        : t.quickRequests;
    }
    if (step === 'dates') {
      return language === 'fr'
        ? ['Ce week-end', 'La semaine prochaine', 'Dates flexibles']
        : ['This weekend', 'Next week', 'Flexible dates'];
    }
    if (step === 'guests') {
      return language === 'fr'
        ? ['1 Adulte', '2 Adultes', '2 Adultes + 1 Enfant']
        : ['1 Adult', '2 Adults', '2 Adults + 1 Child'];
    }
    return [];
  })();

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => onToggle(!isOpen)}
          aria-expanded={isOpen}
          aria-label={t.buttonLabel}
          className="group flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-3.5 bg-[#142E46] text-[#F6F4EF] border border-[#C8A45D]/60 hover:border-[#C8A45D] hover:bg-[#0F2438] shadow-2xl transition-all duration-300 rounded-[2px] cursor-pointer"
        >
          <span className="flex items-center justify-center w-6 h-6 bg-[#C8A45D] text-[#142E46] rounded-[2px]">
            {isOpen ? (
              <X className="w-4 h-4" strokeWidth={2} />
            ) : (
              <MessageSquare className="w-3.5 h-3.5" strokeWidth={2} />
            )}
          </span>
          <span className="text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap">
            {t.buttonLabel}
          </span>
        </button>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label={t.title}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed bottom-20 right-4 sm:right-5 z-50 w-[390px] max-w-[calc(100vw-2rem)] h-[560px] max-h-[calc(100vh-7rem)] bg-[#142E46] border border-[#C8A45D]/40 shadow-2xl rounded-[2px] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#0F2438] border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 bg-[#F6F4EF] rounded-[2px] p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/aistudio/image_ff2140ad_38b2f2fb.png"
                    alt="Golden Tulip"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-lg text-[#F6F4EF] leading-tight truncate">
                    {t.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#C8A45D] truncate">
                    {t.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleRestart}
                  title={t.restart}
                  aria-label={t.restart}
                  className="p-2 text-[#F6F4EF]/65 hover:text-[#C8A45D] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggle(false)}
                  aria-label="Close"
                  className="p-2 text-[#F6F4EF]/65 hover:text-[#F6F4EF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Pre-selected Topic Hint if triggered from a Suite/Dining button */}
            {prefilledTopic && step !== 'request' && step !== 'summary' && (
              <div className="px-5 py-2 bg-[#C8A45D]/10 border-b border-[#C8A45D]/20 text-[11px] text-[#C8A45D] tracking-wide truncate shrink-0">
                {language === 'fr' ? 'Sélection :' : 'Selected:'} {prefilledTopic}
              </div>
            )}

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto concierge-scroll px-5 py-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed rounded-[2px] ${
                      msg.sender === 'user'
                        ? 'bg-[#C8A45D] text-[#142E46] font-medium'
                        : 'bg-[#0F2438] text-[#F6F4EF]/90 border border-white/10'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Realistic Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#0F2438] border border-white/10 px-4 py-3 rounded-[2px] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]/80 animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]/80 animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]/80 animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {/* Quick Replies */}
              {quickReplyOptions.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {quickReplyOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => processUserInput(option)}
                      className="text-left text-xs px-3 py-2 border border-[#C8A45D]/40 bg-[#0F2438] text-[#F6F4EF]/90 hover:border-[#C8A45D] hover:bg-[#C8A45D]/15 transition-colors rounded-[2px] cursor-pointer"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {/* Final Summary Card & WhatsApp CTA */}
              {step === 'summary' && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="bg-[#0F2438] border border-[#C8A45D]/40 rounded-[2px] p-5 space-y-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium pb-3 border-b border-white/10">
                    {t.summary.title}
                  </p>

                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.name}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right">{lead.fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.email}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right break-all">{lead.email}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.phone}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right tabular-nums">{lead.phone}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.request}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right">{lead.request}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.dates}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right">{lead.dates}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#F6F4EF]/55 shrink-0">{t.summary.guests}</dt>
                      <dd className="text-[#F6F4EF] font-medium text-right">{lead.guests}</dd>
                    </div>
                  </dl>

                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] transition-colors text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px]"
                    >
                      <span>{t.summary.sendWhatsapp}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className="w-full py-2 text-[11px] uppercase tracking-[0.16em] text-[#F6F4EF]/60 hover:text-[#F6F4EF] transition-colors cursor-pointer"
                    >
                      {t.summary.editRestart}
                    </button>
                  </div>
                </motion.div>
              )}

              <div ref={threadEndRef} />
            </div>

            {/* Free-Text Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#0F2438] border-t border-white/10 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={step === 'summary'}
                placeholder={step === 'summary' ? t.summary.title : t.placeholder}
                className="flex-1 bg-[#142E46] border border-white/15 focus:border-[#C8A45D] focus:outline-none px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/40 rounded-[2px] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping || step === 'summary'}
                aria-label={t.send}
                className="px-3.5 py-2.5 bg-[#C8A45D] text-[#142E46] hover:bg-[#D9B978] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-[2px] cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
