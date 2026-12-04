import React, { useState, useEffect } from 'react';
import { AlertCircle, ArrowRight, Calendar, FileText, X } from 'lucide-react';
import { ANNOUNCEMENTS, UI_COPY } from '../data/institutionalData';
import { AnnouncementCategory, AnnouncementItem, Language } from '../types/institutional';
import { InstitutionalImage } from './BrandEmblem';

interface AnnouncementsSectionProps {
  lang: Language;
  selectedIdFromSearch?: string | null;
  onClearSearchSelection?: () => void;
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({
  lang,
  selectedIdFromSearch,
  onClearSearchSelection,
}) => {
  const [filter, setFilter] = useState<AnnouncementCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [activeAnnouncement, setActiveAnnouncement] = useState<AnnouncementItem | null>(null);

  useEffect(() => {
    if (selectedIdFromSearch) {
      const match = ANNOUNCEMENTS.find((item) => item.id === selectedIdFromSearch);
      if (match) {
        setActiveAnnouncement(match);
      }
      onClearSearchSelection?.();
    }
  }, [selectedIdFromSearch, onClearSearchSelection]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveAnnouncement(null);
    };
    if (activeAnnouncement) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAnnouncement]);

  const categories: { id: AnnouncementCategory; label: { km: string; en: string } }[] = [
    { id: 'all', label: { km: 'ទាំងអស់', en: 'All' } },
    { id: 'urgent', label: { km: 'សំខាន់បន្ទាន់', en: 'Urgent' } },
    { id: 'administrative', label: { km: 'រដ្ឋបាល', en: 'Administrative' } },
    { id: 'programs', label: { km: 'កម្មវិធី', en: 'Programs' } },
    { id: 'procurement', label: { km: 'លទ្ធកម្ម', en: 'Procurement' } },
  ];

  const categoryNames: Record<Exclude<AnnouncementCategory, 'all'>, { km: string; en: string }> = {
    urgent: { km: 'សំខាន់បន្ទាន់', en: 'Urgent' },
    administrative: { km: 'រដ្ឋបាល', en: 'Administrative' },
    programs: { km: 'កម្មវិធី', en: 'Programs' },
    procurement: { km: 'លទ្ធកម្ម', en: 'Procurement' },
  };

  const filtered = ANNOUNCEMENTS.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const featured =
    filter === 'all' ? filtered.find((a) => a.isFeatured) || filtered[0] : filtered[0];
  const rest = filtered.filter((a) => a.id !== featured?.id);
  const visibleRest = showAll ? rest : rest.slice(0, 3);

  return (
    <section id="announcements" className="py-16 sm:py-20 bg-[#F4F7FC] border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.sections.announcements.kicker[lang]}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.announcements.title[lang]}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#263449]/75 mt-2 max-w-2xl">
              {UI_COPY.sections.announcements.subtitle[lang]}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'km' ? 'ប្រភេទសេចក្ដីជូនដំណឹង' : 'Announcement categories'}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E5EAF3] rounded-lg self-start lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat.id
                    ? 'bg-[#03409B] text-white'
                    : 'text-[#263449] hover:bg-[#F4F7FC] hover:text-[#03409B]'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Announcement */}
        {featured && (
          <article className="bg-white rounded-xl border border-[#E5EAF3] overflow-hidden shadow-[0_6px_24px_rgba(3,64,155,0.05)] mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-[#082454]">
                <InstitutionalImage
                  src={featured.imageUrl}
                  alt={featured.title[lang]}
                  fallbackTitle={featured.title[lang]}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-4">
                    {featured.isUrgent && (
                      <>
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#C71511]">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {UI_COPY.sections.announcements.urgentLabel[lang]}
                        </span>
                        <span className="text-[#263449]/30" aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="font-semibold text-[#03409B]">
                      {categoryNames[featured.category][lang]}
                    </span>
                    <span className="text-[#263449]/30" aria-hidden="true">·</span>
                    <span className="text-[#263449]/70 tabular-nums">{featured.date[lang]}</span>
                    <span className="text-[#263449]/30" aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] text-[#263449]/65 tabular-nums">
                      {featured.referenceCode}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                    {featured.title[lang]}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#263449]/80 leading-relaxed mb-6">
                    {featured.summary[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5EAF3] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#263449]/70">
                    {featured.issuer[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveAnnouncement(featured)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#03409B] hover:bg-[#123C83] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{UI_COPY.sections.announcements.readMore[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Latest Announcements Grid */}
        {visibleRest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleRest.map((item) => (
              <article
                key={item.id}
                className={`bg-white rounded-xl border ${
                  item.isUrgent ? 'border-[#C71511]/35 border-t-2 border-t-[#C71511]' : 'border-[#E5EAF3]'
                } p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-3">
                    {item.isUrgent && (
                      <>
                        <span className="inline-flex items-center gap-1 font-bold text-[#C71511]">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {UI_COPY.sections.announcements.urgentLabel[lang]}
                        </span>
                        <span className="text-[#263449]/30" aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="font-semibold text-[#03409B]">
                      {categoryNames[item.category][lang]}
                    </span>
                    <span className="text-[#263449]/30" aria-hidden="true">·</span>
                    <span className="text-[#263449]/70 tabular-nums">{item.date[lang]}</span>
                  </div>

                  {/* Architectural Typographic Plate for secondary notices */}
                  <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[#03409B] truncate tabular-nums">
                      {item.referenceCode}
                    </span>
                    <FileText className="w-4 h-4 text-[#03409B]/60 shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="text-base sm:text-[17px] font-bold text-[#263449] leading-snug mb-2.5">
                    {item.title[lang]}
                  </h3>

                  <p className="text-sm text-[#263449]/75 leading-relaxed line-clamp-3 mb-5">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5EAF3] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#263449]/65 truncate">{item.issuer[lang]}</span>
                  <button
                    type="button"
                    onClick={() => setActiveAnnouncement(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors whitespace-nowrap shrink-0 py-1"
                  >
                    <span>{UI_COPY.sections.announcements.readMore[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (filter !== 'all') {
                setFilter('all');
                setShowAll(true);
              } else {
                setShowAll((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#03409B] text-[#03409B] hover:bg-[#03409B] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <span>
              {showAll && filter === 'all'
                ? UI_COPY.sections.announcements.showLess[lang]
                : UI_COPY.sections.announcements.viewAll[lang]}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Announcement Detail Reader Modal */}
      {activeAnnouncement && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ann-modal-title"
          onClick={() => setActiveAnnouncement(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  {activeAnnouncement.isUrgent && (
                    <>
                      <span className="font-bold text-[#C71511] inline-flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {UI_COPY.sections.announcements.urgentLabel[lang]}
                      </span>
                      <span className="text-[#263449]/30">·</span>
                    </>
                  )}
                  <span className="font-mono text-[#03409B] tabular-nums">
                    {activeAnnouncement.referenceCode}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="inline-flex items-center gap-1 text-[#263449]/70 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeAnnouncement.date[lang]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveAnnouncement(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 id="ann-modal-title" className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {activeAnnouncement.title[lang]}
              </h3>

              {activeAnnouncement.imageUrl && (
                <div className="mb-5 rounded-lg overflow-hidden border border-[#E5EAF3] aspect-[16/9]">
                  <InstitutionalImage
                    src={activeAnnouncement.imageUrl}
                    alt={activeAnnouncement.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-4 text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed">
                <p className="font-medium text-[#263449]">{activeAnnouncement.summary[lang]}</p>
                {activeAnnouncement.fullContent.map((para, index) => (
                  <p key={index}>{para[lang]}</p>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EAF3] flex items-center justify-between text-xs text-[#263449]/70">
                <span>{activeAnnouncement.issuer[lang]}</span>
                <button
                  type="button"
                  onClick={() => setActiveAnnouncement(null)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'បិទផ្ទាំង' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
