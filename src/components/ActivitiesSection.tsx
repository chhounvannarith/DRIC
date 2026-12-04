import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, MapPin, Users, X } from 'lucide-react';
import { ACTIVITIES, UI_COPY } from '../data/institutionalData';
import { ActivityItem, Language } from '../types/institutional';
import { InstitutionalImage } from './BrandEmblem';

interface ActivitiesSectionProps {
  lang: Language;
  selectedIdFromSearch?: string | null;
  onClearSearchSelection?: () => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({
  lang,
  selectedIdFromSearch,
  onClearSearchSelection,
}) => {
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);

  useEffect(() => {
    if (selectedIdFromSearch) {
      const match = ACTIVITIES.find((item) => item.id === selectedIdFromSearch);
      if (match) setActiveActivity(match);
      onClearSearchSelection?.();
    }
  }, [selectedIdFromSearch, onClearSearchSelection]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveActivity(null);
    };
    if (activeActivity) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeActivity]);

  const [leadActivity, ...secondaryActivities] = ACTIVITIES;

  return (
    <section id="activities" className="py-16 sm:py-20 bg-[#F4F7FC] border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
            <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
            <span>{UI_COPY.sections.activities.kicker[lang]}</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
            {UI_COPY.sections.activities.title[lang]}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#263449]/75 mt-2 max-w-2xl">
            {UI_COPY.sections.activities.subtitle[lang]}
          </p>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Field Activity Feature */}
          {leadActivity && (
            <article className="lg:col-span-7 bg-white rounded-xl border border-[#E5EAF3] overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] bg-[#082454] overflow-hidden">
                <InstitutionalImage
                  src={leadActivity.imageUrl}
                  alt={leadActivity.title[lang]}
                  fallbackTitle={leadActivity.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-3">
                    <span className="font-semibold text-[#03409B]">
                      {leadActivity.category[lang]}
                    </span>
                    <span className="text-[#263449]/30">·</span>
                    <span className="text-[#263449]/75 tabular-nums">{leadActivity.date[lang]}</span>
                    <span className="text-[#263449]/30">·</span>
                    <span className="text-[#263449]/75">{leadActivity.location[lang]}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                    {leadActivity.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#263449]/80 leading-relaxed mb-5">
                    {leadActivity.description[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5EAF3] flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#263449]/70 tabular-nums">
                    <Users className="w-3.5 h-3.5 text-[#03409B]" />
                    {leadActivity.participantsCount}{' '}
                    {lang === 'km' ? 'អ្នកចូលរួម' : 'Participants'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveActivity(leadActivity)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors"
                  >
                    <span>{UI_COPY.sections.activities.viewDetails[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Activity Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryActivities.map((act) => (
              <article
                key={act.id}
                className="flex-1 bg-white rounded-xl border border-[#E5EAF3] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <div className="sm:col-span-5 min-h-[180px] bg-[#082454] relative overflow-hidden">
                  <InstitutionalImage
                    src={act.imageUrl}
                    alt={act.title[lang]}
                    fallbackTitle={act.title[lang]}
                    className="w-full h-full object-cover sm:absolute sm:inset-0"
                  />
                </div>
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-2">
                      <span className="font-semibold text-[#03409B]">{act.category[lang]}</span>
                      <span className="text-[#263449]/30">·</span>
                      <span className="text-[#263449]/70 tabular-nums">{act.date[lang]}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#263449] leading-snug mb-2">
                      {act.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-[#263449]/75 leading-relaxed line-clamp-2 mb-4">
                      {act.description[lang]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5EAF3] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#263449]/65 truncate">
                      {act.location[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveActivity(act)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{UI_COPY.sections.activities.viewDetails[lang]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Detail Modal */}
      {activeActivity && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="act-modal-title"
          onClick={() => setActiveActivity(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-semibold text-[#03409B]">
                    {activeActivity.category[lang]}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="inline-flex items-center gap-1 text-[#263449]/75 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeActivity.date[lang]}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="inline-flex items-center gap-1 text-[#263449]/75">
                    <MapPin className="w-3.5 h-3.5 text-[#C71511]" />
                    {activeActivity.location[lang]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveActivity(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 id="act-modal-title" className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {activeActivity.title[lang]}
              </h3>

              <div className="mb-5 rounded-lg overflow-hidden border border-[#E5EAF3] aspect-[16/10]">
                <InstitutionalImage
                  src={activeActivity.imageUrl}
                  alt={activeActivity.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed mb-5">
                {activeActivity.description[lang]}
              </p>

              <div className="p-5 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] mb-6">
                <h4 className="text-sm font-bold text-[#03409B] mb-3">
                  {lang === 'km' ? 'លទ្ធផល និងចំណុចសំខាន់ៗ' : 'Key Activity Highlights'}
                </h4>
                <ul className="space-y-2 text-sm text-[#263449]">
                  {activeActivity.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#C71511] mt-1 tabular-nums">
                        0{i + 1}.
                      </span>
                      <span>{h[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E5EAF3]">
                <span className="text-xs font-medium text-[#263449]/70 tabular-nums">
                  {activeActivity.participantsCount}{' '}
                  {lang === 'km' ? 'អ្នកចូលរួមសរុប' : 'Total Participants'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveActivity(null)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'បិទ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
