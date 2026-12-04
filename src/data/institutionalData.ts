import {
  ActivityItem,
  AnnouncementItem,
  DepartmentNode,
  EventItem,
  GalleryItem,
  HeroSlide,
  LeaderProfile,
  NewsArticle,
  StatMetric,
} from '../types/institutional';

export const IMAGES = {
  heroHeadquarters: '/src/assets/images/hero_msk_headquarters_1796350570950.jpg',
  aboutHall: '/src/assets/images/about_msk_hall_1796350571092.jpg',
  policySummit: '/src/assets/images/announcement_policy_summit_1796350571175.jpg',
  dialogueForum: '/src/assets/images/event_dialogue_forum_1796350572409.jpg',
  fieldTraining: '/src/assets/images/activity_field_training_1796350571876.jpg',
  directorPortrait: '/src/assets/images/leadership_director_portrait_1796350573204.jpg',
};

export const INSTITUTION_INFO = {
  acronym: { km: 'ម.ស.ក', en: 'M.S.K.' },
  shortTitle: { km: 'ស្ថាប័ន ម.ស.ក', en: 'M.S.K. Institution' },
  fullName: {
    km: 'មជ្ឈមណ្ឌលសិក្សា និងការអភិវឌ្ឍស្ថាប័ន (ម.ស.ក)',
    en: 'Institute for Institutional Studies & Development (M.S.K.)',
  },
  tagline: {
    km: 'តម្លាភាព នវានុវត្តន៍ និងការបម្រើសេវាសាធារណៈប្រកបដោយវិជ្ជាជីវៈ',
    en: 'Governance, Institutional Research & Civic Service Excellence',
  },
  address: {
    km: 'អគារលេខ ៤៨ មហាវិថីព្រះនរោត្តម សង្កាត់ទន្លេបាសាក់ ខណ្ឌចំការមន រាជធានីភ្នំពេញ',
    en: 'Building 48, Preah Norodom Blvd, Sangkat Tonle Bassac, Khan Chamkar Mon, Phnom Penh',
  },
  phone: '+855 23 900 418',
  email: 'info@msk-institution.org',
  hours: {
    km: 'ច័ន្ទ – សុក្រ · ០៨:០០ – ១៧:០០',
    en: 'Mon – Fri · 08:00 – 17:00',
  },
  coordinates: { lat: 11.5564, lng: 104.9282 },
};

