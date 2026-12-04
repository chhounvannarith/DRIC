import React from 'react';
import { ArrowRight, Bell, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES, INSTITUTION_INFO, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institutional';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#082454]">
      {/* Full-width institutional banner image with measured blue-red gradient scrim */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        <img
          src={IMAGES.heroHeadquarters}
          alt={INSTITUTION_INFO.fullName[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Primary institutional gradient overlay (blue dominant with crimson accent) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(115deg, rgba(3, 64, 155, 0.92) 0%, rgba(18, 60, 131, 0.84) 50%, rgba(199, 21, 17, 0.72) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle architectural hairline grid accent */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-semibold tracking-wider text-white/90 mb-4 flex items-center gap-2.5"
            >
              <span className="inline-block w-6 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.hero.kicker[lang]}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2rem,4vw,3.35rem)] font-bold text-white leading-[1.22] tracking-tight mb-3"
            >
              {INSTITUTION_INFO.fullName[lang]}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl font-medium text-white/95 mb-5 leading-snug max-w-2xl"
            >
              {UI_COPY.hero.headline[lang]}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] sm:text-base text-white/85 leading-relaxed max-w-2xl mb-8"
            >
              {UI_COPY.hero.intro[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C71511] hover:bg-[#a9110e] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#announcements"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/30 text-white text-sm font-semibold backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Bell className="w-4 h-4" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Operational Utility Strip anchored cleanly below hero banner */}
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
