import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Building2, Calendar, FileText, Newspaper, Search, Sparkles, X } from 'lucide-react';
import {
  ACTIVITIES,
  ANNOUNCEMENTS,
  DEPARTMENTS,
  EVENTS,
  NEWS_ARTICLES,
} from '../data/institutionalData';
import { Language } from '../types/institutional';

export interface SearchTarget {
  section: 'announcements' | 'events' | 'activities' | 'news' | 'structure';
  itemId: string;
}

interface SearchModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onSelectTarget: (target: SearchTarget) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  lang,
  isOpen,
  onClose,
  onSelectTarget,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    } else {
      setQuery('');
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: {
      id: string;
      section: SearchTarget['section'];
      typeLabel: { km: string; en: string };
      title: string;
      subtitle: string;
      icon: React.ReactNode;
    }[] = [];

    ANNOUNCEMENTS.forEach((a) => {
      items.push({
        id: a.id,
        section: 'announcements',
        typeLabel: { km: 'សេចក្ដីជូនដំណឹង', en: 'Announcement' },
        title: a.title[lang],
        subtitle: `${a.referenceCode} · ${a.date[lang]}`,
        icon: <FileText className="w-4 h-4 text-[#C71511]" />,
      });
    });

    EVENTS.forEach((e) => {
      items.push({
        id: e.id,
        section: 'events',
        typeLabel: { km: 'ព្រឹត្តិការណ៍', en: 'Event' },
        title: e.title[lang],
        subtitle: `${e.day} ${e.month[lang]} ${e.year} · ${e.location[lang]}`,
        icon: <Calendar className="w-4 h-4 text-[#03409B]" />,
      });
    });

    ACTIVITIES.forEach((act) => {
      items.push({
        id: act.id,
        section: 'activities',
        typeLabel: { km: 'សកម្មភាព', en: 'Activity' },
        title: act.title[lang],
        subtitle: `${act.date[lang]} · ${act.location[lang]}`,
        icon: <Sparkles className="w-4 h-4 text-[#03409B]" />,
      });
    });

    NEWS_ARTICLES.forEach((n) => {
      items.push({
        id: n.id,
        section: 'news',
        typeLabel: { km: 'ព័ត៌មាន', en: 'News' },
        title: n.title[lang],
        subtitle: `${n.date[lang]} · ${n.author[lang]}`,
        icon: <Newspaper className="w-4 h-4 text-[#03409B]" />,
      });
    });

    DEPARTMENTS.forEach((d) => {
      items.push({
        id: d.id,
        section: 'structure',
        typeLabel: { km: 'នាយកដ្ឋាន', en: 'Department' },
        title: d.name[lang],
        subtitle: `${d.code} · ${d.director[lang]}`,
        icon: <Building2 className="w-4 h-4 text-[#03409B]" />,
      });
    });

    if (!q) return items.slice(0, 6);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [query, lang]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'km' ? 'ស្វែងរកក្នុងគេហទំព័រ' : 'Search portal'}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E5EAF3] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#03409B] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'km'
                ? 'ស្វែងរកសេចក្ដីជូនដំណឹង ព្រឹត្តិការណ៍ ព័ត៌មាន ឬនាយកដ្ឋាន...'
                : 'Search announcements, events, news, or departments...'
            }
            className="w-full text-sm sm:text-[15px] text-[#263449] placeholder:text-[#263449]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'km' ? 'បិទ' : 'Close'}
            className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E5EAF3]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#263449]/65">
              {lang === 'km'
                ? 'មិនមានលទ្ធផលត្រូវនឹងពាក្យស្វែងរករបស់អ្នកទេ។'
                : 'No institutional records matched your search query.'}
            </div>
          ) : (
            results.map((item) => (
              <button
                key={`${item.section}-${item.id}`}
                type="button"
                onClick={() => {
                  onSelectTarget({ section: item.section, itemId: item.id });
                  onClose();
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-[#F4F7FC] transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] flex items-center justify-center shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#03409B] mb-0.5">
                      {item.typeLabel[lang]}
                    </p>
                    <p className="text-sm font-bold text-[#263449] truncate">{item.title}</p>
                    <p className="text-xs text-[#263449]/65 truncate mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#03409B] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
