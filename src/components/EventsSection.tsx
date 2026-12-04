import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Clock, MapPin, Radio, X } from 'lucide-react';
import { EVENTS, UI_COPY } from '../data/institutionalData';
import { EventItem, EventStatus, Language } from '../types/institutional';
import { InstitutionalImage } from './BrandEmblem';

interface EventsSectionProps {
  lang: Language;
  selectedIdFromSearch?: string | null;
  onClearSearchSelection?: () => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  lang,
  selectedIdFromSearch,
  onClearSearchSelection,
}) => {
  const [statusFilter, setStatusFilter] = useState<EventStatus>('all');
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (selectedIdFromSearch) {
      const match = EVENTS.find((item) => item.id === selectedIdFromSearch);
      if (match) setActiveEvent(match);
      onClearSearchSelection?.();
    }
  }, [selectedIdFromSearch, onClearSearchSelection]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEvent(null);
    };
    if (activeEvent) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEvent]);

  const filters: { id: EventStatus; label: { km: string; en: string } }[] = [
    { id: 'all', label: { km: 'ទាំងអស់', en: 'All Events' } },
    { id: 'upcoming', label: { km: 'នឹងមកដល់', en: 'Upcoming' } },
    { id: 'ongoing', label: { km: 'កំពុងដំណើរការ', en: 'Ongoing' } },
    { id: 'completed', label: { km: 'បានបញ្ចប់', en: 'Completed' } },
  ];

  const statusMeta: Record<
    Exclude<EventStatus, 'all'>,
    { label: { km: string; en: string }; colorClass: string; icon: React.ReactNode }
  > = {
    upcoming: {
      label: { km: 'នឹងមកដល់', en: 'Upcoming' },
      colorClass: 'text-[#03409B]',
      icon: <Calendar className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    ongoing: {
      label: { km: 'កំពុងដំណើរការ', en: 'Ongoing' },
      colorClass: 'text-[#C71511]',
      icon: <Radio className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    completed: {
      label: { km: 'បានបញ្ចប់', en: 'Completed' },
      colorClass: 'text-[#263449]/70',
      icon: <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />,
    },
  };

  const filtered = EVENTS.filter((evt) =>
    statusFilter === 'all' ? true : evt.status === statusFilter
  );

  return (
    <section id="events" className="py-16 sm:py-20 bg-white border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.sections.events.kicker[lang]}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.events.title[lang]}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#263449]/75 mt-2 max-w-2xl">
              {UI_COPY.sections.events.subtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'km' ? 'ស្ថានភាពព្រឹត្តិការណ៍' : 'Event status filter'}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F7FC] border border-[#E5EAF3] rounded-lg self-start lg:self-auto"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === f.id
                    ? 'bg-[#03409B] text-white'
                    : 'text-[#263449] hover:bg-white hover:text-[#03409B]'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((evt) => {
            const meta = statusMeta[evt.status];
            return (
              <article
                key={evt.id}
                className="rounded-xl border border-[#E5EAF3] bg-[#F4F7FC]/55 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Event visual header */}
                  <div className="relative aspect-[16/10] bg-[#082454] overflow-hidden">
                    {evt.imageUrl ? (
                      <InstitutionalImage
                        src={evt.imageUrl}
                        alt={evt.title[lang]}
                        fallbackTitle={evt.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full brand-gradient p-6 flex flex-col justify-between text-white">
                        <span className="font-mono text-xs text-white/80 tabular-nums">
                          {evt.plateCode}
                        </span>
                        <div>
                          <p className="text-xs text-white/80 mb-1">{evt.organizer[lang]}</p>
                          <p className="text-base font-bold leading-snug line-clamp-2">
                            {evt.title[lang]}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Clean rectangular Date Block */}
                    <div className="absolute top-3 left-3 bg-white border border-[#E5EAF3] rounded-lg px-3 py-2 text-center shadow-sm">
                      <div className="text-lg font-bold text-[#03409B] leading-none tabular-nums">
                        {evt.day}
                      </div>
                      <div className="text-[11px] font-semibold text-[#C71511] mt-1">
                        {evt.month[lang]}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Unboxed status + time metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-3">
                      <span className={`inline-flex items-center gap-1 font-bold ${meta.colorClass}`}>
                        {meta.icon}
                        {meta.label[lang]}
                      </span>
                      <span className="text-[#263449]/30" aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#263449]/75 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#03409B]" aria-hidden="true" />
                        {evt.time[lang]}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#263449] leading-snug mb-2.5">
                      {evt.title[lang]}
                    </h3>

                    <p className="text-sm text-[#263449]/75 leading-relaxed mb-4 line-clamp-3">
                      {evt.description[lang]}
                    </p>

                    <div className="flex items-start gap-2 text-xs text-[#263449]/80">
                      <MapPin className="w-3.5 h-3.5 text-[#C71511] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{evt.location[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-white border-t border-[#E5EAF3] flex items-center justify-between">
                  <span className="text-xs text-[#263449]/65 truncate pr-2">
                    {evt.organizer[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(evt)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{UI_COPY.sections.events.viewDetails[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Event Details Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="evt-modal-title"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`font-bold inline-flex items-center gap-1 ${statusMeta[activeEvent.status].colorClass}`}>
                    {statusMeta[activeEvent.status].icon}
                    {statusMeta[activeEvent.status].label[lang]}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="tabular-nums text-[#263449]/75">
                    {activeEvent.day} {activeEvent.month[lang]} {activeEvent.year}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="tabular-nums text-[#263449]/75">{activeEvent.time[lang]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 id="evt-modal-title" className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                {activeEvent.title[lang]}
              </h3>

              <p className="text-xs sm:text-sm text-[#03409B] font-medium flex items-center gap-2 mb-5">
                <MapPin className="w-4 h-4 text-[#C71511] shrink-0" />
                <span>{activeEvent.location[lang]}</span>
              </p>

              <p className="text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed mb-6">
                {activeEvent.description[lang]}
              </p>

              <div className="p-5 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] mb-6">
                <h4 className="text-sm font-bold text-[#03409B] mb-3">
                  {lang === 'km' ? 'របៀបវារៈសង្ខេប' : 'Program Schedule'}
                </h4>
                <ul className="space-y-2.5 text-sm text-[#263449]">
                  {activeEvent.agenda.map((row, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#C71511] mt-1 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{row[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5EAF3]">
                <span className="text-xs text-[#263449]/70">{activeEvent.organizer[lang]}</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="#contact"
                    onClick={() => setActiveEvent(null)}
                    className="px-4 py-2 rounded-lg border border-[#03409B] text-[#03409B] hover:bg-[#03409B] hover:text-white text-xs font-semibold transition-colors"
                  >
                    {lang === 'km' ? 'សាកសួរព័ត៌មានចុះឈ្មោះ' : 'Inquire to Attend'}
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                  >
                    {lang === 'km' ? 'បិទ' : 'Close'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
