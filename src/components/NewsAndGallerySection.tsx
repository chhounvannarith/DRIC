import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  User,
  Video,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, NEWS_ARTICLES, UI_COPY } from '../data/institutionalData';
import { GalleryCategory, GalleryItem, Language, NewsArticle } from '../types/institutional';
import { InstitutionalImage } from './BrandEmblem';

interface NewsAndGallerySectionProps {
  lang: Language;
  selectedNewsId?: string | null;
  onClearSearchSelection?: () => void;
}

export const NewsAndGallerySection: React.FC<NewsAndGallerySectionProps> = ({
  lang,
  selectedNewsId,
  onClearSearchSelection,
}) => {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedNewsId) {
      const match = NEWS_ARTICLES.find((n) => n.id === selectedNewsId);
      if (match) setActiveArticle(match);
      onClearSearchSelection?.();
    }
  }, [selectedNewsId, onClearSearchSelection]);

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (galleryFilter === 'all') return true;
    if (galleryFilter === 'photos') return item.type === 'photo';
    if (galleryFilter === 'videos') return item.type === 'video';
    return item.category === galleryFilter;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev !== null ? (prev + 1) % filteredGallery.length : null
          );
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev !== null
              ? (prev - 1 + filteredGallery.length) % filteredGallery.length
              : null
          );
        }
      }
    };
    if (activeArticle || lightboxIndex !== null) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, lightboxIndex, filteredGallery.length]);

  const featuredNews = NEWS_ARTICLES.find((n) => n.isFeatured) || NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.filter((n) => n.id !== featuredNews.id);

  const galleryTabs: { id: GalleryCategory; label: { km: string; en: string } }[] = [
    { id: 'all', label: { km: 'ទាំងអស់', en: 'All Media' } },
    { id: 'photos', label: { km: 'រូបភាព', en: 'Photos' } },
    { id: 'videos', label: { km: 'វីដេអូ', en: 'Videos' } },
    { id: 'conferences', label: { km: 'សន្និសីទ', en: 'Conferences' } },
    { id: 'outreach', label: { km: 'សហគមន៍', en: 'Outreach' } },
  ];

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  return (
    <>
      {/* G. News & Media */}
      <section id="news" className="py-16 sm:py-20 bg-white border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.sections.news.kicker[lang]}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.news.title[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Featured Article */}
            <article className="lg:col-span-6 rounded-xl border border-[#E5EAF3] bg-[#F4F7FC]/60 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] bg-[#082454] overflow-hidden">
                  <InstitutionalImage
                    src={featuredNews.imageUrl}
                    alt={featuredNews.title[lang]}
                    fallbackTitle={featuredNews.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-3">
                    <span className="font-bold text-[#C71511]">
                      {featuredNews.category[lang]}
                    </span>
                    <span className="text-[#263449]/30">·</span>
                    <span className="text-[#263449]/75 tabular-nums">{featuredNews.date[lang]}</span>
                    <span className="text-[#263449]/30">·</span>
                    <span className="text-[#263449]/75">{featuredNews.readTime[lang]}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                    {featuredNews.title[lang]}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#263449]/80 leading-relaxed">
                    {featuredNews.excerpt[lang]}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 bg-white border-t border-[#E5EAF3] flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#263449]/70">
                  <User className="w-3.5 h-3.5 text-[#03409B]" />
                  {featuredNews.author[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredNews)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#03409B] hover:bg-[#123C83] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{UI_COPY.sections.news.readMore[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Secondary News Column */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {secondaryNews.map((article) => (
                <article
                  key={article.id}
                  className="flex-1 rounded-xl border border-[#E5EAF3] bg-white p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-stretch"
                >
                  <div className="sm:w-40 shrink-0 rounded-lg overflow-hidden bg-[#082454] border border-[#E5EAF3] min-h-[120px] relative">
                    {article.imageUrl ? (
                      <InstitutionalImage
                        src={article.imageUrl}
                        alt={article.title[lang]}
                        className="w-full h-full object-cover sm:absolute sm:inset-0"
                      />
                    ) : (
                      <div className="w-full h-full brand-gradient p-3 flex flex-col justify-between text-white">
                        <span className="font-mono text-[10px] text-white/80">
                          {article.plateLabel}
                        </span>
                        <span className="text-xs font-bold leading-tight">
                          {article.category[lang]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-2">
                        <span className="font-semibold text-[#03409B]">
                          {article.category[lang]}
                        </span>
                        <span className="text-[#263449]/30">·</span>
                        <span className="text-[#263449]/70 tabular-nums">{article.date[lang]}</span>
                        <span className="text-[#263449]/30">·</span>
                        <span className="text-[#263449]/65">{article.readTime[lang]}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#263449] leading-snug mb-1.5">
                        {article.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-[#263449]/75 line-clamp-2 leading-relaxed mb-3">
                        {article.excerpt[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5EAF3]">
                      <span className="text-[11px] text-[#263449]/65 truncate">
                        {article.author[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{UI_COPY.sections.news.readMore[lang]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Photo & Video Gallery */}
      <section id="gallery" className="py-16 sm:py-20 bg-[#F4F7FC] border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
                <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
                <span>{UI_COPY.sections.gallery.kicker[lang]}</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
                {UI_COPY.sections.gallery.title[lang]}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={lang === 'km' ? 'តម្រងវិចិត្រសាល' : 'Gallery filter'}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E5EAF3] rounded-lg self-start lg:self-auto"
            >
              {galleryTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={galleryFilter === tab.id}
                  onClick={() => {
                    setGalleryFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    galleryFilter === tab.id
                      ? 'bg-[#03409B] text-white'
                      : 'text-[#263449] hover:bg-[#F4F7FC] hover:text-[#03409B]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.id}
                className="break-inside-avoid rounded-xl bg-white border border-[#E5EAF3] overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03409B]"
                >
                  <div className={`relative ${item.aspectClass} bg-[#082454] overflow-hidden`}>
                    <InstitutionalImage
                      src={item.imageUrl}
                      alt={item.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#082454]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                      aria-hidden="true"
                    />

                    {/* Media Affordance Icon */}
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 text-[#03409B] flex items-center justify-center shadow-sm">
                      {item.type === 'video' ? (
                        <Play className="w-4 h-4 fill-[#C71511] text-[#C71511]" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </div>

                    {item.duration && (
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#082454]/85 text-white font-mono text-[11px] tabular-nums flex items-center gap-1.5">
                        <Video className="w-3 h-3 text-[#C71511]" />
                        {item.duration}
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs text-[#263449]/65 mb-1.5">
                      <span className="font-semibold text-[#03409B]">
                        {item.type === 'video'
                          ? lang === 'km'
                            ? 'វីដេអូ'
                            : 'Video'
                          : lang === 'km'
                          ? 'រូបភាព'
                          : 'Photo'}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">{item.date[lang]}</span>
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-[#263449] leading-snug">
                      {item.title[lang]}
                    </h3>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-bold text-[#C71511]">
                    {activeArticle.category[lang]}
                  </span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="text-[#263449]/75 tabular-nums">{activeArticle.date[lang]}</span>
                  <span className="text-[#263449]/30">·</span>
                  <span className="text-[#263449]/75">{activeArticle.author[lang]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 id="news-modal-title" className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {activeArticle.title[lang]}
              </h3>

              {activeArticle.imageUrl && (
                <div className="mb-5 rounded-lg overflow-hidden border border-[#E5EAF3] aspect-[16/9]">
                  <InstitutionalImage
                    src={activeArticle.imageUrl}
                    alt={activeArticle.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-4 text-sm sm:text-[15px] text-[#263449]/85 leading-relaxed">
                <p className="font-semibold text-[#263449]">{activeArticle.excerpt[lang]}</p>
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para[lang]}</p>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EAF3] flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'បិទ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#071836]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-[#E5EAF3]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5EAF3] bg-[#F4F7FC]">
              <div className="text-xs font-semibold text-[#03409B] flex items-center gap-2 tabular-nums">
                <span>
                  {lightboxIndex + 1} / {filteredGallery.length}
                </span>
                <span className="text-[#263449]/30">·</span>
                <span>{activeLightboxItem.date[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="w-9 h-9 rounded-lg border border-[#E5EAF3] bg-white flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#082454] aspect-[16/10] flex items-center justify-center">
              <InstitutionalImage
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title[lang]}
                className="w-full h-full object-contain"
              />

              {activeLightboxItem.type === 'video' && (
                <div className="absolute inset-0 bg-[#082454]/45 flex flex-col items-center justify-center text-white p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#C71511] flex items-center justify-center mb-3 shadow-lg">
                    <Play className="w-7 h-7 fill-white text-white ml-0.5" />
                  </div>
                  <p className="text-sm font-semibold">
                    {lang === 'km'
                      ? `បទបង្ហាញវីដេអូសង្ខេប (${activeLightboxItem.duration})`
                      : `Institutional Video Briefing (${activeLightboxItem.duration})`}
                  </p>
                </div>
              )}

              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                      )
                    }
                    aria-label={lang === 'km' ? 'មុន' : 'Previous'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/90 text-[#03409B] flex items-center justify-center shadow hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)}
                    aria-label={lang === 'km' ? 'បន្ទាប់' : 'Next'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/90 text-[#03409B] flex items-center justify-center shadow hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white">
              <h3 className="text-base sm:text-lg font-bold text-[#263449] mb-1">
                {activeLightboxItem.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-[#263449]/75">
                {activeLightboxItem.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