export const UI_COPY = {
  nav: {
    home: { km: 'ទំព័រដើម', en: 'Home' },
    about: { km: 'អំពីស្ថាប័ន', en: 'About' },
    structure: { km: 'រចនាសម្ព័ន្ធ', en: 'Structure' },
    announcements: { km: 'សេចក្ដីជូនដំណឹង', en: 'Notices' },
    events: { km: 'ព្រឹត្តិការណ៍', en: 'Events' },
    activities: { km: 'សកម្មភាព', en: 'Activities' },
    news: { km: 'ព័ត៌មាន', en: 'News & Media' },
    contact: { km: 'ទំនាក់ទំនង', en: 'Contact' },
  },
  hero: {
    kicker: {
      km: 'គេហទំព័រផ្លូវការ · ស្ថាប័ន ម.ស.ក',
      en: 'Official Institutional Portal · M.S.K.',
    },
    headline: {
      km: 'កសាងទំនុកចិត្តស្ថាប័ន និងការអភិវឌ្ឍសហគមន៍ប្រកបដោយចីរភាព',
      en: 'Advancing Institutional Integrity, Research, and Public Service',
    },
    intro: {
      km: 'ស្ថាប័ន ម.ស.ក បំពេញបេសកកម្មលើការស្រាវជ្រាវគោលនយោបាយ ការកសាងសមត្ថភាពធនធានមនុស្ស និងការសម្របសម្រួលកិច្ចសហប្រតិបត្តិការសាធារណៈប្រកបដោយស្តង់ដារវិជ្ជាជីវៈ និងតម្លាភាព។',
      en: 'M.S.K. Institution coordinates applied policy research, civic capacity building, and cross-sector institutional programs anchored in transparency and measurable public outcomes.',
    },
    primaryCta: { km: 'ស្វែងយល់បន្ថែម', en: 'Learn More' },
    secondaryCta: { km: 'មើលសេចក្ដីជូនដំណឹង', en: 'View Announcements' },
    ribbon: {
      hoursLabel: { km: 'ម៉ោងធ្វើការ', en: 'Office Hours' },
      phoneLabel: { km: 'ទូរស័ព្ទទំនាក់ទំនង', en: 'Direct Desk' },
      emailLabel: { km: 'សារអេឡិចត្រូនិក', en: 'Official Email' },
      locationLabel: { km: 'ទីស្នាក់ការកណ្ដាល', en: 'Headquarters' },
      locationShort: { km: 'ខណ្ឌចំការមន រាជធានីភ្នំពេញ', en: 'Chamkar Mon, Phnom Penh' },
    },
  },
  sections: {
    announcements: {
      kicker: { km: 'ព័ត៌មានផ្លូវការ', en: 'Official Bulletins' },
      title: { km: 'សេចក្ដីជូនដំណឹង', en: 'Announcements' },
      subtitle: {
        km: 'សេចក្ដីសម្រេច ការណែនាំរដ្ឋបាល និងការអញ្ជើញចូលរួមកម្មវិធីផ្លូវការរបស់ស្ថាប័ន។',
        en: 'Official administrative directives, program notices, and formal public bulletins.',
      },
      viewAll: { km: 'មើលសេចក្ដីជូនដំណឹងទាំងអស់', en: 'View All Announcements' },
      showLess: { km: 'បង្ហាញតិចជាងមុន', en: 'Show Highlighted Only' },
      readMore: { km: 'អានលម្អិត', en: 'Read More' },
      urgentLabel: { km: 'សំខាន់បន្ទាន់', en: 'Urgent Notice' },
    },
    events: {
      kicker: { km: 'ប្រតិទិនស្ថាប័ន', en: 'Institutional Calendar' },
      title: { km: 'ព្រឹត្តិការណ៍', en: 'Events' },
      subtitle: {
        km: 'សន្និសីទ សិក្ខាសាលា និងវេទិកាពិគ្រោះយោបល់ប្រចាំឆ្នាំរបស់ស្ថាប័ន ម.ស.ក។',
        en: 'Symposiums, technical workshops, and stakeholder forums hosted by M.S.K.',
      },
      viewDetails: { km: 'មើលព័ត៌មានលម្អិត', en: 'View Event Details' },
    },
    activities: {
      kicker: { km: 'ការអនុវត្តជាក់ស្ដែង', en: 'Field & Program Operations' },
      title: { km: 'សកម្មភាព', en: 'Institutional Activities' },
      subtitle: {
        km: 'កម្រងសកម្មភាពចុះមូលដ្ឋាន ការបណ្ដុះបណ្ដាល និងកិច្ចសហប្រតិបត្តិការតាមបណ្ដាខេត្ត។',
        en: 'Field missions, civic capacity workshops, and provincial partnerships across communities.',
      },
      viewDetails: { km: 'មើលលម្អិត', en: 'View Details' },
    },
    about: {
      kicker: { km: 'អត្តសញ្ញាណ និងបេសកកម្ម', en: 'Identity & Mandate' },
      title: { km: 'អំពីស្ថាប័ន', en: 'About the Institution' },
      readMore: { km: 'អានធម្មនុញ្ញស្ថាប័ន', en: 'Read Institutional Charter' },
    },
    leadership: {
      kicker: { km: 'អភិបាលកិច្ច និងនាយកដ្ឋាន', en: 'Governance & Organization' },
      title: { km: 'ថ្នាក់ដឹកនាំ និងរចនាសម្ព័ន្ធស្ថាប័ន', en: 'Leadership & Organization Structure' },
      subtitle: {
        km: 'គណៈគ្រប់គ្រង និងរចនាសម្ព័ន្ធនាយកដ្ឋានជំនាញដែលដឹកនាំការងារប្រចាំថ្ងៃ។',
        en: 'Executive leadership team and departmental governance architecture.',
      },
    },
    stats: {
      kicker: { km: 'សូចនាករលទ្ធផល (២០២១–២០២៦)', en: 'Verified Impact Indicators (2021–2026)' },
      title: { km: 'ស្ថិតិ និងសមិទ្ធផល', en: 'Statistics & Achievements' },
    },
    news: {
      kicker: { km: 'ព្រឹត្តិបត្រ និងសេចក្ដីរាយការណ៍', en: 'Press & Publications' },
      title: { km: 'ព័ត៌មាន និងប្រព័ន្ធផ្សព្វផ្សាយ', en: 'News & Media' },
      readMore: { km: 'អានអត្ថបទពេញ', en: 'Read More' },
    },
    gallery: {
      kicker: { km: 'បណ្ណសាររូបភាព និងវីដេអូ', en: 'Visual Archive' },
      title: { km: 'វិចិត្រសាលរូបភាព និងវីដេអូ', en: 'Photo & Video Gallery' },
    },
    contact: {
      kicker: { km: 'សេវាទំនាក់ទំនងសាធារណៈ', en: 'Public Inquiry Desk' },
      title: { km: 'ទំនាក់ទំនងមកកាន់ស្ថាប័ន', en: 'Contact Us' },
    },
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-hq',
    imageUrl: IMAGES.heroHeadquarters,
    kicker: {
      km: 'គេហទំព័រផ្លូវការ · ស្ថាប័ន ម.ស.ក',
      en: 'Official Institutional Portal · M.S.K.',
    },
    title: {
      km: 'មជ្ឈមណ្ឌលសិក្សា និងការអភិវឌ្ឍស្ថាប័ន (ម.ស.ក)',
      en: 'Institute for Institutional Studies & Development (M.S.K.)',
    },
    headline: {
      km: 'កសាងទំនុកចិត្តស្ថាប័ន និងការអភិវឌ្ឍសហគមន៍ប្រកបដោយចីរភាព',
      en: 'Advancing Institutional Integrity, Research, and Public Service',
    },
    intro: {
      km: 'ស្ថាប័ន ម.ស.ក បំពេញបេសកកម្មលើការស្រាវជ្រាវគោលនយោបាយ ការកសាងសមត្ថភាពធនធានមនុស្ស និងការសម្របសម្រួលកិច្ចសហប្រតិបត្តិការសាធារណៈប្រកបដោយស្តង់ដារវិជ្ជាជីវៈ និងតម្លាភាព។',
      en: 'M.S.K. Institution coordinates applied policy research, civic capacity building, and cross-sector institutional programs anchored in transparency and measurable public outcomes.',
    },
    primaryCtaHref: '#about',
    primaryCtaLabel: { km: 'ស្វែងយល់បន្ថែម', en: 'Learn More' },
    secondaryCtaHref: '#announcements',
    secondaryCtaLabel: { km: 'មើលសេចក្ដីជូនដំណឹង', en: 'View Announcements' },
  },
  {
    id: 'slide-policy',
    imageUrl: IMAGES.policySummit,
    kicker: {
      km: 'អាហារូបករណ៍ និងការស្រាវជ្រាវ ២០២៧',
      en: '2027 Research & Policy Fellowship',
    },
    title: {
      km: 'ការបើកទទួលពាក្យស្នើសុំមូលនិធិស្រាវជ្រាវគោលនយោបាយ',
      en: 'Annual Policy Research & Governance Assembly',
    },
    headline: {
      km: 'ជំរុញការវិភាគភស្តុតាង និងនវានុវត្តន៍សេវាសាធារណៈឌីជីថល',
      en: 'Strengthening Evidence-Based Public Policy & Digital Governance',
    },
    intro: {
      km: 'កម្មវិធីមូលនិធិស្រាវជ្រាវប្រចាំឆ្នាំ ២០២៧ គាំទ្រដល់អ្នកស្រាវជ្រាវ និងមន្ត្រីជំនាញក្នុងការសិក្សាអំពីអភិបាលកិច្ចមូលដ្ឋាន ការបន្ស៊ាំនឹងអាកាសធាតុ និងជំនាញយុវជន។',
      en: 'Supporting policy scholars and practitioners examining digital public administration, rural climate resilience, and workforce readiness across Cambodia.',
    },
    primaryCtaHref: '#announcements',
    primaryCtaLabel: { km: 'អានសេចក្ដីជូនដំណឹង', en: 'Read Official Notice' },
    secondaryCtaHref: '#news',
    secondaryCtaLabel: { km: 'របាយការណ៍ស្រាវជ្រាវ', en: 'View Publications' },
  },
  {
    id: 'slide-forum',
    imageUrl: IMAGES.dialogueForum,
    kicker: {
      km: 'វេទិកាជាតិ · ១៨ ធ្នូ ២០២៦',
      en: 'National Policy Forum · 18 Dec 2026',
    },
    title: {
      km: 'វេទិកាជាតិស្ដីពី អភិបាលកិច្ចឌីជីថល និងនវានុវត្តន៍',
      en: 'Executive Dialogue & Multi-Sector Roundtable',
    },
    headline: {
      km: 'តភ្ជាប់ស្ថាប័នសាធារណៈ គ្រឹះស្ថានសិក្សា និងដៃគូអភិវឌ្ឍន៍',
      en: 'Convening Public Administrators, Scholars & Civic Partners',
    },
    intro: {
      km: 'កិច្ចប្រជុំកំពូលប្រចាំឆ្នាំនៅសាលប្រជុំធំទីស្នាក់ការ ម.ស.ក ដើម្បីពិភាក្សាអំពីស្តង់ដារទិន្នន័យសាធារណៈ និងតម្លាភាពសេវាកម្ម។',
      en: 'Join our annual plenary dialogue at M.S.K. Headquarters reviewing interoperable public data standards and transparent service delivery.',
    },
    primaryCtaHref: '#events',
    primaryCtaLabel: { km: 'មើលប្រតិទិនព្រឹត្តិការណ៍', en: 'Explore Events' },
    secondaryCtaHref: '#contact',
    secondaryCtaLabel: { km: 'ទំនាក់ទំនងចុះឈ្មោះ', en: 'Inquire to Attend' },
  },
  {
    id: 'slide-outreach',
    imageUrl: IMAGES.fieldTraining,
    kicker: {
      km: 'សកម្មភាពមូលដ្ឋាន · ២៥ ខេត្ត-រាជធានី',
      en: 'Field Operations · 25 Provinces',
    },
    title: {
      km: 'កម្មវិធីកសាងសមត្ថភាព និងភាពជាអ្នកដឹកនាំសហគមន៍',
      en: 'Provincial Capacity Building & Civic Outreach',
    },
    headline: {
      km: 'ពង្រឹងធនធានមនុស្ស និងការគ្រប់គ្រងគម្រោងនៅថ្នាក់ក្រោមជាតិ',
      en: 'Empowering Local Committees & Community Leadership Nationwide',
    },
    intro: {
      km: 'ក្រុមការងារបច្ចេកទេសនៃស្ថាប័ន ម.ស.ក ចុះអនុវត្តផ្ទាល់តាមបណ្ដាខេត្ត ដើម្បីបណ្ដុះបណ្ដាលផែនការថវិកា និងអភិបាលកិច្ចសហគមន៍។',
      en: 'Mobile M.S.K. facilitation teams deliver applied project governance and participatory planning clinics directly to rural districts.',
    },
    primaryCtaHref: '#activities',
    primaryCtaLabel: { km: 'មើលសកម្មភាព', en: 'View Activities' },
    secondaryCtaHref: '#gallery',
    secondaryCtaLabel: { km: 'វិចិត្រសាលរូបភាព', en: 'Media Gallery' },
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-01',
    referenceCode: 'ម.ស.ក/សជណ/២០២៦-១០៤',
    category: 'urgent',
    isUrgent: true,
    isFeatured: true,
    date: { km: '០៣ ធ្នូ ២០២៦', en: '03 Dec 2026' },
    title: {
      km: 'សេចក្ដីជូនដំណឹងស្ដីពី ការបើកទទួលពាក្យស្នើសុំអាហារូបករណ៍ស្រាវជ្រាវប្រចាំឆ្នាំ ២០២៧',
      en: 'Official Notice: Call for 2027 Annual Institutional Research Fellowship Applications',
    },
    summary: {
      km: 'ស្ថាប័ន ម.ស.ក សូមជូនដំណឹងដល់អ្នកស្រាវជ្រាវ និងមន្ត្រីជំនាញអំពីកាលបរិច្ឆេទដាក់ពាក្យស្នើសុំមូលនិធិស្រាវជ្រាវគោលនយោបាយសាធារណៈ និងការអភិវឌ្ឍសហគមន៍ ចាប់ពីថ្ងៃជូនដំណឹងនេះរហូតដល់ថ្ងៃទី ៣០ មករា ២០២៧។',
      en: 'M.S.K. Institution invites qualified researchers and policy practitioners to submit fellowship proposals for the 2027 public governance and community development research cycle before January 30, 2027.',
    },
    fullContent: [
      {
        km: 'ស្ថាប័ន ម.ស.ក មានកិត្តិយសសូមជូនដំណឹងដល់សាធារណជន គ្រឹះស្ថានសិក្សា និងមន្ត្រីជំនាញទាំងអស់ឱ្យបានជ្រាបថា កម្មវិធីមូលនិធិស្រាវជ្រាវប្រចាំឆ្នាំ ២០២៧ ត្រូវបានបើកទទួលពាក្យជាផ្លូវការ។',
        en: 'M.S.K. Institution formally announces the opening of the 2027 Research Fellowship cycle for academic partners, independent policy analysts, and civic practitioners.',
      },
      {
        km: 'ប្រធានបទអាទិភាពរួមមាន៖ (១) អភិបាលកិច្ចឌីជីថល និងសេវាសាធារណៈមូលដ្ឋាន (២) ការបន្ស៊ាំនឹងការប្រែប្រួលអាកាសធាតុនៅតំបន់ជនបទ និង (៣) ការអភិវឌ្ឍជំនាញវិជ្ជាជីវៈយុវជន។',
        en: 'Priority themes include: (1) Digital Governance and Local Public Services, (2) Rural Climate Resilience, and (3) Youth Technical & Civic Capacity Development.',
      },
      {
        km: 'បេក្ខជនត្រូវភ្ជាប់មកជាមួយនូវគម្រោងសំណើលម្អិត ប្រវត្តិរូបសង្ខេប និងលិខិតឧទ្ទេសនាមផ្ញើមកកាន់លេខាធិការដ្ឋានវិទ្យាសាស្ត្រ តាមរយៈសារអេឡិចត្រូនិកផ្លូវការរបស់ស្ថាប័ន។',
        en: 'Applicants must submit a structured research proposal, curriculum vitae, and institutional endorsement letter to the Research Secretariat via official channels.',
      },
    ],
    issuer: { km: 'លេខាធិការដ្ឋានកិច្ចការស្រាវជ្រាវ', en: 'Office of the Research Secretariat' },
    imageUrl: IMAGES.policySummit,
  },
  {
    id: 'ann-02',
    referenceCode: 'ម.ស.ក/រដ/២០២៦-០៩៨',
    category: 'administrative',
    isUrgent: false,
    date: { km: '២៧ វិច្ឆិកា ២០២៦', en: '27 Nov 2026' },
    title: {
      km: 'ការកែសម្រួលម៉ោងផ្ដល់សេវាពិគ្រោះយោបល់ និងទទួលឯកសារសាធារណៈប្រចាំត្រីមាសទី៤',
      en: 'Updated Fourth-Quarter Schedule for Public Document Submissions & Consultations',
    },
    summary: {
      km: 'ដើម្បីសម្រួលដល់ដំណើរការទទួលឯកសារផ្លូវការ ការិយាល័យច្រកចេញចូលតែមួយរបស់ស្ថាប័ននឹងបន្តបើកបម្រើសេវានៅថ្ងៃច័ន្ទ ដល់ថ្ងៃសុក្រ ចាប់ពីម៉ោង ០៨:០០ ដល់ ១៧:០០។',
      en: 'To streamline public submissions, the M.S.K. One-Window Desk operates Monday through Friday from 08:00 to 17:00 without midday closure.',
    },
    fullContent: [
      {
        km: 'ការិយាល័យរដ្ឋបាលកណ្ដាលនៃស្ថាប័ន ម.ស.ក សូមជម្រាបជូនដល់ស្ថាប័នដៃគូ និងសាធារណជនអំពីកាលវិភាគទទួលឯកសារថ្មីដែលមានប្រសិទ្ធភាពចាប់ពីថ្ងៃទី ០១ ធ្នូ ២០២៦។',
        en: 'The Central Administration Office informs partner organizations and visitors of the streamlined counter schedule effective December 1, 2026.',
      },
    ],
    issuer: { km: 'នាយកដ្ឋានរដ្ឋបាល និងធនធានមនុស្ស', en: 'Department of Administration' },
  },
  {
    id: 'ann-03',
    referenceCode: 'ម.ស.ក/កម/២០២៦-០៩១',
    category: 'programs',
    isUrgent: false,
    date: { km: '១៩ វិច្ឆិកា ២០២៦', en: '19 Nov 2026' },
    title: {
      km: 'ការប្រកាសលទ្ធផលវគ្គបណ្ដុះបណ្ដាលស្ដីពី ការគ្រប់គ្រងគម្រោងសហគមន៍ជំនាន់ទី ៨',
      en: 'Completion Results: Cohort VIII Civic Project Management Certification',
    },
    summary: {
      km: 'សិក្ខាកាមចំនួន ១២៤ រូបមកពី ១៤ ខេត្ត-រាជធានី បានបញ្ចប់វគ្គសិក្សាដោយជោគជ័យ និងទទួលបានវិញ្ញាបនបត្របញ្ជាក់ការសិក្សាផ្លូវការ។',
      en: 'A total of 124 municipal and community practitioners from 14 provinces successfully completed Cohort VIII training assessments.',
    },
    fullContent: [
      {
        km: 'បញ្ជីឈ្មោះសិក្ខាកាមជ័យលាភី និងនីតិវិធីទទួលវិញ្ញាបនបត្រត្រូវបានផ្សព្វផ្សាយនៅការិយាល័យកម្មវិធីបណ្ដុះបណ្ដាល។',
        en: 'Certified participant rosters and credential pickup schedules are available through the Training & Capacity Division.',
      },
    ],
    issuer: { km: 'នាយកដ្ឋានបណ្ដុះបណ្ដាល និងអភិវឌ្ឍន៍', en: 'Capacity Development Division' },
  },
  {
    id: 'ann-04',
    referenceCode: 'ម.ស.ក/លទ/២០២៦-០៨៥',
    category: 'procurement',
    isUrgent: true,
    date: { km: '១២ វិច្ឆិកា ២០២៦', en: '12 Nov 2026' },
    title: {
      km: 'សេចក្ដីអញ្ជើញដេញថ្លៃជាសាធារណៈ សម្រាប់ការផ្គត់ផ្គង់ប្រព័ន្ធបច្ចេកវិទ្យាបណ្ណសារឌីជីថល',
      en: 'Public Tender Notice: Institutional Digital Archive Infrastructure Upgrade',
    },
    summary: {
      km: 'គណៈកម្មការលទ្ធកម្មសូមអញ្ជើញក្រុមហ៊ុនដែលមានអាជ្ញាប័ណ្ណស្របច្បាប់ដាក់សំណើបច្ចេកទេស និងហិរញ្ញវត្ថុមុនថ្ងៃទី ២២ ធ្នូ ២០២៦។',
      en: 'Licensed technology vendors are invited to submit sealed technical and financial bids for the archive digitization platform prior to December 22, 2026.',
    },
    fullContent: [
      {
        km: 'ឯកសារដេញថ្លៃផ្លូវការអាចទំនាក់ទំនងស្នើសុំបាននៅអង្គភាពលទ្ធកម្ម ជាន់ទី ២ អគារ ម.ស.ក រៀងរាល់ម៉ោងធ្វើការ។',
        en: 'Official tender dossiers may be obtained from the Procurement Unit, Floor 2, M.S.K. Headquarters during regular business hours.',
      },
    ],
    issuer: { km: 'គណៈកម្មការលទ្ធកម្មផ្ទៃក្នុង', en: 'Internal Procurement Committee' },
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'evt-01',
    status: 'upcoming',
    day: '១៨',
    month: { km: 'ធ្នូ', en: 'DEC' },
    year: '2026',
    time: { km: '០៨:៣០ – ១៦:៣០', en: '08:30 – 16:30' },
    location: { km: 'សាលប្រជុំធំ សម្តេចជា ស៊ីម · អគារ ម.ស.ក', en: 'Grand Plenary Hall · M.S.K. Headquarters' },
    title: {
      km: 'វេទិកាជាតិស្ដីពី អភិបាលកិច្ចឌីជីថល និងនវានុវត្តន៍សេវាសាធារណៈ ២០២៦',
      en: 'National Forum on Digital Governance & Public Service Innovation 2026',
    },
    description: {
      km: 'កិច្ចប្រជុំកំពូលប្រចាំឆ្នាំដែលប្រមូលផ្ដុំអ្នកជំនាញគោលនយោបាយ សាស្ត្រាចារ្យ និងតំណាងអង្គការដៃគូដើម្បីពិភាក្សាអំពីស្តង់ដារទិន្នន័យសាធារណៈ។',
      en: 'Annual policy dialogue convening public administrators, researchers, and civic partners to review digital public infrastructure standards.',
    },
    agenda: [
      { km: '០៨:៣០ · ការចុះឈ្មោះ និងសុន្ទរកថាបើកកម្មវិធី', en: '08:30 · Delegate Registration & Opening Keynote' },
      { km: '១០:០០ · កិច្ចពិភាក្សាតុមូល៖ តម្លាភាពទិន្នន័យសាធារណៈ', en: '10:00 · Plenary Panel: Public Data Transparency' },
      { km: '១៤:០០ · សិក្ខាសាលាក្រុមតូច និងសេចក្ដីសន្និដ្ឋានរួម', en: '14:00 · Working Group Sessions & Joint Communiqué' },
    ],
    organizer: { km: 'នាយកដ្ឋានស្រាវជ្រាវគោលនយោបាយ', en: 'Policy Research Directorate' },
    imageUrl: IMAGES.dialogueForum,
    plateCode: 'EVT-2026-12',
  },
  {
    id: 'evt-02',
    status: 'ongoing',
    day: '០៤',
    month: { km: 'ធ្នូ', en: 'DEC' },
    year: '2026',
    time: { km: '០៩:០០ – ១៧:០០', en: '09:00 – 17:00' },
    location: { km: 'មជ្ឈមណ្ឌលសិក្សា ម.ស.ក · ខណ្ឌចំការមន', en: 'M.S.K. Training Annex · Chamkar Mon' },
    title: {
      km: 'សិក្ខាសាលាបច្ចេកទេសស្ដីពី ការវាយតម្លៃផលប៉ះពាល់កម្មវិធីអភិវឌ្ឍន៍មូលដ្ឋាន',
      en: 'Technical Workshop: Impact Assessment for Local Development Programs',
    },
    description: {
      km: 'កម្មវិធីអនុវត្តផ្ទាល់រយៈពេល ៣ ថ្ងៃសម្រាប់មន្ត្រីត្រួតពិនិត្យ និងវាយតម្លៃគម្រោងនៅថ្នាក់ក្រោមជាតិ។',
      en: 'Three-day practical methodology workshop for sub-national monitoring and evaluation specialists.',
    },
    agenda: [
      { km: 'ថ្ងៃទី១ · វិធីសាស្ត្រប្រមូលទិន្នន័យបឋម', en: 'Day 1 · Baseline Field Data Methodology' },
      { km: 'ថ្ងៃទី២ · ការវិភាគសូចនាករគុណភាព', en: 'Day 2 · Qualitative Indicator Analysis' },
      { km: 'ថ្ងៃទី៣ · ការរៀបចំរបាយការណ៍លទ្ធផល', en: 'Day 3 · Evidence Reporting Framework' },
    ],
    organizer: { km: 'នាយកដ្ឋានបណ្ដុះបណ្ដាល និងអភិវឌ្ឍន៍', en: 'Capacity Development Division' },
    imageUrl: IMAGES.aboutHall,
    plateCode: 'EVT-2026-11',
  },
  {
    id: 'evt-03',
    status: 'completed',
    day: '១៥',
    month: { km: 'វិច្ឆិកា', en: 'NOV' },
    year: '2026',
    time: { km: '១៣:៣០ – ១៧:០០', en: '13:30 – 17:00' },
    location: { km: 'ខេត្តសៀមរាប · សាលសន្និសីទតំបន់', en: 'Siem Reap Regional Conference Center' },
    title: {
      km: 'កិច្ចប្រជុំពិគ្រោះយោបល់តំបន់ស្ដីពី កិច្ចសហប្រតិបត្តិការអភិវឌ្ឍន៍ជនបទ',
      en: 'Regional Consultative Assembly on Sustainable Rural Partnerships',
    },
    description: {
      km: 'កិច្ចពិភាក្សារួមរវាងស្ថាប័ន ម.ស.ក អាជ្ញាធរមូលដ្ឋាន និងសហគមន៍កសិកម្មទាំង ៥ ខេត្តជុំវិញបឹងទន្លេសាប។',
      en: 'Multi-stakeholder dialogue connecting M.S.K. specialists with provincial authorities and cooperatives across five Tonle Sap provinces.',
    },
    agenda: [
      { km: 'របាយការណ៍សមិទ្ធផលប្រចាំឆ្នាំតំបន់', en: 'Regional Annual Progress Review' },
      { km: 'អនុសាសន៍គោលនយោបាយសម្រាប់ឆ្នាំ ២០២៧', en: '2027 Joint Policy Recommendations' },
    ],
    organizer: { km: 'នាយកដ្ឋានកិច្ចសហប្រតិបត្តិការតំបន់', en: 'Regional Cooperation Office' },
    plateCode: 'EVT-2026-09',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-01',
    date: { km: '២២ វិច្ឆិកា ២០២៦', en: '22 Nov 2026' },
    location: { km: 'ខេត្តកំពង់ធំ', en: 'Kampong Thom Province' },
    category: { km: 'ការកសាងសមត្ថភាព', en: 'Capacity Building' },
    title: {
      km: 'វគ្គបណ្ដុះបណ្ដាលភាពជាអ្នកដឹកនាំសហគមន៍ និងការគ្រប់គ្រងធនធានមូលដ្ឋាន',
      en: 'Community Leadership & Local Resource Stewardship Seminar',
    },
    description: {
      km: 'ក្រុមការងារបច្ចេកទេសនៃស្ថាប័ន ម.ស.ក បានរៀបចំវគ្គសិក្សាអនុវត្តផ្ទាល់ជូនតំណាងសហគមន៍ចំនួន ៦៥ រូប ផ្ដោតលើផែនការថវិកា និងតម្លាភាពការងារ។',
      en: 'M.S.K. field facilitators conducted an applied seminar for 65 local representatives focusing on participatory budgeting and transparent project governance.',
    },
    highlights: [
      { km: 'ការអនុវត្តជាក់ស្ដែងលើការរៀបចំផែនការសកម្មភាពឃុំ', en: 'Hands-on commune action planning exercises' },
      { km: 'កិច្ចពិភាក្សាដោះស្រាយបញ្ហាប្រឈមរួម', en: 'Collaborative problem-solving clinics' },
      { km: 'ការចែកចាយសៀវភៅណែនាំបច្ចេកទេសជាភាសាខ្មែរ', en: 'Distribution of Khmer technical reference manuals' },
    ],
    imageUrl: IMAGES.fieldTraining,
    participantsCount: '65',
  },
  {
    id: 'act-02',
    date: { km: '០៩ វិច្ឆិកា ២០២៦', en: '09 Nov 2026' },
    location: { km: 'រាជធានីភ្នំពេញ', en: 'Phnom Penh' },
    category: { km: 'ស្រាវជ្រាវ និងបណ្ណសារ', en: 'Research & Archives' },
    title: {
      km: 'កម្មវិធីបើកទូលាយបណ្ណសារស្រាវជ្រាវ និងបណ្ណាល័យឯកសារសាធារណៈ',
      en: 'Open Institutional Library & Public Policy Archive Initiative',
    },
    description: {
      km: 'ការដាក់ឱ្យប្រើប្រាស់បន្ទប់អានឯកសារស្រាវជ្រាវសាធារណៈសម្រាប់និស្សិត អ្នកស្រាវជ្រាវ និងមន្ត្រីរាជការ ដោយឥតគិតថ្លៃ។',
      en: 'Launch of open public reading access to M.S.K.’s curated policy monographs, historical datasets, and institutional study halls.',
    },
    highlights: [
      { km: 'សៀវភៅ និងរបាយការណ៍ជាង ៤,៥០០ ក្បាល', en: 'Over 4,500 catalogued policy reports and volumes' },
      { km: 'ប្រព័ន្ធស្វែងរកឯកសារឌីជីថលរហ័ស', en: 'Digital archive indexing terminal access' },
    ],
    imageUrl: IMAGES.aboutHall,
    participantsCount: '180+',
  },
  {
    id: 'act-03',
    date: { km: '២៨ តុលា ២០២៦', en: '28 Oct 2026' },
    location: { km: 'ទីស្នាក់ការ ម.ស.ក', en: 'M.S.K. Campus' },
    category: { km: 'កិច្ចសហប្រតិបត្តិការ', en: 'Institutional Exchange' },
    title: {
      km: 'ពិធីចុះហត្ថលេខាលើអនុស្សរណៈយោគយល់គ្នាជាមួយគ្រឹះស្ថានឧត្តមសិក្សាដៃគូ',
      en: 'Signing of Joint Academic Cooperation Memoranda with Partner Universities',
    },
    description: {
      km: 'ការពង្រឹងបណ្ដាញផ្លាស់ប្ដូរអ្នកស្រាវជ្រាវ កម្មវិធីកម្មសិក្សានិស្សិត និងការបោះពុម្ពផ្សាយទិនានុប្បវត្តិវិទ្យាសាស្ត្ររួមគ្នា។',
      en: 'Establishing joint research fellowships, student internship placements, and peer-reviewed policy publication exchanges.',
    },
    highlights: [
      { km: 'កិច្ចព្រមព្រៀងជាមួយសាកលវិទ្យាល័យចំនួន ៦', en: 'Formal agreements across 6 academic institutions' },
      { km: 'អាហារូបករណ៍កម្មសិក្សា ៣០ កន្លែងក្នុងមួយឆ្នាំ', en: '30 annual graduate research placements' },
    ],
    imageUrl: IMAGES.heroHeadquarters,
    participantsCount: '95',
  },
];

