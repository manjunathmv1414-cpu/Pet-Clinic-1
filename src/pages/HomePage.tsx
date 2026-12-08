import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
  Phone,
} from 'lucide-react';
import {
  CARE_JOURNEY,
  CLIENT_REFLECTIONS,
  CLINIC_INFO,
  CORE_FAQS,
  DOCTORS,
  FACILITIES,
  FacilityArea,
  JOURNAL_ARTICLES,
  SERVICES,
} from '../data/clinicData';
import {
  ClinicPhoto,
  ClosingCampaignArtwork,
  DoctorPortraitArtwork,
  EditorialArticleVisual,
  FacilityBlueprintArtwork,
  HeroVisualComposition,
  JourneyStageGraphic,
  ServiceIllustration,
} from '../components/ClinicArtwork';

interface HomePageProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(SERVICES[0].slug);
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [facilityFilter, setFacilityFilter] = useState<'All' | FacilityArea['category']>('All');
  const [lightboxArea, setLightboxArea] = useState<FacilityArea | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(CORE_FAQS[0].id);

  const activeService = SERVICES.find((s) => s.slug === selectedServiceSlug) ?? SERVICES[0];
  const filteredFacilities =
    facilityFilter === 'All'
      ? FACILITIES
      : FACILITIES.filter((f) => f.category === facilityFilter);

  const activeReflection = CLIENT_REFLECTIONS[testimonialIndex];
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1, 4);

  const handlePrevReflection = () => {
    setTestimonialIndex((prev) => (prev === 0 ? CLIENT_REFLECTIONS.length - 1 : prev - 1));
  };

  const handleNextReflection = () => {
    setTestimonialIndex((prev) => (prev === CLIENT_REFLECTIONS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="overflow-x-clip">
      {/* SECTION 2 – BOLD EDITORIAL HERO (Asymmetric Split) */}
      <section className="relative bg-[#F8F8FA] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="flex items-center gap-3 text-sm font-medium text-[#8A0000]">
                <span className="w-8 h-[2px] bg-[#D80428]" aria-hidden="true" />
                <span>Portland Companion Animal Clinic · Est. {CLINIC_INFO.established}</span>
              </div>

              <h1 className="font-display font-bold text-[#3F403F] tracking-tight leading-[1.06] text-[clamp(2.35rem,4.5vw,3.95rem)]">
                Better Care.
                <br />
                Healthier Pets.
                <br />
                <span className="text-[#D80428]">Happier Lives.</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#3F403F]/80 max-w-xl">
                Professional veterinary healthcare built around compassion, clinical expertise
                and the wellbeing of every pet.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/book-appointment')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] active:bg-[#8A0000] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Schedule an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#healthcare-services"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('healthcare-services')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#3F403F] border border-[#3F403F]/25 hover:border-[#D80428] hover:text-[#D80428] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Discover Our Care</span>
                </a>
              </div>

              {/* Quiet Editorial Practice Metadata Line (Zero Pills, Zero Stat Boxes) */}
              <div className="pt-6 border-t border-[#3F403F]/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#3F403F]/60">Patients Welcomed</p>
                  <p className="font-display font-semibold text-[#3F403F] mt-0.5">
                    Dogs, Cats & Seniors
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#3F403F]/60">Weekday Hours</p>
                  <p className="font-display font-semibold text-[#3F403F] mt-0.5 tabular-nums">
                    Mon–Fri 08:00–19:00
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#3F403F]/60">Direct Reception</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-display font-semibold text-[#8A0000] hover:text-[#D80428] mt-0.5 inline-block tabular-nums"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Asymmetric Visual Composition Column (~50% Hero Area) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroVisualComposition />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – THE PET HEALTHCARE EXPERIENCE (Full-Width Photography & Asymmetric Editorial Narrative) */}
      <section className="bg-[#EDF2F4] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#D80428] mb-3">
                The Pet Healthcare Experience
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                More Than a Clinic. A Partner in Your Pet&apos;s Wellbeing.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3F403F]/80">
                From a puppy&apos;s first socialisation check to managing chronic comfort for a
                senior cat, we combine calm architectural spaces, attentive diagnostics, and
                practical guidance that supports families between every visit.
              </p>
            </div>
          </div>

          {/* Full-Width Panoramic Photography with Asymmetric Floating Content Panel */}
          <div className="relative">
            <div className="w-full h-[300px] sm:h-[420px] lg:h-[490px] rounded-[2rem] overflow-hidden border border-[#3F403F]/10">
              <ClinicPhoto
                alt="Full architectural view of Paw Harmony Veterinary Care sunlit reception, lounge, and species-separated waiting areas"
                objectPosition="50% 48%"
                className="w-full h-full"
              />
            </div>

            {/* Asymmetric Overlapping Clinical Philosophy Panel */}
            <div className="relative lg:absolute lg:-bottom-12 lg:right-10 mt-6 lg:mt-0 lg:max-w-[680px] bg-[#F8F8FA] rounded-[1.5rem] p-6 sm:p-8 border border-[#3F403F]/10 shadow-[0_20px_50px_-24px_rgba(63,64,63,0.22)]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#3F403F]/10">
                <div className="space-y-2">
                  <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
                    <path d="M16 4L27 9V16.5C27 22.5 22.2 27.1 16 29C9.8 27.1 5 22.5 5 16.5V9L16 4Z" stroke="#3F403F" strokeWidth="1.8" />
                    <path d="M12 16.5L14.8 19.3L20.5 13.5" stroke="#D80428" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h3 className="font-display text-sm font-semibold text-[#3F403F]">
                    Preventive Continuity
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3F403F]/75">
                    Longitudinal health baselines catch subtle shifts long before emergency symptoms appear.
                  </p>
                </div>

                <div className="pt-5 sm:pt-0 sm:pl-6 space-y-2">
                  <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
                    <circle cx="16" cy="16" r="11" stroke="#3F403F" strokeWidth="1.8" />
                    <path d="M16 11V21M11 16H21" stroke="#D80428" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <h3 className="font-display text-sm font-semibold text-[#3F403F]">
                    Calm Clinical Precision
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3F403F]/75">
                    Species-separated rooms and low-stress handling produce calmer patients and truer vitals.
                  </p>
                </div>

                <div className="pt-5 sm:pt-0 sm:pl-6 space-y-2">
                  <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
                    <path d="M6 16H11L14 9L18 23L21 16H26" stroke="#D80428" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h3 className="font-display text-sm font-semibold text-[#3F403F]">
                    Transparent Guidance
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3F403F]/75">
                    Written clinical summaries and clear options before every diagnostic or treatment step.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 lg:mt-20 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#3F403F]/75 max-w-xl">
              Learn how our architectural standards and clinical protocols were shaped around companion animal wellbeing.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/our-clinic')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] transition-colors whitespace-nowrap"
            >
              <span>Read About Our Clinic Philosophy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4 – HEALTHCARE SERVICES BY PET NEEDS (Interactive Service Discovery) */}
      <section id="healthcare-services" className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D80428] mb-3">
                Healthcare Services by Pet Needs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                The Right Care for Every Little Paw.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/pet-healthcare')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F403F] hover:text-[#D80428] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Full Clinical Overview</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Split: Vertical Service Selector (Left) + Large Featured Clinical Stage (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Vertical Service Navigation List */}
            <div
              role="tablist"
              aria-label="Veterinary services"
              className="lg:col-span-4 flex flex-col divide-y divide-[#3F403F]/10 border-t border-b border-[#3F403F]/10"
            >
              {SERVICES.map((service) => {
                const isSelected = service.slug === activeService.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedServiceSlug(service.slug)}
                    className={`group text-left py-4 px-4 transition-colors duration-150 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#EDF2F4] text-[#3F403F]'
                        : 'bg-transparent text-[#3F403F]/75 hover:bg-[#EDF2F4]/55 hover:text-[#3F403F]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-display text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[#D80428]' : 'text-[#3F403F]/45'
                        }`}
                      >
                        {service.index}.
                      </span>
                      <span className="font-display text-[15px] font-semibold truncate">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#D80428] translate-x-0.5'
                          : 'text-[#3F403F]/30 group-hover:text-[#3F403F]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Large Featured Service Showcase Stage */}
            <div className="lg:col-span-8 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 rounded-[2rem] bg-[#EDF2F4] border border-[#3F403F]/10 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Visual Header inside Featured Stage */}
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-6 h-[240px] md:h-[290px] relative">
                      <ClinicPhoto
                        alt={`${activeService.title} environment at Paw Harmony Veterinary Care`}
                        objectPosition={activeService.photoPosition}
                        className="w-full h-full"
                        imgClassName="scale-[1.12]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3F403F]/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 text-xs text-[#F8F8FA] flex items-center gap-2">
                        <span>{activeService.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeService.duration}</span>
                      </div>
                    </div>

                    <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-[#F8F8FA]">
                      <div className="flex items-start justify-between gap-4">
                        <ServiceIllustration id={activeService.artworkId} className="w-14 h-14 shrink-0" />
                        <span className="font-display text-xs font-semibold text-[#8A0000] tabular-nums">
                          Service {activeService.index} / 09
                        </span>
                      </div>

                      <div className="mt-5">
                        <p className="text-xs text-[#3F403F]/65 mb-1.5">
                          {activeService.species}
                        </p>
                        <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#3F403F] leading-tight">
                          {activeService.title}
                        </h3>
                        <p className="text-sm text-[#3F403F]/80 leading-relaxed mt-3">
                          {activeService.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clinical Highlights & Actions */}
                  <div className="p-6 sm:p-8 space-y-6 bg-[#EDF2F4]">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      {activeService.benefits.map((benefit) => (
                        <div key={benefit.title} className="space-y-1.5">
                          <h4 className="font-display text-sm font-semibold text-[#3F403F]">
                            {benefit.title}
                          </h4>
                          <p className="text-xs leading-relaxed text-[#3F403F]/75">
                            {benefit.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[#3F403F]/10 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/services/${activeService.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] transition-colors whitespace-nowrap"
                      >
                        <span>Learn More About {activeService.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate('/book-appointment', activeService.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Book {activeService.shortTitle}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – VETERINARY EXPERTISE & CLINICAL APPROACH (Editorial Magazine Team Spread) */}
      <section className="bg-[#EDF2F4] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#D80428] mb-3">
                Veterinary Expertise &amp; Clinical Approach
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                Professional Knowledge. Compassionate Hands.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate('/veterinary-team')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] transition-colors whitespace-nowrap"
              >
                <span>Meet the Full Veterinary Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Magazine Lead Feature: Principal Clinician (Asymmetric 12-Col Spread) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
            <div className="lg:col-span-5">
              <DoctorPortraitArtwork
                doctor={DOCTORS[0]}
                className="w-full h-[390px] sm:h-[440px] rounded-[2rem] shadow-[0_24px_54px_-24px_rgba(63,64,63,0.3)]"
              />
            </div>

            <div className="lg:col-span-7 lg:-ml-14 relative z-10 bg-[#F8F8FA] rounded-[1.75rem] p-7 sm:p-10 border border-[#3F403F]/10 shadow-[0_20px_50px_-26px_rgba(63,64,63,0.2)]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8A0000] font-medium mb-3">
                <span>{DOCTORS[0].credentials}</span>
                <span aria-hidden="true">·</span>
                <span>{DOCTORS[0].experience}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#3F403F]">
                {DOCTORS[0].name}
              </h3>
              <p className="text-sm font-medium text-[#3F403F]/75 mt-1">{DOCTORS[0].role}</p>

              <blockquote className="mt-6 text-base sm:text-lg leading-relaxed text-[#3F403F] font-medium">
                &ldquo;{DOCTORS[0].quote}&rdquo;
              </blockquote>

              <p className="mt-4 text-sm leading-relaxed text-[#3F403F]/75">{DOCTORS[0].bio}</p>

              <div className="mt-6 pt-5 border-t border-[#3F403F]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#3F403F]/70">
                  Special interests:{' '}
                  <span className="font-medium text-[#3F403F]">
                    {DOCTORS[0].specialInterests.join(' · ')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/veterinary-team')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D80428] hover:text-[#8A0000] transition-colors whitespace-nowrap"
                >
                  <span>Full Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Roster Strip for Associate Clinicians (Asymmetric Horizontal Rows, Not Identical Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DOCTORS.slice(1).map((doc, idx) => (
              <article
                key={doc.id}
                className={`group flex flex-col ${idx === 1 ? 'md:mt-8' : ''}`}
              >
                <div className="relative">
                  <DoctorPortraitArtwork
                    doctor={doc}
                    className="w-full h-[300px] rounded-[1.5rem]"
                  />
                  {/* Floating Editorial Nameplate Panel */}
                  <div className="relative -mt-10 mx-4 bg-[#F8F8FA] rounded-2xl p-5 border border-[#3F403F]/10">
                    <p className="text-xs text-[#8A0000] font-medium">
                      {doc.credentials} · {doc.experience}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#3F403F] mt-1">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-[#3F403F]/75 mt-1">{doc.role}</p>
                    <p className="text-xs text-[#3F403F]/65 mt-3 pt-3 border-t border-[#3F403F]/10">
                      {doc.specialInterests.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/veterinary-team')}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#D80428] hover:text-[#8A0000] transition-colors"
                    >
                      <span>View Clinical Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – YOUR PET'S JOURNEY THROUGH CARE (Horizontal Desktop / Vertical Mobile Timeline) */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#D80428] mb-3">
              Your Pet&apos;s Journey Through Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
              Every Visit. Every Detail. Every Step Matters.
            </h2>
          </div>

          {/* Desktop Horizontal Illustrated Timeline */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Connecting Track Line */}
              <div
                className="absolute top-9 left-8 right-8 h-[2px] bg-[#3F403F]/12"
                aria-hidden="true"
              />
              <div
                className="absolute top-9 left-8 h-[2px] bg-[#D80428] transition-all duration-300"
                style={{ width: `${(activeJourneyStep / (CARE_JOURNEY.length - 1)) * 92}%` }}
                aria-hidden="true"
              />

              <div className="grid grid-cols-5 gap-6 relative z-10">
                {CARE_JOURNEY.map((stage, idx) => {
                  const isActive = idx === activeJourneyStep;
                  return (
                    <button
                      key={stage.number}
                      type="button"
                      onClick={() => setActiveJourneyStep(idx)}
                      onMouseEnter={() => setActiveJourneyStep(idx)}
                      className="text-left group focus-visible:outline-[#D80428] rounded-2xl p-2 -m-2"
                    >
                      <div
                        className={`w-[72px] h-[72px] rounded-2xl flex items-center justify-center transition-colors duration-200 border ${
                          isActive
                            ? 'bg-[#D80428] border-[#D80428] shadow-[0_14px_30px_-10px_rgba(216,4,40,0.45)]'
                            : 'bg-[#F8F8FA] border-[#3F403F]/15 group-hover:border-[#D80428]'
                        }`}
                      >
                        <JourneyStageGraphic type={stage.graphic} active={isActive} />
                      </div>

                      <div className="mt-6 space-y-2">
                        <span className="font-display text-xs font-semibold text-[#D80428] tabular-nums block">
                          Step {stage.number}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#3F403F]">
                          {stage.title}
                        </h3>
                        <p className="text-xs font-medium text-[#8A0000]">{stage.subtitle}</p>
                        <p className="text-sm leading-relaxed text-[#3F403F]/75 pt-1">
                          {stage.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className="lg:hidden space-y-6 relative before:content-[''] before:absolute before:top-4 before:bottom-4 before:left-[23px] before:w-[2px] before:bg-[#3F403F]/12">
            {CARE_JOURNEY.map((stage, idx) => (
              <div key={stage.number} className="relative pl-16">
                <div
                  className={`absolute left-0 top-0 w-12 h-12 rounded-xl flex items-center justify-center border ${
                    idx === 0
                      ? 'bg-[#D80428] border-[#D80428]'
                      : 'bg-[#F8F8FA] border-[#3F403F]/15'
                  }`}
                >
                  <JourneyStageGraphic type={stage.graphic} active={idx === 0} />
                </div>
                <span className="font-display text-xs font-semibold text-[#D80428] tabular-nums">
                  Step {stage.number} · {stage.subtitle}
                </span>
                <h3 className="font-display text-lg font-bold text-[#3F403F] mt-0.5">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/75 mt-1.5">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – INSIDE OUR VETERINARY CLINIC (Asymmetrical Gallery & Lightbox) */}
      <section className="bg-[#EDF2F4] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D80428] mb-3">
                Inside Our Veterinary Clinic
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                A Better Environment for Better Pet Care.
              </h2>
            </div>

            {/* Interactive Gallery Space Filter */}
            <div
              role="group"
              aria-label="Filter clinic spaces"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F8FA] rounded-xl border border-[#3F403F]/10"
            >
              {(['All', 'Arrival', 'Consultation', 'Diagnostics', 'Clinical'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFacilityFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      facilityFilter === cat
                        ? 'bg-[#3F403F] text-[#F8F8FA]'
                        : 'text-[#3F403F]/75 hover:text-[#3F403F]'
                    }`}
                  >
                    {cat === 'All' ? 'All Spaces' : cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Asymmetrical Architectural Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filteredFacilities.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setLightboxArea(area)}
                className={`group text-left relative rounded-[1.5rem] overflow-hidden border border-[#3F403F]/10 bg-[#F8F8FA] focus-visible:outline-[#D80428] ${
                  facilityFilter === 'All' ? area.aspectClass : 'md:col-span-6'
                } ${area.id === 'reception' && facilityFilter === 'All' ? 'min-h-[340px] md:min-h-[460px]' : 'min-h-[240px]'}`}
              >
                <div className="w-full h-full min-h-[240px]">
                  {area.usePhoto ? (
                    <ClinicPhoto
                      alt={area.title}
                      objectPosition={area.photoPosition}
                      className="w-full h-full"
                      imgClassName={`${area.photoScale} transition-transform duration-500 group-hover:scale-[1.15]`}
                    />
                  ) : (
                    <FacilityBlueprintArtwork area={area} className="w-full h-full" />
                  )}
                </div>
                <div
                  className={`absolute inset-x-0 bottom-0 p-5 ${
                    area.usePhoto
                      ? 'bg-gradient-to-t from-[#3F403F]/90 via-[#3F403F]/55 to-transparent text-[#F8F8FA]'
                      : 'bg-[#F8F8FA]/95 border-t border-[#3F403F]/10 text-[#3F403F]'
                  }`}
                >
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p
                        className={`text-[11px] font-medium ${
                          area.usePhoto ? 'text-[#EDF2F4]/80' : 'text-[#8A0000]'
                        }`}
                      >
                        {area.category} · {area.designFocus}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-semibold mt-0.5">
                        {area.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] transition-colors"
            >
              <span>Explore All Clinic Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8 – PET HEALTH INSIGHTS (Editorial Magazine Layout) */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D80428] mb-3">Pet Health Journal</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                Helping You Make Better Decisions for Your Pet.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3F403F] hover:text-[#D80428] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read All Journal Articles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Asymmetric 7 + 5 Magazine Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Lead Editorial Feature */}
            <article className="lg:col-span-7 group flex flex-col">
              <button
                type="button"
                onClick={() => onNavigate(`/journal/${leadArticle.slug}`)}
                className="text-left focus-visible:outline-[#D80428] rounded-[1.75rem]"
              >
                <EditorialArticleVisual
                  article={leadArticle}
                  className="w-full h-[270px] sm:h-[340px] rounded-[1.75rem] border border-[#3F403F]/10"
                />
                <div className="mt-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#3F403F]/65">
                    <span className="font-semibold text-[#D80428]">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[1.85rem] font-bold text-[#3F403F] group-hover:text-[#8A0000] transition-colors leading-snug">
                    {leadArticle.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#3F403F]/80 max-w-2xl">
                    {leadArticle.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A0000] pt-1">
                    <span>Read Clinical Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </button>
            </article>

            {/* Secondary Curated Reading Stack */}
            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#3F403F]/12 border-t border-b border-[#3F403F]/12">
              {secondaryArticles.map((article) => (
                <article key={article.slug} className="py-6 first:pt-2 last:pb-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/journal/${article.slug}`)}
                    className="group text-left w-full focus-visible:outline-[#D80428] rounded-xl"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#3F403F]/65 mb-2">
                      <span className="font-semibold text-[#8A0000]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#3F403F] group-hover:text-[#D80428] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#3F403F]/75 mt-2 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – REAL PET PARENT EXPERIENCES (Oversized Quotation Marks & Interactive Slider) */}
      <section className="bg-[#EDF2F4] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-[#D80428]">Real Pet Parent Experiences</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                The Confidence That Comes from Trusted Care.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#3F403F]/80">
                Feedback shared by verified client families following consultations, feline senior
                visits, and in-house diagnostic appointments—published anonymously to respect
                client privacy.
              </p>

              {/* Slider Navigation Controls */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrevReflection}
                  aria-label="Previous client experience"
                  className="w-11 h-11 rounded-full border border-[#3F403F]/20 bg-[#F8F8FA] hover:border-[#D80428] hover:text-[#D80428] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextReflection}
                  aria-label="Next client experience"
                  className="w-11 h-11 rounded-full border border-[#3F403F]/20 bg-[#F8F8FA] hover:border-[#D80428] hover:text-[#D80428] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="text-xs font-medium text-[#3F403F]/65 ml-2 tabular-nums">
                  0{testimonialIndex + 1} / 0{CLIENT_REFLECTIONS.length}
                </span>
              </div>
            </div>

            {/* Oversized Editorial Testimonial Canvas */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReflection.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#F8F8FA] rounded-[2rem] p-8 sm:p-11 border border-[#3F403F]/10 relative overflow-hidden"
                >
                  {/* Oversized Crimson Quotation Mark */}
                  <span
                    aria-hidden="true"
                    className="font-display text-[5.5rem] leading-none text-[#D80428]/20 select-none block -mb-8 -mt-4"
                  >
                    &ldquo;
                  </span>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#8A0000] mb-4">
                    <span className="inline-flex items-center gap-0.5 text-[#D80428]" aria-hidden="true">
                      {Array.from({ length: activeReflection.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </span>
                    <span className="tabular-nums">{activeReflection.rating}.0 / 5.0</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeReflection.highlight}</span>
                  </div>

                  <blockquote className="font-display text-xl sm:text-2xl font-medium text-[#3F403F] leading-snug">
                    &ldquo;{activeReflection.quote}&rdquo;
                  </blockquote>

                  <div className="mt-8 pt-6 border-t border-[#3F403F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-[#3F403F]/15 shrink-0">
                        <ClinicPhoto
                          alt={activeReflection.petLabel}
                          objectPosition={activeReflection.petSpecies === 'cat' ? '73% 56%' : '86% 62%'}
                          className="w-full h-full"
                          imgClassName="scale-[2.2]"
                        />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#3F403F]">
                          {activeReflection.caretakerLabel}
                        </p>
                        <p className="text-xs text-[#3F403F]/70 mt-0.5">
                          {activeReflection.petLabel}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#3F403F]/60">{activeReflection.visitContext}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 – FREQUENTLY ASKED QUESTIONS (Asymmetric Expandable Accordion) */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="text-sm font-medium text-[#D80428]">Frequently Asked Questions</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3F403F] tracking-tight leading-[1.12]">
                Clear Answers Before Your Visit.
              </h2>
              <p className="text-sm leading-relaxed text-[#3F403F]/75">
                Have a specific clinical question about your dog or cat? Our veterinary reception
                team is always glad to help before you book.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/faq')}
                  className="text-sm font-semibold text-[#3F403F] hover:text-[#D80428] underline underline-offset-4"
                >
                  All FAQs
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#3F403F]/12 border-t border-b border-[#3F403F]/12">
              {CORE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-4 py-1 focus-visible:outline-[#D80428] rounded-lg"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#3F403F]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#D80428] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#3F403F]/80">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 – HIGH-IMPACT APPOINTMENT SECTION (Deep Burgundy Dramatic Closing) */}
      <section className="relative bg-[#8A0000] text-[#F8F8FA] py-20 lg:py-28 overflow-hidden">
        {/* Subtle Organic Abstract Ring Background */}
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="120" cy="460" r="240" stroke="#F8F8FA" strokeOpacity="0.18" strokeWidth="1.5" />
          <circle cx="1320" cy="70" r="210" stroke="#E0003F" strokeOpacity="0.45" strokeWidth="2" />
          <path
            d="M0 390C320 310 680 480 1440 240"
            stroke="#F8F8FA"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#EDF2F4]/85 tracking-wide">
                Compassionate Veterinary Appointments
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F8F8FA] tracking-tight leading-[1.08]">
                Their Health Is in Your Hands. Let Us Help You Care.
              </h2>
              <p className="text-base sm:text-lg text-[#EDF2F4]/90 max-w-xl leading-relaxed">
                Give your pet the attention, guidance and veterinary care they deserve.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/book-appointment')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors duration-150 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0"
                >
                  <span>Book a Veterinary Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-semibold text-[#F8F8FA] border border-[#F8F8FA]/30 hover:border-[#F8F8FA] rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {CLINIC_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ClosingCampaignArtwork />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Clinic Space Lightbox Modal */}
      <AnimatePresence>
        {lightboxArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#3F403F]/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxArea.title}
            onClick={() => setLightboxArea(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F8F8FA] rounded-[2rem] max-w-3xl w-full overflow-hidden shadow-2xl border border-[#3F403F]/15"
            >
              <div className="relative h-[280px] sm:h-[380px]">
                {lightboxArea.usePhoto ? (
                  <ClinicPhoto
                    alt={lightboxArea.title}
                    objectPosition={lightboxArea.photoPosition}
                    className="w-full h-full"
                    imgClassName={lightboxArea.photoScale}
                  />
                ) : (
                  <FacilityBlueprintArtwork area={lightboxArea} className="w-full h-full" />
                )}
                <button
                  type="button"
                  onClick={() => setLightboxArea(null)}
                  aria-label="Close clinic gallery preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#3F403F]/85 text-[#F8F8FA] hover:bg-[#D80428] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-3">
                <p className="text-xs font-semibold text-[#D80428]">
                  {lightboxArea.category} · {lightboxArea.designFocus}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#3F403F]">
                  {lightboxArea.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                  {lightboxArea.details}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
