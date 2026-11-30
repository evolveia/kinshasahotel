import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { Building2 } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C8A45D] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 28,
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ArchitecturalImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  fallbackSrc,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  hoverZoom = true,
  priority = false,
}: ArchitecturalImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setLoaded(false);
    } else {
      setFailed(true);
      setLoaded(true);
    }
  };

  return (
    <motion.div
      initial={{ clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.2 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
      className={`relative overflow-hidden bg-[#0F2438] ${aspectClass} ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 shimmer-placeholder z-10 pointer-events-none"
        />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#142E46] via-[#1B3C5B] to-[#0F2438] p-6 text-center">
          <Building2 className="w-8 h-8 text-[#C8A45D] mb-3 opacity-80" strokeWidth={1.25} />
          <span className="font-serif text-lg text-[#F6F4EF]/90 tracking-wide">{alt}</span>
        </div>
      ) : (
        <motion.img
          src={currentSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          initial={{ scale: 1.08, opacity: 0 }}
          whileInView={{ scale: 1, opacity: loaded ? 1 : 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            hoverZoom ? 'group-hover:scale-105' : ''
          } ${imgClassName}`}
        />
      )}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  label,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState<string>(decimals > 0 ? (0).toFixed(decimals) : '0');

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(decimals > 0 ? value.toFixed(decimals) : value.toString());
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, decimals]);

  return (
    <div ref={ref} className="pt-5 border-t border-black/10">
      <div className="font-serif text-4xl md:text-5xl font-normal text-[#1A1A1A] tabular-nums tracking-tight">
        {display}
        <span className="text-[#C8A45D]">{suffix}</span>
      </div>
      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#5A5A5A] font-medium">
        {label}
      </p>
    </div>
  );
}

export function FlagFrance({ className = 'w-4 h-3' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 3 2"
      aria-hidden="true"
      className={`${className} rounded-[1px] shrink-0 shadow-xs`}
    >
      <rect width="1" height="2" x="0" fill="#002395" />
      <rect width="1" height="2" x="1" fill="#FFFFFF" />
      <rect width="1" height="2" x="2" fill="#ED2939" />
    </svg>
  );
}

export function FlagUK({ className = 'w-4 h-3' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className={`${className} rounded-[1px] shrink-0 shadow-xs`}
    >
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="11" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