export const ABOUT_CONTENT = {
  intro: {
    km: 'ស្ថាប័ន ម.ស.ក (មជ្ឈមណ្ឌលសិក្សា និងការអភិវឌ្ឍស្ថាប័ន) គឺជាស្ថាប័នឯករាជ្យផ្នែកសិក្សាស្រាវជ្រាវ អភិវឌ្ឍន៍សមត្ថភាព និងសម្របសម្រួលគោលនយោបាយសាធារណៈ។ ចាប់តាំងពីការបង្កើតឡើង ស្ថាប័នបានផ្ដោតលើការផ្ដល់ភស្តុតាងវិទ្យាសាស្ត្រ ការបណ្ដុះបណ្ដាលធនធានមនុស្ស និងការកសាងភាពជាដៃគូប្រកបដោយទំនុកចិត្ត។',
    en: 'M.S.K. Institution (Institute for Institutional Studies & Development) serves as a dedicated center for applied policy research, institutional capacity building, and civic dialogue. Since its founding, the institution has upheld evidence-led inquiry and transparent public collaboration.',
  },
  history: {
    km: 'បង្កើតឡើងក្នុងឆ្នាំ ២០១៤ តាមរយៈការរួមបញ្ចូលគ្នានៃក្រុមអ្នកស្រាវជ្រាវ និងអ្នកអភិវឌ្ឍន៍ស្ថាប័ននៅរាជធានីភ្នំពេញ ម.ស.ក បានវិវត្តពីអង្គភាពសិក្សាតូចមួយទៅជាមជ្ឈមណ្ឌលពហុជំនាញដែលមាននាយកដ្ឋានស្រាវជ្រាវ កម្មវិធីបណ្ដុះបណ្ដាលថ្នាក់ជាតិ និងបណ្ដាញដៃគូគ្របដណ្ដប់ទូទាំង ២៥ រាជធានី-ខេត្ត។ (ខ្លឹមសារគំរូតំណាងស្ថាប័ន)',
    en: 'Established in 2014 in Phnom Penh by a coalition of institutional scholars and civic planners, M.S.K. has grown from a focused policy unit into a multidisciplinary center operating research directorates, training divisions, and regional coordination desks across all 25 provinces. (Representative institutional profile)',
  },
  vision: {
    km: 'ក្លាយជាស្ថាប័នគំរូឈានមុខគេក្នុងតំបន់លើការស្រាវជ្រាវគោលនយោបាយ អភិបាលកិច្ចល្អ និងការអភិវឌ្ឍសមត្ថភាពស្ថាប័នប្រកបដោយចីរភាព។',
    en: 'To serve as a benchmark regional institution for applied governance research, institutional integrity, and sustainable public capacity development.',
  },
  mission: {
    km: 'ផលិតចំណេះដឹងស្រាវជ្រាវដែលអាចអនុវត្តបាន លើកកម្ពស់សមត្ថភាពមន្ត្រី និងអ្នកដឹកនាំសហគមន៍ និងជំរុញកិច្ចសន្ទនាសាធារណៈដោយផ្អែកលើទិន្នន័យ និងក្រមសីលធម៌។',
    en: 'To produce actionable empirical research, strengthen public and community leadership competencies, and foster ethical, evidence-grounded institutional dialogue.',
  },
  coreValues: [
    {
      code: '01',
      title: { km: 'សុចរិតភាព និងតម្លាភាព', en: 'Integrity & Transparency' },
      desc: {
        km: 'រាល់ការសម្រេចចិត្ត និងលទ្ធផលស្រាវជ្រាវត្រូវគោរពតាមស្តង់ដារវិជ្ជាជីវៈ និងគណនេយ្យភាពសាធារណៈ។',
        en: 'Every institutional decision and research output adheres to verifiable ethical and public accountability standards.',
      },
    },
    {
      code: '02',
      title: { km: 'វិជ្ជាជីវៈ និងគុណភាព', en: 'Methodological Rigor' },
      desc: {
        km: 'ផ្អែកលើភស្តុតាងជាក់ស្ដែង ការវិភាគស៊ីជម្រៅ និងការត្រួតពិនិត្យគុណភាពយ៉ាងម៉ត់ចត់។',
        en: 'Grounded in empirical evidence, peer review, and disciplined analytical standards.',
      },
    },
    {
      code: '03',
      title: { km: 'កិច្ចសហប្រតិបត្តិការ', en: 'Inclusive Partnership' },
      desc: {
        km: 'បើកទូលាយដល់ការចូលរួមពីសហគមន៍ គ្រឹះស្ថានសិក្សា និងដៃគូអភិវឌ្ឍន៍គ្រប់កម្រិត។',
        en: 'Fostering respectful collaboration across civic communities, universities, and public institutions.',
      },
    },
    {
      code: '04',
      title: { km: 'នវានុវត្តន៍ប្រកបដោយចីរភាព', en: 'Sustainable Innovation' },
      desc: {
        km: 'អភិវឌ្ឍដំណោះស្រាយឌីជីថល និងដំណើរការស្ថាប័នដែលឆ្លើយតបទៅនឹងតម្រូវការអនាគត។',
        en: 'Designing resilient digital and organizational systems built for long-term civic benefit.',
      },
    },
  ],
  objectives: [
    {
      km: 'បោះពុម្ពរបាយការណ៍ស្រាវជ្រាវគោលនយោបាយប្រចាំឆ្នាំចំនួន ២០+ ច្បាប់ដែលមានការត្រួតពិនិត្យគុណភាព',
      en: 'Publish 20+ peer-reviewed policy monographs and governance assessments annually',
    },
    {
      km: 'បណ្ដុះបណ្ដាល និងពង្រឹងជំនាញមន្ត្រីបច្ចេកទេស និងថ្នាក់ដឹកនាំមូលដ្ឋាននៅទូទាំងប្រទេស',
      en: 'Deliver accredited technical and leadership training across national and provincial institutions',
    },
    {
      km: 'កសាងប្រព័ន្ធបណ្ណសារទិន្នន័យសាធារណៈបើកទូលាយសម្រាប់ការសិក្សា និងការអភិវឌ្ឍ',
      en: 'Maintain an open-access institutional research repository for scholars and public planners',
    },
  ],
};

