export type Language = 'km' | 'en';

export interface LocalizedText {
  km: string;
  en: string;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  kicker: LocalizedText;
  title: LocalizedText;
  headline: LocalizedText;
  intro: LocalizedText;
  primaryCtaHref: string;
  primaryCtaLabel: LocalizedText;
  secondaryCtaHref: string;
  secondaryCtaLabel: LocalizedText;
}

export type AnnouncementCategory = 'all' | 'urgent' | 'administrative' | 'programs' | 'procurement';

export interface AnnouncementItem {
  id: string;
  referenceCode: string;
  category: Exclude<AnnouncementCategory, 'all'>;
  isUrgent: boolean;
  isFeatured?: boolean;
  date: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  fullContent: LocalizedText[];
  issuer: LocalizedText;
  imageUrl?: string;
}

export type EventStatus = 'all' | 'upcoming' | 'ongoing' | 'completed';

export interface EventItem {
  id: string;
  status: Exclude<EventStatus, 'all'>;
  day: string;
  month: LocalizedText;
  year: string;
  time: LocalizedText;
  location: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  agenda: LocalizedText[];
  organizer: LocalizedText;
  imageUrl?: string;
  plateCode: string;
}

export interface ActivityItem {
  id: string;
  date: LocalizedText;
  location: LocalizedText;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  imageUrl: string;
  participantsCount: string;
}

export interface LeaderProfile {
  id: string;
  initials: string;
  name: LocalizedText;
  position: LocalizedText;
  division: LocalizedText;
  tenure: LocalizedText;
  biography: LocalizedText;
  imageUrl?: string;
}

export interface DepartmentNode {
  id: string;
  code: string;
  name: LocalizedText;
  director: LocalizedText;
  mandate: LocalizedText;
  units: LocalizedText[];
  staffCount: number;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: LocalizedText;
  context: LocalizedText;
}

export interface NewsArticle {
  id: string;
  isFeatured?: boolean;
  category: LocalizedText;
  date: LocalizedText;
  author: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  imageUrl?: string;
  plateLabel: string;
}

export type GalleryCategory = 'all' | 'photos' | 'videos' | 'conferences' | 'outreach';

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  category: 'conferences' | 'outreach' | 'campus';
  date: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  imageUrl: string;
  duration?: string;
  aspectClass: string;
}
