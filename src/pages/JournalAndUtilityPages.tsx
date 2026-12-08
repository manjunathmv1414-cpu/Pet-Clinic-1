import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DOCTORS,
  EXTENDED_FAQS,
  JOURNAL_ARTICLES,
  JournalArticle,
  SERVICES,
} from '../data/clinicData';
import { ClinicDistrictMap, EditorialArticleVisual } from '../components/ClinicArtwork';

interface PageNavProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

/* ============================================================================
   1. PET HEALTH JOURNAL PAGE (/journal)
   ============================================================================ */
export function JournalPage({ onNavigate }: PageNavProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalArticle['category']>('All');
  const [query, setQuery] = useState('');

  const categories: ('All' | JournalArticle['category'])[] = [
    'All',
    'Vaccination',
    'Canine Health',
    'Feline Wellness',
    'Dental Hygiene',
    'Nutrition',
    'Senior Care',
    'Preventive Visits',
  ];

  const filtered = JOURNAL_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <section className="bg-[#F8F8FA] pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-[#3F403F]/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#D80428]">Pet Health Journal</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
                Veterinary Guidance Written for Everyday Clarity.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <label htmlFor="journal-search" className="sr-only">
                Search pet health articles
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#3F403F]/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="journal-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topics (vaccination, dental, senior, cats...)"
                  className="w-full pl-11 pr-4 py-3 text-sm bg-[#EDF2F4] border border-[#3F403F]/15 rounded-full text-[#3F403F] placeholder:text-[#3F403F]/55 focus:bg-[#F8F8FA] focus:border-[#D80428] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#8A0000] text-[#F8F8FA]'
                    : 'bg-[#EDF2F4] text-[#3F403F]/80 hover:text-[#3F403F]'
                }`}
              >
                {cat === 'All' ? 'All Topics' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-[#F8F8FA] rounded-[1.75rem] p-12 text-center border border-[#3F403F]/10 space-y-4">
              <p className="font-display text-xl font-bold text-[#3F403F]">
                No articles match &ldquo;{query}&rdquo;
              </p>
              <p className="text-sm text-[#3F403F]/75">
                Try clearing your search or choosing another health category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2.5 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] rounded-full"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Featured Article */}
              {featured && (
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F8FA] rounded-[2rem] p-6 sm:p-8 border border-[#3F403F]/10">
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/journal/${featured.slug}`)}
                      className="w-full block rounded-[1.5rem] overflow-hidden"
                    >
                      <EditorialArticleVisual article={featured} className="w-full h-[260px] sm:h-[320px]" />
                    </button>
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#3F403F]/65">
                      <span className="font-semibold text-[#D80428]">{featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F403F] leading-snug">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/journal/${featured.slug}`)}
                        className="text-left hover:text-[#8A0000] transition-colors"
                      >
                        {featured.title}
                      </button>
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#3F403F]/80">
                      {featured.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/journal/${featured.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] pt-1"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              )}

              {/* Remaining Editorial Articles */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {rest.map((article) => (
                    <article
                      key={article.slug}
                      className="bg-[#F8F8FA] rounded-[1.75rem] overflow-hidden border border-[#3F403F]/10 flex flex-col justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate(`/journal/${article.slug}`)}
                        className="text-left group"
                      >
                        <EditorialArticleVisual article={article} className="w-full h-[210px]" />
                        <div className="p-6 sm:p-7 space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#3F403F]/65">
                            <span className="font-semibold text-[#8A0000]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-[#3F403F] group-hover:text-[#D80428] transition-colors leading-snug">
                            {article.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#3F403F]/75">
                            {article.excerpt}
                          </p>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   2. INDIVIDUAL BLOG ARTICLE PAGE (/journal/:slug)
   ============================================================================ */
export function ArticleDetailPage({
  slug,
  onNavigate,
}: PageNavProps & { slug: string }) {
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const author = DOCTORS.find((d) => d.id === article.authorId) ?? DOCTORS[0];
  const related = JOURNAL_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <article className="bg-[#F8F8FA]">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#3F403F]/65 mb-6">
          <a
            href="/journal"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/journal');
            }}
            className="hover:text-[#D80428]"
          >
            Pet Health Journal
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#8A0000]">{article.category}</span>
        </div>

        {/* Title & Unboxed Metadata */}
        <header className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#3F403F]/70">
            <span className="font-semibold text-[#D80428]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Reviewed by {author.name}, {author.credentials}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.1]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#3F403F]/80">{article.intro}</p>
        </header>

        {/* Large Banner Visual */}
        <div className="mt-10 rounded-[2rem] overflow-hidden border border-[#3F403F]/10 h-[260px] sm:h-[380px]">
          <EditorialArticleVisual article={article} className="w-full h-full" />
        </div>

        {/* Body + Sticky Table of Contents */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#EDF2F4] rounded-2xl p-6 border border-[#3F403F]/10 space-y-4">
            <h2 className="font-display text-sm font-bold text-[#3F403F]">Table of Contents</h2>
            <nav aria-label="Article sections" className="space-y-2.5 text-sm">
              {article.sections.map((sec, i) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-[#3F403F]/80 hover:text-[#D80428] transition-colors"
                >
                  <span className="font-display text-xs font-semibold text-[#8A0000] mr-2 tabular-nums">
                    0{i + 1}.
                  </span>
                  {sec.heading}
                </a>
              ))}
            </nav>
            <div className="pt-4 border-t border-[#3F403F]/10">
              <p className="text-xs text-[#3F403F]/75 mb-3">
                Have questions specific to your pet?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/book-appointment')}
                className="w-full py-2.5 px-4 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors"
              >
                Schedule a Consultation
              </button>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-10 max-w-[68ch]">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#3F403F]">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-[1.75] text-[#3F403F]/85">
                    {p}
                  </p>
                ))}
                {sec.keyTakeaway && (
                  <div className="rounded-2xl bg-[#EDF2F4] border border-[#3F403F]/10 p-5 sm:p-6">
                    <p className="font-display text-xs font-semibold text-[#D80428] mb-1.5">
                      Clinical Takeaway
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#3F403F] leading-relaxed">
                      {sec.keyTakeaway}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {/* Clinical Author Attribution */}
            <div className="pt-8 border-t border-[#3F403F]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#3F403F]/65">Clinically reviewed by</p>
                <p className="font-display text-base font-bold text-[#3F403F] mt-0.5">
                  {author.name}, {author.credentials}
                </p>
                <p className="text-xs text-[#8A0000]">{author.role}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/veterinary-team')}
                className="text-xs font-semibold text-[#D80428] hover:text-[#8A0000] whitespace-nowrap"
              >
                View Veterinarian Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <section className="bg-[#EDF2F4] py-16">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#3F403F]">Related Reading</h2>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="text-sm font-semibold text-[#8A0000] hover:text-[#D80428]"
            >
              All Journal Articles
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/journal/${rel.slug}`)}
                className="text-left p-6 rounded-2xl bg-[#F8F8FA] border border-[#3F403F]/10 hover:border-[#D80428] transition-colors space-y-2"
              >
                <p className="text-xs text-[#8A0000] font-semibold">
                  {rel.category} · {rel.readTime}
                </p>
                <h3 className="font-display text-lg font-bold text-[#3F403F]">{rel.title}</h3>
                <p className="text-sm text-[#3F403F]/75 line-clamp-2">{rel.excerpt}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

/* ============================================================================
   3. APPOINTMENT BOOKING PAGE (/book-appointment)
   ============================================================================ */
interface BookingFormState {
  ownerName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  appointmentDate: string;
  preferredTime: string;
  reason: string;
  message: string;
}

export function AppointmentPage({
  prefillReason,
  onNavigate,
}: PageNavProps & { prefillReason?: string }) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<BookingFormState>({
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    appointmentDate: '',
    preferredTime: 'Morning (08:30 – 12:00)',
    reason: prefillReason || SERVICES[0].title,
    message: '',
  });

  useEffect(() => {
    if (prefillReason) {
      setForm((prev) => ({ ...prev, reason: prefillReason }));
    }
  }, [prefillReason]);

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof BookingFormState, string>> = {};
    if (form.ownerName.trim().length < 2) next.ownerName = 'Please enter your full name.';
    if (!/^[+\d\s().-]{7,}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid contact phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (form.petName.trim().length < 1) next.petName = "Please enter your pet's name.";
    if (!form.appointmentDate) next.appointmentDate = 'Please select a preferred appointment date.';
    if (!form.reason.trim()) next.reason = 'Please select a reason for the visit.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `PH-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <section className="bg-[#F8F8FA] py-12 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#D80428]">Appointment Booking</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
              Schedule Your Pet&apos;s Visit with Ease.
            </h1>
            <p className="text-base leading-relaxed text-[#3F403F]/80">
              Complete the booking enquiry form and our veterinary coordinators will confirm your
              exact appointment slot by phone or email within two business hours.
            </p>

            <div className="rounded-[1.5rem] bg-[#EDF2F4] p-6 border border-[#3F403F]/10 space-y-4">
              <h2 className="font-display text-base font-bold text-[#3F403F]">
                Need Daytime Urgent Triage Today?
              </h2>
              <p className="text-sm text-[#3F403F]/80 leading-relaxed">
                For sudden illness, injury, or acute distress during open hours, please call our
                clinic desk directly rather than waiting for an online reply.
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-display text-base font-bold text-[#8A0000] hover:text-[#D80428] tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_INFO.phone}</span>
              </a>
            </div>

            <div className="space-y-2 text-sm text-[#3F403F]/75 pt-2 tabular-nums">
              <p className="font-display font-semibold text-[#3F403F]">Clinic Hours</p>
              {CLINIC_INFO.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-[#3F403F]/8 py-1.5">
                  <span>{h.days}</span>
                  <span className="font-medium text-[#3F403F]">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="bg-[#EDF2F4] rounded-[2rem] p-8 sm:p-10 border border-[#3F403F]/12 space-y-6">
                <div className="flex items-center gap-3 text-[#8A0000]">
                  <CheckCircle2 className="w-8 h-8 text-[#D80428] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#D80428] tabular-nums">
                      Enquiry Reference · {submittedRef}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#3F403F]">
                      Appointment Request Received
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#3F403F]/85 leading-relaxed">
                  Thank you, <span className="font-semibold">{form.ownerName}</span>. Our reception
                  coordinators have received your visit request for{' '}
                  <span className="font-semibold">{form.petName}</span> ({form.petType}) and will
                  confirm your slot at <span className="font-semibold">{form.email}</span> or{' '}
                  <span className="font-semibold tabular-nums">{form.phone}</span>.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F8FA] rounded-2xl p-5 border border-[#3F403F]/10 text-sm">
                  <div>
                    <dt className="text-xs text-[#3F403F]/60">Requested Service</dt>
                    <dd className="font-semibold text-[#3F403F] mt-0.5">{form.reason}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#3F403F]/60">Preferred Date &amp; Window</dt>
                    <dd className="font-semibold text-[#3F403F] mt-0.5 tabular-nums">
                      {form.appointmentDate} · {form.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        ownerName: '',
                        phone: '',
                        email: '',
                        petName: '',
                        petType: 'Dog',
                        appointmentDate: '',
                        preferredTime: 'Morning (08:30 – 12:00)',
                        reason: SERVICES[0].title,
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-[#F8F8FA] bg-[#3F403F] hover:bg-[#8A0000] rounded-full transition-colors"
                  >
                    Book Another Pet
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="px-5 py-2.5 text-xs font-semibold text-[#3F403F] border border-[#3F403F]/25 hover:border-[#D80428] rounded-full transition-colors"
                  >
                    Return Home
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#EDF2F4] rounded-[2rem] p-6 sm:p-9 border border-[#3F403F]/10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ownerName" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Owner&apos;s Full Name *
                    </label>
                    <input
                      id="ownerName"
                      type="text"
                      value={form.ownerName}
                      onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                    {errors.ownerName && (
                      <p className="text-xs text-[#D80428] mt-1">{errors.ownerName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(503) 555-0100"
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none tabular-nums"
                    />
                    {errors.phone && <p className="text-xs text-[#D80428] mt-1">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                    {errors.email && <p className="text-xs text-[#D80428] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="petName" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Pet&apos;s Name *
                    </label>
                    <input
                      id="petName"
                      type="text"
                      value={form.petName}
                      onChange={(e) => setForm({ ...form, petName: e.target.value })}
                      placeholder="e.g. Milo or Cleo"
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                    {errors.petName && (
                      <p className="text-xs text-[#D80428] mt-1">{errors.petName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="petType" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Pet Type *
                    </label>
                    <select
                      id="petType"
                      value={form.petType}
                      onChange={(e) => setForm({ ...form, petType: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Puppy (Under 1 Year)">Puppy (Under 1 Year)</option>
                      <option value="Kitten (Under 1 Year)">Kitten (Under 1 Year)</option>
                      <option value="Senior Dog / Cat (7+ Years)">Senior Dog / Cat (7+ Years)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="appointmentDate" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Preferred Appointment Date *
                    </label>
                    <input
                      id="appointmentDate"
                      type="date"
                      min={todayIso}
                      value={form.appointmentDate}
                      onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none tabular-nums"
                    />
                    {errors.appointmentDate && (
                      <p className="text-xs text-[#D80428] mt-1">{errors.appointmentDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Preferred Time Window *
                    </label>
                    <select
                      id="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    >
                      <option value="Morning (08:30 – 12:00)">Morning (08:30 – 12:00)</option>
                      <option value="Midday (12:00 – 15:00)">Midday (12:00 – 15:00)</option>
                      <option value="Late Afternoon (15:00 – 18:30)">Late Afternoon (15:00 – 18:30)</option>
                      <option value="Saturday (09:00 – 15:30)">Saturday (09:00 – 15:30)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="reason" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Reason for Visit *
                    </label>
                    <select
                      id="reason"
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      {prefillReason && !SERVICES.some((s) => s.title === prefillReason) && (
                        <option value={prefillReason}>{prefillReason}</option>
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Additional Clinical Notes or Comfort Preferences
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share any symptoms, prior clinic details, or ways we can help your pet feel calmer upon arrival."
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none resize-y"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] active:bg-[#8A0000] rounded-full transition-colors"
                >
                  <span>Submit Appointment Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   4. CONTACT PAGE (/contact)
   ============================================================================ */
export function ContactPage({ onNavigate }: PageNavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 8) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section className="bg-[#F8F8FA] py-12 lg:py-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#D80428]">Contact &amp; Location</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
            We&apos;re Here Whenever Your Companion Needs Support.
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Details + Interactive Clinic Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#EDF2F4] border border-[#3F403F]/10 space-y-1.5">
                <MapPin className="w-5 h-5 text-[#D80428]" />
                <h2 className="font-display text-sm font-bold text-[#3F403F]">Clinic Address</h2>
                <p className="text-sm text-[#3F403F]/80">
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#EDF2F4] border border-[#3F403F]/10 space-y-1.5">
                <Phone className="w-5 h-5 text-[#D80428]" />
                <h2 className="font-display text-sm font-bold text-[#3F403F]">Direct Desk</h2>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="block text-sm font-semibold text-[#8A0000] hover:text-[#D80428] tabular-nums"
                >
                  {CLINIC_INFO.phone}
                </a>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="block text-xs text-[#3F403F]/75 hover:text-[#D80428]"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <ClinicDistrictMap />

            <div className="p-6 rounded-2xl bg-[#EDF2F4] border border-[#3F403F]/10 space-y-3 tabular-nums">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[#3F403F]">
                <Clock className="w-4 h-4 text-[#D80428]" />
                <span>Opening Hours</span>
              </div>
              {CLINIC_INFO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 text-sm">
                  <span className="text-[#3F403F]/75">{row.days}</span>
                  <span className="font-semibold text-[#3F403F]">{row.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form + Booking CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#EDF2F4] rounded-[2rem] p-7 sm:p-9 border border-[#3F403F]/10">
              <h2 className="font-display text-2xl font-bold text-[#3F403F] mb-2">
                Send Our Reception Team a Message
              </h2>
              <p className="text-sm text-[#3F403F]/75 mb-6">
                For records transfers, general service questions, or medication refill requests.
              </p>

              {sent ? (
                <div className="bg-[#F8F8FA] rounded-2xl p-6 border border-[#3F403F]/10 space-y-3">
                  <CheckCircle2 className="w-7 h-7 text-[#D80428]" />
                  <h3 className="font-display text-lg font-bold text-[#3F403F]">Message Sent</h3>
                  <p className="text-sm text-[#3F403F]/80">
                    Thank you, {name}. Our client care team will respond to {email} during business
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-[#8A0000] hover:text-[#D80428]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    >
                      <option>General Enquiry</option>
                      <option>Medical Records Transfer</option>
                      <option>Prescription / Diet Refill</option>
                      <option>New Client Registration</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#F8F8FA] border border-[#3F403F]/15 rounded-xl focus:border-[#D80428] focus:outline-none"
                    />
                  </div>
                  {error && <p className="text-xs text-[#D80428]">{error}</p>}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F8F8FA] bg-[#3F403F] hover:bg-[#8A0000] rounded-full transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            <div className="bg-[#8A0000] text-[#F8F8FA] rounded-[1.75rem] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold">Ready to Book Directly?</h3>
                <p className="text-xs text-[#EDF2F4]/85 mt-1">
                  Pick your preferred date, time, and service online.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/book-appointment')}
                className="px-5 py-3 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full whitespace-nowrap shrink-0"
              >
                Schedule a Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   5. DEDICATED FAQ PAGE (/faq)
   ============================================================================ */
export function FaqPage({ onNavigate }: PageNavProps) {
  const [openId, setOpenId] = useState<string | null>(EXTENDED_FAQS[0].id);

  return (
    <section className="bg-[#F8F8FA] py-12 lg:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#D80428]">Frequently Asked Questions</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight">
            Practical Guidance for Pet Parents.
          </h1>
        </div>

        <div className="divide-y divide-[#3F403F]/12 border-t border-b border-[#3F403F]/12">
          {EXTENDED_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs text-[#8A0000] font-medium block mb-1">
                      {faq.category}
                    </span>
                    <span className="font-display text-lg font-semibold text-[#3F403F]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D80428] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pt-3 pr-8 text-sm sm:text-base leading-relaxed text-[#3F403F]/80">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-[1.75rem] bg-[#EDF2F4] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">Still have a question?</h2>
            <p className="text-sm text-[#3F403F]/75 mt-1">
              Call us on {CLINIC_INFO.phone} or schedule a consultation with one of our doctors.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book-appointment')}
            className="px-6 py-3 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full whitespace-nowrap shrink-0"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   6. PRIVACY POLICY & TERMS PAGES
   ============================================================================ */
export function LegalPage({
  type,
  onNavigate,
}: PageNavProps & { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="bg-[#F8F8FA] py-12 lg:py-20">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-[#3F403F]/12 pb-6">
          <p className="text-xs font-semibold text-[#D80428]">
            Legal &amp; Client Governance · Effective 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3F403F]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#3F403F]/85">
            <p>
              {CLINIC_INFO.name} respects the privacy of every client and companion animal in our
              care. Information submitted through our appointment booking or contact forms is used
              solely to schedule consultations, maintain accurate veterinary medical records, and
              communicate clinical follow-up.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              1. Information We Collect
            </h2>
            <p>
              We collect contact information (owner name, telephone number, email address) and pet
              health details voluntarily supplied when scheduling visits or registering as a client.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              2. Confidentiality &amp; Medical Records
            </h2>
            <p>
              Veterinary records are never sold or shared with third-party marketers. Records are
              transferred to specialist referral hospitals or external laboratories solely with your
              consent to support your pet&apos;s medical care.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              3. Access &amp; Updates
            </h2>
            <p>
              You may request a copy of your pet&apos;s medical history or update contact details at
              any time by emailing {CLINIC_INFO.email}.
            </p>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#3F403F]/85">
            <p>
              These Terms and Conditions govern use of the {CLINIC_INFO.name} website and online
              appointment enquiry service.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              1. Educational Content Notice
            </h2>
            <p>
              Articles published in our Pet Health Journal provide general veterinary education and
              do not substitute for an in-person physical examination by a licensed veterinarian.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              2. Appointment Enquiries &amp; Cancellations
            </h2>
            <p>
              Submitting an online booking enquiry requests a preferred window; appointments are
              confirmed once acknowledged by our reception team. We kindly ask for 24 hours&apos;
              notice for routine rescheduling so urgent daytime slots remain available for unwell
              pets.
            </p>
            <h2 className="font-display text-xl font-bold text-[#3F403F]">
              3. Transparent Clinical Estimates
            </h2>
            <p>
              Written treatment estimates are provided prior to diagnostic panels, dentistry, or
              surgical procedures.
            </p>
          </div>
        )}

        <div className="pt-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-sm font-semibold text-[#8A0000] hover:text-[#D80428]"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   7. 404 NOT FOUND PAGE
   ============================================================================ */
export function NotFoundPage({ onNavigate }: PageNavProps) {
  return (
    <section className="bg-[#F8F8FA] py-24 lg:py-32">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <p className="font-display text-6xl font-bold text-[#D80428] tabular-nums">404</p>
        <h1 className="font-display text-3xl font-bold text-[#3F403F]">
          This Trail Led Off the Map.
        </h1>
        <p className="text-sm sm:text-base text-[#3F403F]/75">
          The page you were looking for may have moved. You can return to the homepage, browse our
          veterinary services, or book an appointment directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-6 py-3 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/pet-healthcare')}
            className="px-6 py-3 text-sm font-semibold text-[#3F403F] border border-[#3F403F]/25 hover:border-[#D80428] rounded-full transition-colors"
          >
            Explore Services
          </button>
        </div>
      </div>
    </section>
  );
}