export const LEADERS: LeaderProfile[] = [
  {
    id: 'ldr-01',
    initials: 'ស.វ',
    name: { km: 'បណ្ឌិត សុខ វណ្ណារិទ្ធ (គំរូ)', en: 'Dr. Sok Vannarith (Placeholder)' },
    position: { km: 'ប្រធានក្រុមប្រឹក្សាភិបាល និងនាយកប្រតិបត្តិ', en: 'Chairman & Executive Director' },
    division: { km: 'ការិយាល័យអគ្គនាយកដ្ឋាន', en: 'Office of the Executive Directorate' },
    tenure: { km: '២០២០ – បច្ចុប្បន្ន', en: '2020 – Present' },
    biography: {
      km: 'មានបទពិសោធន៍ជាង ២២ ឆ្នាំក្នុងការគ្រប់គ្រងស្ថាប័នសាធារណៈ គោលនយោបាយអភិវឌ្ឍន៍ និងការដឹកនាំកម្មវិធីកំណែទម្រង់រដ្ឋបាល។',
      en: 'Brings over 22 years of senior governance leadership, public policy design, and institutional modernization advisory.',
    },
    imageUrl: IMAGES.directorPortrait,
  },
  {
    id: 'ldr-02',
    initials: 'គ.ស',
    name: { km: 'លោកស្រី គឹម សុភាវី (គំរូ)', en: 'Ms. Kim SopheaVy (Placeholder)' },
    position: { km: 'នាយិការងទទួលបន្ទុកស្រាវជ្រាវ និងគោលនយោបាយ', en: 'Deputy Director for Research & Policy' },
    division: { km: 'នាយកដ្ឋានស្រាវជ្រាវ', en: 'Directorate of Policy Research' },
    tenure: { km: '២០២១ – បច្ចុប្បន្ន', en: '2021 – Present' },
    biography: {
      km: 'ដឹកនាំក្រុមអ្នកវិភាគទិន្នន័យ និងកម្មវិធីអាហារូបករណ៍ស្រាវជ្រាវរបស់ស្ថាប័ន ម.ស.ក ដោយផ្ដោតលើអភិបាលកិច្ចឌីជីថល។',
      en: 'Oversees empirical research programs, annual fellowships, and digital governance evaluation studies.',
    },
  },
  {
    id: 'ldr-03',
    initials: 'ច.រ',
    name: { km: 'លោក ចាន់ រតនៈ (គំរូ)', en: 'Mr. Chan Ratanak (Placeholder)' },
    position: { km: 'នាយករងទទួលបន្ទុកប្រតិបត្តិការ និងហិរញ្ញវត្ថុ', en: 'Deputy Director for Operations & Finance' },
    division: { km: 'នាយកដ្ឋានរដ្ឋបាល និងហិរញ្ញវត្ថុ', en: 'Administration & Finance Division' },
    tenure: { km: '២០១៩ – បច្ចុប្បន្ន', en: '2019 – Present' },
    biography: {
      km: 'ទទួលបន្ទុកសវនកម្មផ្ទៃក្នុង លទ្ធកម្មសាធារណៈ តម្លាភាពថវិកា និងប្រតិបត្តិការទូទៅនៃទីស្នាក់ការកណ្ដាល។',
      en: 'Directs internal compliance, transparent procurement governance, budgeting, and headquarters operations.',
    },
  },
  {
    id: 'ldr-04',
    initials: 'ម.ន',
    name: { km: 'លោកស្រី ម៉ៅ នារីរ័ត្ន (គំរូ)', en: 'Ms. Mao Nearyroth (Placeholder)' },
    position: { km: 'ប្រធាននាយកដ្ឋានបណ្ដុះបណ្ដាល និងកិច្ចសហប្រតិបត្តិការ', en: 'Director of Training & External Partnerships' },
    division: { km: 'នាយកដ្ឋានបណ្ដុះបណ្ដាល', en: 'Training & Partnerships Division' },
    tenure: { km: '២០២២ – បច្ចុប្បន្ន', en: '2022 – Present' },
    biography: {
      km: 'សម្របសម្រួលបណ្ដាញភាពជាដៃគូជាមួយសាកលវិទ្យាល័យ អាជ្ញាធរខេត្ត និងកម្មវិធីបណ្ដុះបណ្ដាលសហគមន៍។',
      en: 'Coordinates university memoranda, provincial capacity-building missions, and stakeholder forums.',
    },
  },
];

