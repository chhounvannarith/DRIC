import { useEffect, useState } from 'react';
import { AboutAndLeadershipSection } from './components/AboutAndLeadershipSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { EventsSection } from './components/EventsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsAndGallerySection } from './components/NewsAndGallerySection';
import { SearchModal, SearchTarget } from './components/SearchModal';
import { Language } from './types/institutional';

export default function App() {
  const [lang, setLang] = useState<Language>('km');
  const [searchOpen, setSearchOpen] = useState(false);

  const [selectedAnnId, setSelectedAnnId] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'km'
        ? 'ស្ថាប័ន ម.ស.ក | គេហទំព័រផ្លូវការ'
        : 'M.S.K. Institution | Official Institutional Portal';
  }, [lang]);

  const handleSearchNavigate = (target: SearchTarget) => {
    const el = document.getElementById(target.section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (target.section === 'announcements') setSelectedAnnId(target.itemId);
    if (target.section === 'events') setSelectedEventId(target.itemId);
    if (target.section === 'activities') setSelectedActivityId(target.itemId);
    if (target.section === 'news') setSelectedNewsId(target.itemId);
    if (target.section === 'structure') setSelectedDeptId(target.itemId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#263449]">
      <Header
        lang={lang}
        onToggleLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} />

        <AnnouncementsSection
          lang={lang}
          selectedIdFromSearch={selectedAnnId}
          onClearSearchSelection={() => setSelectedAnnId(null)}
        />

        <EventsSection
          lang={lang}
          selectedIdFromSearch={selectedEventId}
          onClearSearchSelection={() => setSelectedEventId(null)}
        />

        <ActivitiesSection
          lang={lang}
          selectedIdFromSearch={selectedActivityId}
          onClearSearchSelection={() => setSelectedActivityId(null)}
        />

        <AboutAndLeadershipSection
          lang={lang}
          selectedDepartmentId={selectedDeptId}
          onClearSearchSelection={() => setSelectedDeptId(null)}
        />

        <NewsAndGallerySection
          lang={lang}
          selectedNewsId={selectedNewsId}
          onClearSearchSelection={() => setSelectedNewsId(null)}
        />

        <ContactAndFooter lang={lang} />
      </main>

      <SearchModal
        lang={lang}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTarget={handleSearchNavigate}
      />
    </div>
  );
}
