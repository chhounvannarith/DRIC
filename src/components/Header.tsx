import React, { useState, useEffect } from 'react';
import { Menu, Search, X, Globe } from 'lucide-react';
import { INSTITUTION_INFO, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institutional';
import { BrandEmblem } from './BrandEmblem';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onToggleLang, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: UI_COPY.nav.home[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#structure', label: UI_COPY.nav.structure[lang] },
    { href: '#announcements', label: UI_COPY.nav.announcements[lang] },
    { href: '#events', label: UI_COPY.nav.events[lang] },
    { href: '#activities', label: UI_COPY.nav.activities[lang] },
    { href: '#news', label: UI_COPY.nav.news[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#E5EAF3] shadow-[0_4px_20px_rgba(3,64,155,0.06)]'
          : 'bg-white border-[#E5EAF3]'
      }`}
    >
      {/* Subtle 2px institutional top accent line */}
      <div className="h-[3px] w-full brand-gradient" aria-hidden="true" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Title — Single Line */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B] rounded-lg py-1"
        >
          <BrandEmblem className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <span className="text-[16px] sm:text-[17px] font-bold tracking-tight text-[#03409B] whitespace-nowrap">
            {INSTITUTION_INFO.shortTitle[lang]}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={lang === 'km' ? 'ម៉ឺនុយគោល' : 'Main Navigation'}
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-[13px] xl:text-[13.5px] font-medium text-[#263449] hover:text-[#03409B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-0 after:h-[2px] after:bg-[#C71511] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Search Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={lang === 'km' ? 'ស្វែងរកក្នុងគេហទំព័រ' : 'Search institutional portal'}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#E5EAF3] bg-[#F4F7FC] text-[#263449] hover:text-[#03409B] hover:border-[#03409B]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B]"
          >
            <Search className="w-4 h-4" />
          </button>

          <div
            role="group"
            aria-label={lang === 'km' ? 'ប្ដូរភាសា' : 'Language Switcher'}
            className="flex items-center p-1 bg-[#F4F7FC] border border-[#E5EAF3] rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLang('km')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[30px] flex items-center gap-1 ${
                lang === 'km'
                  ? 'bg-[#03409B] text-white shadow-xs'
                  : 'text-[#263449] hover:text-[#03409B]'
              }`}
            >
              <Globe className="w-3 h-3 hidden sm:inline" aria-hidden="true" />
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[30px] ${
                lang === 'en'
                  ? 'bg-[#03409B] text-white shadow-xs'
                  : 'text-[#263449] hover:text-[#03409B]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'km' ? 'បើកម៉ឺនុយ' : 'Toggle menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-[#E5EAF3] text-[#263449] hover:bg-[#F4F7FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5EAF3] bg-white px-4 py-4 shadow-lg">
          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3.5 py-3 rounded-lg text-sm font-medium text-[#263449] bg-[#F4F7FC] hover:bg-[#03409B] hover:text-white transition-colors min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
