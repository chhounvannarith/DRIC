import React, { useState, useEffect } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Clock,
  Facebook,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
  Youtube,
} from 'lucide-react';
import { DEPARTMENTS, INSTITUTION_INFO, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institutional';
import { BrandEmblem } from './BrandEmblem';
import { ContactMap } from './ContactMap';

interface ContactAndFooterProps {
  lang: Language;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0].id);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    if (legalModal) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (name.trim().length < 2) {
      setFormError(
        lang === 'km'
          ? 'សូមបញ្ចូលឈ្មោះពេញរបស់អ្នកឱ្យបានត្រឹមត្រូវ។'
          : 'Please enter your full name.'
      );
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setFormError(
        lang === 'km'
          ? 'សូមបញ្ចូលអាសយដ្ឋានសារអេឡិចត្រូនិកដែលត្រឹមត្រូវ។'
          : 'Please provide a valid email address.'
      );
      return;
    }

    if (message.trim().length < 10) {
      setFormError(
        lang === 'km'
          ? 'សូមសរសេរខ្លឹមសារសំណួរ ឬសំណើរបស់អ្នកយ៉ាងតិច ១០ តួអក្សរ។'
          : 'Please enter a message of at least 10 characters.'
      );
      return;
    }

    if (!consent) {
      setFormError(
        lang === 'km'
          ? 'សូមធីកយល់ព្រមលើគោលការណ៍ឯកជនភាពមុននឹងផ្ញើសំណើ។'
          : 'Please confirm privacy consent before submitting.'
      );
      return;
    }

    const ticket = `MSK-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ticket);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setConsent(false);
  };

  return (
    <>
      {/* I. Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#C71511] mb-2 flex items-center gap-2">
              <span className="inline-block w-4 h-[2px] bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.sections.contact.kicker[lang]}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.contact.title[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info & Map Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                  <div className="w-9 h-9 rounded-lg bg-[#03409B] text-white flex items-center justify-center mb-3">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-[#03409B] mb-1">
                    {lang === 'km' ? 'អាសយដ្ឋានស្ថាប័ន' : 'Institutional Address'}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#263449]/85 leading-relaxed">
                    {INSTITUTION_INFO.address[lang]}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                  <div className="w-9 h-9 rounded-lg bg-[#03409B] text-white flex items-center justify-center mb-3">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-[#03409B] mb-1">
                    {lang === 'km' ? 'ម៉ោងធ្វើការ' : 'Office Working Hours'}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#263449]/85 tabular-nums">
                    {INSTITUTION_INFO.hours[lang]}
                  </p>
                  <p className="text-[11px] text-[#263449]/60 mt-1">
                    {lang === 'km' ? 'ឈប់សម្រាកថ្ងៃបុណ្យជាតិ' : 'Closed on public holidays'}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                  <div className="w-9 h-9 rounded-lg bg-[#C71511] text-white flex items-center justify-center mb-3">
                    <Phone className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-[#03409B] mb-1">
                    {lang === 'km' ? 'លេខទូរស័ព្ទផ្លូវការ' : 'Telephone'}
                  </h3>
                  <a
                    href={`tel:${INSTITUTION_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-semibold text-[#263449] hover:text-[#03409B] tabular-nums"
                  >
                    {INSTITUTION_INFO.phone}
                  </a>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3]">
                  <div className="w-9 h-9 rounded-lg bg-[#03409B] text-white flex items-center justify-center mb-3">
                    <Mail className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-[#03409B] mb-1">
                    {lang === 'km' ? 'សារអេឡិចត្រូនិក' : 'Official Email'}
                  </h3>
                  <a
                    href={`mailto:${INSTITUTION_INFO.email}`}
                    className="text-sm font-semibold text-[#263449] hover:text-[#03409B] break-all"
                  >
                    {INSTITUTION_INFO.email}
                  </a>
                </div>
              </div>

              {/* Map Integration */}
              <ContactMap lang={lang} />

              {/* Social Links Bar */}
              <div className="p-4 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold text-[#263449]">
                  {lang === 'km' ? 'បណ្ដាញផ្សព្វផ្សាយផ្លូវការ' : 'Official Social Channels'}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="#contact"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-lg bg-white border border-[#E5EAF3] text-[#03409B] hover:bg-[#03409B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    aria-label="YouTube"
                    className="w-9 h-9 rounded-lg bg-white border border-[#E5EAF3] text-[#C71511] hover:bg-[#C71511] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-lg bg-white border border-[#E5EAF3] text-[#03409B] hover:bg-[#03409B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#home"
                    aria-label="Website"
                    className="w-9 h-9 rounded-lg bg-white border border-[#E5EAF3] text-[#03409B] hover:bg-[#03409B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Validated Contact Form Column */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E5EAF3] bg-[#F4F7FC]/75 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-[#03409B] mb-1.5">
                  {lang === 'km' ? 'ផ្ញើសារ ឬសំណើមកកាន់ស្ថាប័ន' : 'Send an Official Inquiry'}
                </h3>
                <p className="text-xs sm:text-sm text-[#263449]/75 mb-6">
                  {lang === 'km'
                    ? 'ក្រុមការងារច្រកចេញចូលតែមួយនឹងឆ្លើយតបក្នុងអំឡុង ១–២ ថ្ងៃធ្វើការ។'
                    : 'Our public inquiry desk responds within 1–2 business days.'}
                </p>

                {submittedRef ? (
                  <div className="p-6 rounded-xl bg-white border border-[#03409B]/25 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#03409B]/10 text-[#03409B] flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-[#263449] mb-1">
                      {lang === 'km' ? 'សំណើរបស់អ្នកត្រូវបានកត់ត្រា!' : 'Inquiry Recorded Successfully'}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#263449]/75 mb-4">
                      {lang === 'km'
                        ? 'សូមរក្សាទុកលេខយោងខាងក្រោមសម្រាប់តាមដានព័ត៌មាន៖'
                        : 'Please retain your reference tracking number below:'}
                    </p>
                    <p className="font-mono text-sm font-bold text-[#03409B] bg-[#F4F7FC] border border-[#E5EAF3] rounded-lg py-2 px-4 inline-block mb-5 tabular-nums">
                      {submittedRef}
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                      >
                        {lang === 'km' ? 'ផ្ញើសំណើថ្មី' : 'Submit Another Inquiry'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {formError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-[#C71511]/10 border border-[#C71511]/30 text-[#C71511] text-xs sm:text-sm font-medium"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#263449] mb-1.5"
                        >
                          {lang === 'km' ? 'ឈ្មោះពេញ *' : 'Full Name *'}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={lang === 'km' ? 'ឧ. សុខ ចាន់ណា' : 'e.g. Sok Channa'}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-sm text-[#263449] focus:outline-none focus:border-[#03409B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#263449] mb-1.5"
                        >
                          {lang === 'km' ? 'លេខទូរស័ព្ទ' : 'Phone Number'}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+855 12 345 678"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-sm text-[#263449] focus:outline-none focus:border-[#03409B] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#263449] mb-1.5"
                        >
                          {lang === 'km' ? 'សារអេឡិចត្រូនិក *' : 'Email Address *'}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organization.org"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-sm text-[#263449] focus:outline-none focus:border-[#03409B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-dept"
                          className="block text-xs font-semibold text-[#263449] mb-1.5"
                        >
                          {lang === 'km' ? 'នាយកដ្ឋានទទួលបន្ទុក' : 'Target Directorate'}
                        </label>
                        <select
                          id="contact-dept"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-sm text-[#263449] focus:outline-none focus:border-[#03409B]"
                        >
                          {DEPARTMENTS.map((dept) => (
                            <option key={dept.id} value={dept.id}>
                              {dept.name[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#263449] mb-1.5"
                      >
                        {lang === 'km' ? 'ខ្លឹមសារសារ ឬសំណើ *' : 'Message *'}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          lang === 'km'
                            ? 'សូមបញ្ជាក់ព័ត៌មានលម្អិតអំពីសំណើ ឬការណាត់ជួបរបស់អ្នក...'
                            : 'Please describe your inquiry or appointment request...'
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5EAF3] text-sm text-[#263449] focus:outline-none focus:border-[#03409B]"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-[#263449]/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 rounded border-[#E5EAF3] text-[#03409B] focus:ring-[#03409B]"
                      />
                      <span>
                        {lang === 'km'
                          ? 'ខ្ញុំយល់ព្រមឱ្យស្ថាប័ន ម.ស.ក ប្រើប្រាស់ព័ត៌មានខាងលើសម្រាប់តែការឆ្លើយតបសំណើនេះប៉ុណ្ណោះ។'
                          : 'I consent to M.S.K. Institution processing this inquiry strictly for official correspondence.'}
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg brand-gradient text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
                    >
                      <Send className="w-4 h-4" />
                      <span>{lang === 'km' ? 'ផ្ញើសំណើផ្លូវការ' : 'Submit Official Inquiry'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Comprehensive Dark Blue Footer */}
      <footer className="bg-[#071E48] text-white">
        <div className="h-[3px] w-full brand-gradient" aria-hidden="true" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Description */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-4">
                <BrandEmblem className="w-10 h-10 shrink-0" />
                <div>
                  <p className="text-base font-bold text-white leading-tight">
                    {INSTITUTION_INFO.shortTitle[lang]}
                  </p>
                  <p className="text-xs text-white/70">{INSTITUTION_INFO.acronym[lang]}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-5 max-w-sm">
                {INSTITUTION_INFO.fullName[lang]} — {INSTITUTION_INFO.tagline[lang]}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C71511] flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C71511] flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#03409B] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold text-white/90 mb-4">
                {lang === 'km' ? 'តំណភ្ជាប់រហ័ស' : 'Quick Links'}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    {UI_COPY.nav.home[lang]}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {UI_COPY.nav.about[lang]}
                  </a>
                </li>
                <li>
                  <a href="#structure" className="hover:text-white transition-colors">
                    {UI_COPY.nav.structure[lang]}
                  </a>
                </li>
                <li>
                  <a href="#announcements" className="hover:text-white transition-colors">
                    {UI_COPY.nav.announcements[lang]}
                  </a>
                </li>
              </ul>
            </div>

            {/* Important Institutional Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold text-white/90 mb-4">
                {lang === 'km' ? 'កម្មវិធី និងព័ត៌មាន' : 'Programs & Media'}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
                <li>
                  <a href="#events" className="hover:text-white transition-colors">
                    {UI_COPY.nav.events[lang]}
                  </a>
                </li>
                <li>
                  <a href="#activities" className="hover:text-white transition-colors">
                    {UI_COPY.nav.activities[lang]}
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-white transition-colors">
                    {UI_COPY.nav.news[lang]}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    {UI_COPY.sections.gallery.title[lang]}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold text-white/90 mb-4">
                {UI_COPY.nav.contact[lang]}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C71511] shrink-0 mt-0.5" />
                  <span>{INSTITUTION_INFO.address[lang]}</span>
                </li>
                <li className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#C71511] shrink-0" />
                  <span>{INSTITUTION_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C71511] shrink-0" />
                  <span>{INSTITUTION_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>
              © 2026 {INSTITUTION_INFO.shortTitle[lang]}.{' '}
              {lang === 'km' ? 'រក្សាសិទ្ធិគ្រប់យ៉ាង។' : 'All rights reserved.'}
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors"
              >
                {lang === 'km' ? 'គោលការណ៍ឯកជនភាព' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors"
              >
                {lang === 'km' ? 'លក្ខខណ្ឌប្រើប្រាស់' : 'Terms & Conditions'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'km' ? 'ត្រឡប់ទៅខាងលើ' : 'Back to top'}
          className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-lg bg-[#03409B] hover:bg-[#C71511] text-white shadow-lg border border-white/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#082454]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#E5EAF3] max-w-xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full brand-gradient" />
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-lg font-bold text-[#03409B]">
                  {legalModal === 'privacy'
                    ? lang === 'km'
                      ? 'គោលការណ៍ឯកជនភាព'
                      : 'Privacy Policy'
                    : lang === 'km'
                    ? 'លក្ខខណ្ឌប្រើប្រាស់'
                    : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                  className="w-9 h-9 rounded-lg border border-[#E5EAF3] flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3 text-sm text-[#263449]/85 leading-relaxed">
                {legalModal === 'privacy' ? (
                  <>
                    <p>
                      {lang === 'km'
                        ? 'ស្ថាប័ន ម.ស.ក គោរព និងការពារទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នកប្រើប្រាស់។ ព័ត៌មានដែលបានផ្ដល់តាមរយៈទម្រង់ទំនាក់ទំនងត្រូវបានប្រើប្រាស់សម្រាប់តែការឆ្លើយតបសំណើសាធារណៈប៉ុណ្ណោះ។'
                        : 'M.S.K. Institution respects visitor privacy. Information submitted via the public inquiry form is used solely to process institutional correspondence.'}
                    </p>
                    <p>
                      {lang === 'km'
                        ? 'មុខងារផែនទីអាចប្រើប្រាស់សេវាកម្ម Google Maps ដែលស្ថិតនៅក្រោមគោលការណ៍ឯកជនភាពរបស់ Google។'
                        : 'Embedded map features utilize Google Maps services subject to the Google Privacy Policy.'}
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      {lang === 'km'
                        ? 'ខ្លឹមសារ សេចក្ដីជូនដំណឹង និងឯកសារស្រាវជ្រាវនៅលើគេហទំព័រផ្លូវការនេះត្រូវបានផ្សព្វផ្សាយសម្រាប់ជាប្រយោជន៍សាធារណៈ និងការសិក្សាស្រាវជ្រាវ។'
                        : 'All official bulletins, monographs, and public notices published on this portal are provided for public reference and institutional research.'}
                    </p>
                    <p>
                      {lang === 'km'
                        ? 'ការប្រើប្រាស់ផែនទីនៅលើគេហទំព័រនេះស្ថិតនៅក្រោមលក្ខខណ្ឌសេវាកម្មរបស់ Google Maps / Google Earth។'
                        : 'Map visualizations on this portal are subject to the Google Maps / Google Earth Additional Terms of Service.'}
                    </p>
                  </>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-[#E5EAF3] flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83]"
                >
                  {lang === 'km' ? 'យល់ព្រម និងបិទ' : 'Acknowledge & Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
