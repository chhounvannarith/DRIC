import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  Compass,
  FolderKanban,
  Landmark,
  Layers,
  Target,
  Users,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  DEPARTMENTS,
  IMAGES,
  INSTITUTION_INFO,
  LEADERS,
  STATISTICS,
  UI_COPY,
} from '../data/institutionalData';
import { DepartmentNode, Language, LeaderProfile } from '../types/institutional';
import { InstitutionalImage } from './BrandEmblem';

interface AboutAndLeadershipSectionProps {
  lang: Language;
  selectedDepartmentId?: string | null;
  onClearSearchSelection?: () => void;
}

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const AboutAndLeadershipSection: React.FC<AboutAndLeadershipSectionProps> = ({
  lang,
  selectedDepartmentId,
  onClearSearchSelection,
}) => {
  const [aboutTab, setAboutTab] = useState<'vision' | 'history' | 'objectives'>('vision');
  const [charterOpen, setCharterOpen] = useState(false);
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);
  const [activeDept, setActiveDept] = useState<DepartmentNode>(DEPARTMENTS[0]);

  useEffect(() => {
    if (selectedDepartmentId) {
      const match = DEPARTMENTS.find((d) => d.id === selectedDepartmentId);
      if (match) setActiveDept(match);
      onClearSearchSelection?.();
    }
  }, [selectedDepartmentId, onClearSearchSelection]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCharterOpen(false);
        setSelectedLeader(null);
      }
    };
    if (charterOpen || selectedLeader) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [charterOpen, selectedLeader]);

  const statIcons = [
    <FolderKanban className="w-5 h-5" key="proj" />,
    <BookOpen className="w-5 h-5" key="act" />,
    <Award className="w-5 h-5" key="ach" />,
    <Building2 className="w-5 h-5" key="dept" />,
  ];

  return (
    <>
      {/* D. About the Institution */}
      <section id="about" className="py-16 sm:py-20 bg-white border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Institutional Photo Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-xl overflow-hidden border border-[#E5EAF3] min-h-[300px] lg:flex-1 bg-[#082454]">
                <InstitutionalImage
                  src={IMAGES.aboutHall}
                  alt={INSTITUTION_INFO.fullName[lang]}
                  fallbackTitle={INSTITUTION_INFO.fullName[lang]}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              </div>
              <p className="text-xs text-[#263449]/65 mt-2.5 italic">
                {lang === 'km'
                  ? 'រូបភាព ១ · សាលសិក្សា និងបណ្ណាល័យស្រាវជ្រាវសាធារណៈនៃស្ថាប័ន ម.ស.ក'
                  : 'Fig. 1 · Institutional Research Library & Plenary Reading Hall at M.S.K.'}
              </p>
            </div>

            {/* Right Descriptive Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
                  <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
                  <span>{UI_COPY.sections.about.kicker[lang]}</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight mb-4">
                  {UI_COPY.sections.about.title[lang]}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed mb-6">
                  {ABOUT_CONTENT.intro[lang]}
                </p>

                {/* Interactive Sub-Tabs for Vision/Mission, History, Objectives */}
                <div
                  role="tablist"
                  aria-label={lang === 'km' ? 'ព័ត៌មានស្ថាប័ន' : 'Institutional details'}
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F7FC] border border-[#E5EAF3] rounded-lg mb-5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={aboutTab === 'vision'}
                    onClick={() => setAboutTab('vision')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      aboutTab === 'vision'
                        ? 'bg-[#03409B] text-white'
                        : 'text-[#263449] hover:text-[#03409B]'
                    }`}
                  >
                    {lang === 'km' ? 'ទស្សនវិស័យ និងបេសកកម្ម' : 'Vision & Mission'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={aboutTab === 'history'}
                    onClick={() => setAboutTab('history')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      aboutTab === 'history'
                        ? 'bg-[#03409B] text-white'
                        : 'text-[#263449] hover:text-[#03409B]'
                    }`}
                  >
                    {lang === 'km' ? 'ប្រវត្តិសង្ខេប' : 'History & Background'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={aboutTab === 'objectives'}
                    onClick={() => setAboutTab('objectives')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      aboutTab === 'objectives'
                        ? 'bg-[#03409B] text-white'
                        : 'text-[#263449] hover:text-[#03409B]'
                    }`}
                  >
                    {lang === 'km' ? 'គោលបំណងយុទ្ធសាស្ត្រ' : 'Strategic Objectives'}
                  </button>
                </div>

                {aboutTab === 'vision' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                      <div className="flex items-center gap-2 text-[#03409B] font-bold text-sm mb-2">
                        <Compass className="w-4 h-4" />
                        <span>{lang === 'km' ? 'ទស្សនវិស័យ' : 'Our Vision'}</span>
                      </div>
                      <p className="text-sm text-[#263449]/85 leading-relaxed">
                        {ABOUT_CONTENT.vision[lang]}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                      <div className="flex items-center gap-2 text-[#C71511] font-bold text-sm mb-2">
                        <Target className="w-4 h-4" />
                        <span>{lang === 'km' ? 'បេសកកម្ម' : 'Our Mission'}</span>
                      </div>
                      <p className="text-sm text-[#263449]/85 leading-relaxed">
                        {ABOUT_CONTENT.mission[lang]}
                      </p>
                    </div>
                  </div>
                )}

                {aboutTab === 'history' && (
                  <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] mb-6">
                    <div className="flex items-center gap-2 text-[#03409B] font-bold text-sm mb-2">
                      <Landmark className="w-4 h-4" />
                      <span>{lang === 'km' ? 'ប្រវត្តិ និងការវិវត្ត' : 'Institutional Heritage'}</span>
                    </div>
                    <p className="text-sm text-[#263449]/85 leading-relaxed">
                      {ABOUT_CONTENT.history[lang]}
                    </p>
                  </div>
                )}

                {aboutTab === 'objectives' && (
                  <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] mb-6">
                    <ul className="space-y-2.5">
                      {ABOUT_CONTENT.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#263449]/85">
                          <Check className="w-4 h-4 text-[#03409B] mt-0.5 shrink-0" />
                          <span>{obj[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Core Values Strip */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-[#263449]/65 mb-3">
                    {lang === 'km' ? 'គុណតម្លៃស្នូលរបស់ស្ថាប័ន' : 'Core Institutional Values'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ABOUT_CONTENT.coreValues.map((val) => (
                      <div
                        key={val.code}
                        className="p-3.5 rounded-lg border border-[#E5EAF3] bg-white flex items-start gap-3"
                      >
                        <span className="font-mono text-xs font-bold text-[#C71511] mt-0.5 tabular-nums">
                          {val.code}.
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#263449]">{val.title[lang]}</p>
                          <p className="text-xs text-[#263449]/75 mt-0.5 leading-relaxed">
                            {val.desc[lang]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setCharterOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#03409B] hover:bg-[#123C83] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{UI_COPY.sections.about.readMore[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Leadership & Organization Structure */}
      <section id="structure" className="py-16 sm:py-20 bg-[#F4F7FC] border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.sections.leadership.kicker[lang]}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.leadership.title[lang]}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#263449]/75 mt-2 max-w-2xl">
              {UI_COPY.sections.leadership.subtitle[lang]}
            </p>
          </div>

          {/* Formal Leadership Profiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {LEADERS.map((leader) => (
              <button
                key={leader.id}
                type="button"
                onClick={() => setSelectedLeader(leader)}
                className="text-left bg-white rounded-xl border border-[#E5EAF3] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#03409B]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B]"
              >
                <div>
                  <div className="aspect-[4/4] bg-[#082454] overflow-hidden relative">
                    {leader.imageUrl ? (
                      <InstitutionalImage
                        src={leader.imageUrl}
                        alt={leader.name[lang]}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#03409B] via-[#123C83] to-[#082454] flex flex-col items-center justify-center p-6 text-white">
                        <div className="w-20 h-20 rounded-full border-2 border-white/30 bg-white/10 flex items-center justify-center text-2xl font-bold tracking-wider mb-3">
                          {leader.initials}
                        </div>
                        <span className="text-[11px] font-medium text-white/75 text-center">
                          {leader.division[lang]}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#C71511] mb-1">
                      {leader.tenure[lang]}
                    </p>
                    <h3 className="text-base font-bold text-[#263449] leading-snug">
                      {leader.name[lang]}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[#03409B] mt-1 leading-snug">
                      {leader.position[lang]}
                    </p>
                    <p className="text-xs text-[#263449]/75 mt-2.5 line-clamp-2 leading-relaxed">
                      {leader.biography[lang]}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-[#E5EAF3] bg-[#F4F7FC]/60 text-xs font-semibold text-[#03409B] flex items-center justify-between">
                  <span>{lang === 'km' ? 'មើលប្រវត្តិសង្ខេប' : 'View Profile'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Organization Chart */}
          <div className="bg-white rounded-xl border border-[#E5EAF3] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF3] mb-8">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#03409B]">
                  {lang === 'km' ? 'រចនាសម្ព័ន្ធចាត់តាំងស្ថាប័ន ម.ស.ក' : 'M.S.K. Organizational Architecture'}
                </h3>
                <p className="text-xs sm:text-sm text-[#263449]/70 mt-1">
                  {lang === 'km'
                    ? 'ចុចលើនាយកដ្ឋាននីមួយៗដើម្បីពិនិត្យតួនាទី និងការិយាល័យចំណុះ'
                    : 'Select any directorate below to inspect its mandate and operating units'}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263449]/75 tabular-nums">
                <Layers className="w-4 h-4 text-[#C71511]" />
                {DEPARTMENTS.length} {lang === 'km' ? 'នាយកដ្ឋានជំនាញ' : 'Core Directorates'}
              </span>
            </div>

            {/* Tier 1 & Tier 2 Hierarchy Stem */}
            <div className="flex flex-col items-center mb-6">
              <div className="px-6 py-3.5 rounded-lg brand-gradient text-white text-center shadow-sm max-w-md w-full">
                <p className="text-[11px] font-medium text-white/80">
                  {lang === 'km' ? 'កម្រិតកំពូល' : 'Governing Body'}
                </p>
                <p className="text-sm sm:text-base font-bold">
                  {lang === 'km' ? 'ក្រុមប្រឹក្សាភិបាល និងគណៈអគ្គនាយក' : 'Board of Governors & Executive Directorate'}
                </p>
              </div>
              <div className="w-px h-6 bg-[#E5EAF3]" aria-hidden="true" />
              <div className="w-3/4 h-px bg-[#E5EAF3] hidden lg:block" aria-hidden="true" />
            </div>

            {/* Tier 3: 4 Selectable Departments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {DEPARTMENTS.map((dept) => {
                const isActive = activeDept.id === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDept(dept)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-[#03409B] text-white border-[#03409B] shadow-sm'
                        : 'bg-[#F4F7FC] text-[#263449] border-[#E5EAF3] hover:border-[#03409B]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          isActive ? 'text-white/80' : 'text-[#C71511]'
                        }`}
                      >
                        {dept.code}
                      </span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          isActive ? 'text-white/80' : 'text-[#263449]/60'
                        }`}
                      >
                        {dept.staffCount} {lang === 'km' ? 'រូប' : 'Staff'}
                      </span>
                    </div>
                    <p className="text-sm font-bold leading-snug">{dept.name[lang]}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Department Detail Panel */}
            <div className="p-6 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-2">
                    <span className="font-mono font-semibold text-[#C71511] tabular-nums">
                      {activeDept.code}
                    </span>
                    <span className="text-[#263449]/30">·</span>
                    <span className="font-semibold text-[#03409B]">
                      {lang === 'km' ? 'ប្រធាននាយកដ្ឋាន៖' : 'Director:'} {activeDept.director[lang]}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#263449] mb-2">{activeDept.name[lang]}</h4>
                  <p className="text-sm text-[#263449]/80 leading-relaxed">{activeDept.mandate[lang]}</p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-bold text-[#03409B] mb-2.5">
                    {lang === 'km' ? 'ការិយាល័យ និងអង្គភាពចំណុះ' : 'Operating Divisions & Units'}
                  </p>
                  <ul className="space-y-2">
                    {activeDept.units.map((unit, idx) => (
                      <li
                        key={idx}
                        className="px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-xs sm:text-[13px] font-medium text-[#263449] flex items-center justify-between gap-2"
                      >
                        <span>{unit[lang]}</span>
                        <span className="font-mono text-[11px] text-[#263449]/50 tabular-nums">
                          0{idx + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Statistics & Achievements */}
      <section className="py-14 sm:py-16 brand-gradient text-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-white/80 mb-1.5">
                {UI_COPY.sections.stats.kicker[lang]}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {UI_COPY.sections.stats.title[lang]}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/80 max-w-md">
              {lang === 'km'
                ? 'សូចនាករតំណាងស្ថិតិប្រតិបត្តិការរបស់ស្ថាប័ន ម.ស.ក នៅតាមថ្នាក់ជាតិ និងមូលដ្ឋាន។'
                : 'Representative operational impact metrics across national and provincial M.S.K. programs.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STATISTICS.map((stat, idx) => (
              <div
                key={stat.id}
                className="rounded-xl bg-white/10 border border-white/20 backdrop-blur-xs p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-white/15 text-white flex items-center justify-center mb-4">
                  {statIcons[idx]}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1.5 tabular-nums">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm font-semibold text-white mb-1">{stat.label[lang]}</p>
                <p className="text-xs text-white/75">{stat.context[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Charter Modal */}
      {charterOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="charter-modal-title"
          onClick={() => setCharterOpen(false)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-semibold text-[#C71511] mb-1">
                    {INSTITUTION_INFO.shortTitle[lang]}
                  </p>
                  <h3 id="charter-modal-title" className="text-xl sm:text-2xl font-bold text-[#03409B]">
                    {lang === 'km' ? 'ធម្មនុញ្ញ និងអាណត្តិស្ថាប័ន' : 'Institutional Charter & Mandate'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCharterOpen(false)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed">
                <p>{ABOUT_CONTENT.intro[lang]}</p>
                <p>{ABOUT_CONTENT.history[lang]}</p>
                <div className="p-4 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3]">
                  <p className="text-xs font-bold text-[#03409B] mb-1">
                    {lang === 'km' ? 'ទស្សនវិស័យ' : 'Vision'}
                  </p>
                  <p className="text-sm">{ABOUT_CONTENT.vision[lang]}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3]">
                  <p className="text-xs font-bold text-[#C71511] mb-1">
                    {lang === 'km' ? 'បេសកកម្ម' : 'Mission'}
                  </p>
                  <p className="text-sm">{ABOUT_CONTENT.mission[lang]}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EAF3] flex justify-end">
                <button
                  type="button"
                  onClick={() => setCharterOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'បិទ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Leader Profile Modal */}
      {selectedLeader && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-modal-title"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-lg w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-xl bg-[#03409B] text-white flex items-center justify-center font-bold text-lg shrink-0 overflow-hidden">
                    {selectedLeader.imageUrl ? (
                      <InstitutionalImage
                        src={selectedLeader.imageUrl}
                        alt={selectedLeader.name[lang]}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      selectedLeader.initials
                    )}
                  </div>
                  <div>
                    <h3 id="leader-modal-title" className="text-lg font-bold text-[#263449]">
                      {selectedLeader.name[lang]}
                    </h3>
                    <p className="text-xs font-semibold text-[#03409B]">
                      {selectedLeader.position[lang]}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/70 mb-4">
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#03409B]" />
                  {selectedLeader.division[lang]}
                </span>
                <span>·</span>
                <span className="font-semibold text-[#C71511]">{selectedLeader.tenure[lang]}</span>
              </div>

              <p className="text-sm text-[#263449]/85 leading-relaxed mb-6">
                {selectedLeader.biography[lang]}
              </p>

              <div className="flex justify-end pt-4 border-t border-[#E5EAF3]">
                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'បិទ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