export const DEPARTMENTS: DepartmentNode[] = [
  {
    id: 'dept-policy',
    code: 'MSK-D01',
    name: { km: 'នាយកដ្ឋានស្រាវជ្រាវ និងវិភាគគោលនយោបាយ', en: 'Department of Policy Research & Analysis' },
    director: { km: 'លោកស្រី គឹម សុភាវី', en: 'Ms. Kim SopheaVy' },
    mandate: {
      km: 'រៀបចំការសិក្សាស្រាវជ្រាវតាមវិស័យ ការប្រមូលទិន្នន័យភស្តុតាង និងការបោះពុម្ពផ្សាយឯកសារគោលនយោបាយប្រចាំឆ្នាំ។',
      en: 'Conducts empirical sector studies, public data synthesis, and peer-reviewed policy monograph publications.',
    },
    units: [
      { km: 'ការិយាល័យសិក្សាសេដ្ឋកិច្ច-សង្គម', en: 'Socio-Economic Studies Office' },
      { km: 'ការិយាល័យអភិបាលកិច្ចឌីជីថល', en: 'Digital Governance Lab' },
      { km: 'ការិយាល័យបណ្ណសារ និងបោះពុម្ពផ្សាយ', en: 'Archives & Publications Unit' },
    ],
    staffCount: 28,
  },
  {
    id: 'dept-training',
    code: 'MSK-D02',
    name: { km: 'នាយកដ្ឋានបណ្ដុះបណ្ដាល និងកសាងសមត្ថភាព', en: 'Department of Training & Capacity Building' },
    director: { km: 'លោកស្រី ម៉ៅ នារីរ័ត្ន', en: 'Ms. Mao Nearyroth' },
    mandate: {
      km: 'រចនាកម្មវិធីសិក្សាវិជ្ជាជីវៈ សិក្ខាសាលាថ្នាក់ជាតិ និងវគ្គបណ្ដុះបណ្ដាលជំនាញគ្រប់គ្រងគម្រោងនៅថ្នាក់ក្រោមជាតិ។',
      en: 'Designs accredited executive curricula, national workshops, and provincial capacity-building fellowships.',
    },
    units: [
      { km: 'ការិយាល័យអភិវឌ្ឍកម្មវិធីសិក្សា', en: 'Curriculum Development Office' },
      { km: 'ការិយាល័យសម្របសម្រួលបណ្ដាញខេត្ត', en: 'Provincial Field Coordination' },
      { km: 'ការិយាល័យវាយតម្លៃវិញ្ញាបនបត្រ', en: 'Certification & Standards Unit' },
    ],
    staffCount: 24,
  },
  {
    id: 'dept-admin',
    code: 'MSK-D03',
    name: { km: 'នាយកដ្ឋានរដ្ឋបាល ហិរញ្ញវត្ថុ និងសវនកម្ម', en: 'Department of Administration, Finance & Audit' },
    director: { km: 'លោក ចាន់ រតនៈ', en: 'Mr. Chan Ratanak' },
    mandate: {
      km: 'ធានាអភិបាលកិច្ចហិរញ្ញវត្ថុប្រកបដោយតម្លាភាព ការគ្រប់គ្រងធនធានមនុស្ស លទ្ធកម្ម និងសេវាច្រកចេញចូលតែមួយ។',
      en: 'Ensures transparent financial stewardship, human resources governance, procurement integrity, and public counter services.',
    },
    units: [
      { km: 'ការិយាល័យរដ្ឋបាល និងធនធានមនុស្ស', en: 'General Administration & HR' },
      { km: 'ការិយាល័យគណនេយ្យ និងលទ្ធកម្ម', en: 'Accounting & Procurement' },
      { km: 'អង្គភាពសវនកម្មផ្ទៃក្នុង', en: 'Internal Compliance & Audit' },
    ],
    staffCount: 22,
  },
  {
    id: 'dept-comms',
    code: 'MSK-D04',
    name: { km: 'នាយកដ្ឋានទំនាក់ទំនងសាធារណៈ និងបច្ចេកវិទ្យា', en: 'Department of Public Affairs & Digital Systems' },
    director: { km: 'លោក ប៉ែន ពិសិដ្ឋ (គំរូ)', en: 'Mr. Pen Piseth (Placeholder)' },
    mandate: {
      km: 'គ្រប់គ្រងព័ត៌មានផ្លូវការ គេហទំព័រស្ថាប័ន ទំនាក់ទំនងសារព័ត៌មាន និងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថលប្រកបដោយសុវត្ថិភាព។',
      en: 'Manages official institutional communications, media relations, public portal operations, and secure information systems.',
    },
    units: [
      { km: 'ការិយាល័យព័ត៌មាន និងផ្សព្វផ្សាយ', en: 'Press & Public Communications' },
      { km: 'ការិយាល័យបច្ចេកវិទ្យាព័ត៌មាន', en: 'Information Systems & Security' },
      { km: 'ការិយាល័យពិធីការ និងទំនាក់ទំនងដៃគូ', en: 'Protocol & Partner Relations' },
    ],
    staffCount: 18,
  },
];

