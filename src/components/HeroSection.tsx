import React, { useEffect, useState, useCallback } from 'react';
import {
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, INSTITUTION_INFO, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institutional';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || isHovered || prefersReduced) return;

    const timer = window.setInterval(goToNext, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, goToNext]);

  const activeSlide = HERO_SLIDES[currentIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#082454]">
      {/* Full-width institutional hero slider with measured blue-red gradient scrim */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={lang === 'km' ? 'ស្លាយបង្ហាញព័ត៌មានសំខាន់ៗ' : 'Featured institutional highlights'}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative min-h-[540px] lg:min-h-[600px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        {/* Animated Slide Background Image */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={activeSlide.id}
            src={activeSlide.imageUrl}
            alt={activeSlide.title[lang]}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Primary institutional gradient overlay (blue dominant with crimson accent) */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(115deg, rgba(3, 64, 155, 0.92) 0%, rgba(18, 60, 131, 0.84) 50%, rgba(199, 21, 17, 0.72) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle architectural hairline grid accent */}
        <div
          className="absolute inset-0 z-[2] opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          aria-hidden="true"
        />

        {/* Slide Copy & Actions */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-18 sm:pb-24 lg:py-24">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSlide.id}-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs sm:text-sm font-semibold tracking-wider text-white/90 mb-4 flex items-center gap-2.5">
                  <span className="inline-block w-6 h-[2px] bg-[#C71511]" aria-hidden="true" />
                  <span>{activeSlide.kicker[lang]}</span>
                </p>

                <h1 className="text-[clamp(1.95rem,4vw,3.3rem)] font-bold text-white leading-[1.22] tracking-tight mb-3">
                  {activeSlide.title[lang]}
                </h1>

                <p className="text-lg sm:text-xl font-medium text-white/95 mb-5 leading-snug max-w-2xl">
                  {activeSlide.headline[lang]}
                </p>

                <p className="text-[15px] sm:text-base text-white/85 leading-relaxed max-w-2xl mb-8">
                  {activeSlide.intro[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={activeSlide.primaryCtaHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C71511] hover:bg-[#a9110e] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{activeSlide.primaryCtaLabel[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={activeSlide.secondaryCtaHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/30 text-white text-sm font-semibold backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Bell className="w-4 h-4" />
                    <span>{activeSlide.secondaryCtaLabel[lang]}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slider Controls Bar (Indicators, Counter, Prev/Next, Play/Pause) */}
        <div className="absolute bottom-5 inset-x-0 z-20">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Progress / Slide Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label={lang === 'km' ? 'ជ្រើសរើសស្លាយ' : 'Choose slide'}>
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${lang === 'km' ? 'ស្លាយទី' : 'Slide'} ${idx + 1}: ${slide.title[lang]}`}
                    onClick={() => setCurrentIndex(idx)}
                    className="py-2 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                  >
                    <span
                      className={`block h-1.5 rounded-sm transition-all duration-300 ${
                        isActive ? 'w-10 bg-[#C71511]' : 'w-5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="ml-2 font-mono text-xs font-semibold text-white/85 tabular-nums">
                0{currentIndex + 1} / 0{totalSlides}
              </span>
            </div>

            {/* Arrow & Pause Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={
                  isPaused
                    ? lang === 'km'
                      ? 'បន្តបង្ហាញស្លាយស្វ័យប្រវត្តិ'
                      : 'Resume slideshow'
                    : lang === 'km'
                    ? 'ផ្អាកស្លាយស្វ័យប្រវត្តិ'
                    : 'Pause slideshow'
                }
                className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={goToPrev}
                aria-label={lang === 'km' ? 'ស្លាយមុន' : 'Previous slide'}
                className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label={lang === 'km' ? 'ស្លាយបន្ទាប់' : 'Next slide'}
                className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Utility Strip anchored cleanly below hero slider */}
      <div className="relative z-10 bg-white border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5EAF3]">
            <div className="py-4 sm:pr-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] text-[#03409B] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#263449]/60">
                  {UI_COPY.hero.ribbon.hoursLabel[lang]}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-[#263449] truncate tabular-nums">
                  {INSTITUTION_INFO.hours[lang]}
                </p>
              </div>
            </div>

            <div className="py-4 sm:px-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] text-[#03409B] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#263449]/60">
                  {UI_COPY.hero.ribbon.phoneLabel[lang]}
                </p>
                <a
                  href={`tel:${INSTITUTION_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-xs sm:text-[13px] font-semibold text-[#03409B] hover:underline truncate block tabular-nums"
                >
                  {INSTITUTION_INFO.phone}
                </a>
              </div>
            </div>

            <div className="py-4 sm:pr-6 lg:px-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] text-[#03409B] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#263449]/60">
                  {UI_COPY.hero.ribbon.emailLabel[lang]}
                </p>
                <a
                  href={`mailto:${INSTITUTION_INFO.email}`}
                  className="text-xs sm:text-[13px] font-semibold text-[#03409B] hover:underline truncate block"
                >
                  {INSTITUTION_INFO.email}
                </a>
              </div>
            </div>

            <div className="py-4 sm:pl-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#C71511]/8 border border-[#C71511]/20 text-[#C71511] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#263449]/60">
                  {UI_COPY.hero.ribbon.locationLabel[lang]}
                </p>
                <a
                  href="#contact"
                  className="text-xs sm:text-[13px] font-semibold text-[#263449] hover:text-[#03409B] truncate block"
                >
                  {UI_COPY.hero.ribbon.locationShort[lang]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