export const STATISTICS: StatMetric[] = [
  {
    id: 'stat-projects',
    value: 148,
    suffix: '+',
    label: { km: 'គម្រោងសរុបបានអនុវត្ត', en: 'Total Projects Executed' },
    context: { km: '២០១៤ – ២០២៦ · ទូទាំង ២៥ ខេត្ត-រាជធានី', en: '2014–2026 · Across 25 Provinces' },
  },
  {
    id: 'stat-activities',
    value: 312,
    suffix: '',
    label: { km: 'សកម្មភាព និងសិក្ខាសាលា', en: 'Completed Activities & Workshops' },
    context: { km: 'កម្មវិធីបណ្ដុះបណ្ដាល និងវេទិកាសហគមន៍', en: 'Training Seminars & Community Forums' },
  },
  {
    id: 'stat-achievements',
    value: 64,
    suffix: '',
    label: { km: 'របាយការណ៍ និងសមិទ្ធផលគោលនយោបាយ', en: 'Published Policy Monographs' },
    context: { km: 'បោះពុម្ពផ្សាយជាភាសាខ្មែរ និងអង់គ្លេស', en: 'Bilingual Khmer & English Editions' },
  },
  {
    id: 'stat-departments',
    value: 12,
    suffix: '',
    label: { km: 'នាយកដ្ឋាន និងការិយាល័យជំនាញ', en: 'Departments & Technical Divisions' },
    context: { km: 'មន្ត្រី និងអ្នកស្រាវជ្រាវសរុប ៩២ រូប', en: 'Supported by 92 Full-Time Specialists' },
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    isFeatured: true,
    category: { km: 'ព័ត៌មានស្ថាប័ន', en: 'Institutional Briefing' },
    date: { km: '០១ ធ្នូ ២០២៦', en: '01 Dec 2026' },
    author: { km: 'ក្រុមការងារផ្សព្វផ្សាយ ម.ស.ក', en: 'M.S.K. Editorial Desk' },
    readTime: { km: '៤ នាទី', en: '4 min read' },
    title: {
      km: 'ស្ថាប័ន ម.ស.ក បង្ហាញរបាយការណ៍វាយតម្លៃប្រសិទ្ធភាពសេវាសាធារណៈឌីជីថលប្រចាំឆ្នាំ ២០២៦',
      en: 'M.S.K. Releases 2026 Annual Assessment on Digital Public Service Efficiency',
    },
    excerpt: {
      km: 'របាយការណ៍ថ្មីបានសិក្សាលើនីតិវិធីរដ្ឋបាលនៅតាមឃុំ-សង្កាត់ចំនួន ១២០ ដោយបង្ហាញពីការកាត់បន្ថយពេលវេលារង់ចាំរបស់ប្រជាពលរដ្ឋដល់ ៤២% តាមរយៈប្រព័ន្ធសំណើអនឡាញ។',
      en: 'The flagship annual study evaluates administrative workflows across 120 communes, documenting a 42% reduction in citizen processing wait times following digital intake adoption.',
    },
    body: [
      {
        km: 'ក្នុងកិច្ចប្រជុំផ្សព្វផ្សាយជាសាធារណៈនៅទីស្នាក់ការកណ្ដាល នាយកដ្ឋានស្រាវជ្រាវនៃស្ថាប័ន ម.ស.ក បានបង្ហាញលទ្ធផលនៃការស្ទង់មតិរយៈពេល ១០ ខែ ដែលប្រមូលទិន្នន័យពីអ្នកប្រើប្រាស់សេវាសាធារណៈជាង ៣,៨០០ នាក់។',
        en: 'Presented at M.S.K. Headquarters, the ten-month empirical study synthesized feedback from over 3,800 service applicants and 240 local administrative officers.',
      },
      {
        km: 'អនុសាសន៍សំខាន់ៗរួមមានការពង្រីកស្តង់ដារទិន្នន័យអន្តរប្រតិបត្តិការ និងការបណ្ដុះបណ្ដាលជំនាញសុវត្ថិភាពព័ត៌មានជាប្រចាំជូនមន្ត្រីជួរមុខ។',
        en: 'Key recommendations prioritize interoperable data standards and continuous cybersecurity training for frontline municipal clerks.',
      },
    ],
    imageUrl: IMAGES.policySummit,
    plateLabel: 'PRESS · 2026-12',
  },
  {
    id: 'news-02',
    category: { km: 'កិច្ចសហប្រតិបត្តិការ', en: 'Partnerships' },
    date: { km: '២៤ វិច្ឆិកា ២០២៦', en: '24 Nov 2026' },
    author: { km: 'ការិយាល័យទំនាក់ទំនងដៃគូ', en: 'Partner Relations Office' },
    readTime: { km: '៣ នាទី', en: '3 min read' },
    title: {
      km: 'កិច្ចប្រជុំពិភាក្សារវាងគណៈប្រតិភូ ម.ស.ក និងដៃគូបច្ចេកទេសតំបន់អាស៊ាន',
      en: 'M.S.K. Delegation Convenes Technical Dialogue with ASEAN Research Partners',
    },
    excerpt: {
      km: 'ភាគីទាំងពីរបានឯកភាពលើផែនការផ្លាស់ប្ដូរទិន្នន័យស្រាវជ្រាវ និងការរៀបចំវេទិកាសិក្សាប្រចាំតំបន់នៅដើមឆ្នាំ ២០២៧។',
      en: 'Delegations finalized a 2027 framework for cross-border policy data exchange and joint academic symposiums.',
    },
    body: [
      {
        km: 'ជំនួបទ្វេភាគីបានផ្ដោតលើការកសាងបណ្ដាញអ្នកស្រាវជ្រាវវ័យក្មេង និងការចែករំលែកបទពិសោធន៍អភិបាលកិច្ចទីក្រុងឆ្លាតវៃ។',
        en: 'Bilateral sessions focused on early-career researcher mobility and comparative urban governance benchmarks.',
      },
    ],
    imageUrl: IMAGES.dialogueForum,
    plateLabel: 'PRESS · 2026-11',
  },
  {
    id: 'news-03',
    category: { km: 'សកម្មភាពមូលដ្ឋាន', en: 'Field Report' },
    date: { km: '១៤ វិច្ឆិកា ២០២៦', en: '14 Nov 2026' },
    author: { km: 'នាយកដ្ឋានបណ្ដុះបណ្ដាល', en: 'Training Directorate' },
    readTime: { km: '៣ នាទី', en: '3 min read' },
    title: {
      km: 'កម្មវិធីបណ្ដុះបណ្ដាលភាពជាអ្នកដឹកនាំសហគមន៍ពង្រីកវិសាលភាពទៅដល់ស្រុកគោលដៅចំនួន ៨ បន្ថែម',
      en: 'Community Leadership Initiative Expands to 8 Additional Rural Districts',
    },
    excerpt: {
      km: 'មជ្ឈមណ្ឌលសិក្សាចល័តបានចុះជួយសម្របសម្រួលវគ្គហ្វឹកហ្វឺនផ្ទាល់ជូនតំណាងសហគមន៍ និងយុវជនស្ម័គ្រចិត្ត។',
      en: 'Mobile training teams completed intensive field workshops supporting district committees and youth civic volunteers.',
    },
    body: [
      {
        km: 'កម្មវិធីនេះបានជួយពង្រឹងសមត្ថភាពគ្រប់គ្រងគម្រោងខ្នាតតូច និងការរៀបចំរបាយការណ៍ថវិកាប្រកបដោយភាពច្បាស់លាស់។',
        en: 'The expansion equips local committees with structured project tracking and transparent community reporting tools.',
      },
    ],
    imageUrl: IMAGES.fieldTraining,
    plateLabel: 'FIELD · 2026-11',
  },
  {
    id: 'news-04',
    category: { km: 'បណ្ណសារ', en: 'Publications' },
    date: { km: '០៥ វិច្ឆិកា ២០២៦', en: '05 Nov 2026' },
    author: { km: 'លេខាធិការដ្ឋានបោះពុម្ពផ្សាយ', en: 'Publications Desk' },
    readTime: { km: '២ នាទី', en: '2 min read' },
    title: {
      km: 'ការដាក់ឱ្យទាញយកដោយសេរីនូវព្រឹត្តិបត្រសិក្សាស្ថាប័ន ម.ស.ក លេខទី ១៤',
      en: 'Open-Access Release of M.S.K. Institutional Review Quarterly Vol. 14',
    },
    excerpt: {
      km: 'ព្រឹត្តិបត្រលេខថ្មីប្រមូលផ្ដុំអត្ថបទវិភាគចំនួន ៦ ស្ដីពីការអភិវឌ្ឍធនធានមនុស្ស និងហេដ្ឋារចនាសម្ព័ន្ធសហគមន៍។',
      en: 'Volume 14 compiles six peer-reviewed essays examining workforce readiness and local institutional resilience.',
    },
    body: [
      {
        km: 'សាធារណជន និងនិស្សិតអាចអាន និងស្រាវជ្រាវឯកសារទាំងអស់បាននៅបណ្ណាល័យកណ្ដាលនៃស្ថាប័ន ម.ស.ក។',
        en: 'Full print and digital editions are available for public reading at the M.S.K. Central Research Library.',
      },
    ],
    plateLabel: 'JOURNAL · VOL. 14',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    type: 'photo',
    category: 'campus',
    date: { km: 'ធ្នូ ២០២៦', en: 'Dec 2026' },
    title: { km: 'អគារទីស្នាក់ការកណ្ដាល ស្ថាប័ន ម.ស.ក', en: 'M.S.K. Headquarters Architectural Complex' },
    caption: {
      km: 'ទិដ្ឋភាពខាងមុខនៃអគារទីស្នាក់ការកណ្ដាល ស្ថិតនៅមហាវិថីព្រះនរោត្តម រាជធានីភ្នំពេញ។',
      en: 'Main civic facade and landscaped courtyard at M.S.K. Headquarters in Phnom Penh.',
    },
    imageUrl: IMAGES.heroHeadquarters,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-02',
    type: 'video',
    category: 'conferences',
    date: { km: 'វិច្ឆិកា ២០២៦', en: 'Nov 2026' },
    title: { km: 'សង្ខេបវីដេអូ៖ សន្និសីទគោលនយោបាយប្រចាំឆ្នាំ ២០២៦', en: 'Video Briefing: 2026 Annual Policy Assembly Highlights' },
    caption: {
      km: 'បទបង្ហាញសង្ខេបអំពីលទ្ធផលសំខាន់ៗនៃសន្និសីទគោលនយោបាយសាធារណៈប្រចាំឆ្នាំ។',
      en: 'Curated documentary overview of plenary sessions and keynote policy resolutions.',
    },
    imageUrl: IMAGES.policySummit,
    duration: '04:25',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-03',
    type: 'photo',
    category: 'campus',
    date: { km: 'វិច្ឆិកា ២០២៦', en: 'Nov 2026' },
    title: { km: 'បណ្ណាល័យស្រាវជ្រាវ និងសាលអានសាធារណៈ', en: 'Institutional Research Library & Reading Hall' },
    caption: {
      km: 'សាលអានបើកទូលាយសម្រាប់អ្នកស្រាវជ្រាវ និស្សិត និងដៃគូសិក្សា។',
      en: 'Sunlit public study hall housing M.S.K. policy collections and historical archives.',
    },
    imageUrl: IMAGES.aboutHall,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-04',
    type: 'photo',
    category: 'conferences',
    date: { km: 'វិច្ឆិកា ២០២៦', en: 'Nov 2026' },
    title: { km: 'កិច្ចប្រជុំតុមូលជាមួយដៃគូបច្ចេកទេស', en: 'Executive Roundtable & Technical Briefing' },
    caption: {
      km: 'អ្នកជំនាញពិនិត្យសេចក្ដីព្រាងរបាយការណ៍វាយតម្លៃគម្រោងប្រចាំត្រីមាស។',
      en: 'Technical committee reviewing quarterly program evaluation benchmarks.',
    },
    imageUrl: IMAGES.dialogueForum,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-05',
    type: 'video',
    category: 'outreach',
    date: { km: 'តុលា ២០២៦', en: 'Oct 2026' },
    title: { km: 'ភាពយន្តឯកសារ៖ ការកសាងសមត្ថភាពនៅសហគមន៍ជនបទ', en: 'Documentary Clip: Provincial Capacity Outreach' },
    caption: {
      km: 'សកម្មភាពបណ្ដុះបណ្ដាលផ្ទាល់របស់ក្រុមការងារ ម.ស.ក នៅតាមបណ្ដាខេត្ត។',
      en: 'On-site participatory workshops empowering provincial civic leaders.',
    },
    imageUrl: IMAGES.fieldTraining,
    duration: '06:10',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-06',
    type: 'photo',
    category: 'campus',
    date: { km: 'តុលា ២០២៦', en: 'Oct 2026' },
    title: { km: 'ថ្នាក់ដឹកនាំ និងអភិបាលកិច្ចស្ថាប័ន', en: 'Executive Leadership Stewardship' },
    caption: {
      km: 'នាយកប្រតិបត្តិស្ថាប័ន ម.ស.ក នៅទីស្នាក់ការកណ្ដាល។',
      en: 'Executive leadership at the M.S.K. Headquarters corridor.',
    },
    imageUrl: IMAGES.directorPortrait,
    aspectClass: 'aspect-[3/4]',
  },
];
