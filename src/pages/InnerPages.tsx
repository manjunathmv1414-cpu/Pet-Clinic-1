import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Check, Phone } from 'lucide-react';
import {
  CLINIC_HISTORY,
  CLINIC_INFO,
  DOCTORS,
  FACILITIES,
  FacilityArea,
  SERVICES,
  ServiceItem,
} from '../data/clinicData';
import {
  ClinicPhoto,
  DoctorPortraitArtwork,
  FacilityBlueprintArtwork,
  ServiceIllustration,
} from '../components/ClinicArtwork';

interface PageNavProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

/* ============================================================================
   1. ABOUT OUR CLINIC PAGE (/our-clinic)
   ============================================================================ */
export function AboutPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      {/* Editorial Intro Hero */}
      <section className="bg-[#F8F8FA] pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#D80428]">About Our Clinic</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
                Veterinary Medicine Practised with Calm Precision and Genuine Empathy.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#3F403F]/80">
                Founded in {CLINIC_INFO.established} on Alder Grove Avenue, Paw Harmony Veterinary
                Care was designed from first principles to elevate both clinical accuracy and
                emotional comfort for dogs, cats, and the families who love them.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-[2rem] overflow-hidden h-[300px] sm:h-[420px] border border-[#3F403F]/10">
            <ClinicPhoto
              alt="Sunlit reception and species-separated waiting alcoves at Paw Harmony Veterinary Care"
              objectPosition="50% 48%"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision & Healthcare Philosophy (Asymmetric Split) */}
      <section className="bg-[#EDF2F4] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-[#D80428]">Mission &amp; Vision</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3F403F] leading-tight">
                A Clinical Standard Grounded in Prevention and Respect.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#3F403F]/80">
                We believe veterinary visits should never feel rushed, opaque, or overwhelming.
                Every spatial, scheduling, and diagnostic choice inside our clinic serves a single
                purpose: helping pets live longer, more comfortable lives.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#F8F8FA] rounded-[1.5rem] p-7 border border-[#3F403F]/10 space-y-3">
                <span className="font-display text-xs font-semibold text-[#D80428]">01. Mission</span>
                <h3 className="font-display text-xl font-bold text-[#3F403F]">
                  Evidence-Led, Calm Care
                </h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/80">
                  Deliver thorough preventive medicine, accurate in-house diagnostics, and gentle
                  clinical treatment while minimising fear and anxiety for every dog and cat.
                </p>
              </div>

              <div className="bg-[#F8F8FA] rounded-[1.5rem] p-7 border border-[#3F403F]/10 space-y-3">
                <span className="font-display text-xs font-semibold text-[#D80428]">02. Vision</span>
                <h3 className="font-display text-xl font-bold text-[#3F403F]">
                  Lifelong Family Partnership
                </h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/80">
                  Build enduring multi-year relationships where pet parents feel educated, heard,
                  and confident making healthcare decisions across every life stage.
                </p>
              </div>

              <div className="sm:col-span-2 bg-[#8A0000] text-[#F8F8FA] rounded-[1.5rem] p-7 sm:p-8 space-y-3">
                <span className="font-display text-xs font-semibold text-[#EDF2F4]/80">
                  03. Our Veterinary Approach
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Unhurried Appointments, Species-Dedicated Spaces, Transparent Diagnostics
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#EDF2F4]/90">
                  By scheduling 30-to-45-minute consultations, separating feline and canine arrival
                  zones, and walking families through every test result before recommending
                  treatment, we replace guesswork with calm clinical clarity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic History Timeline */}
      <section className="bg-[#F8F8FA] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D80428] mb-2">Clinic History</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3F403F]">
              Built Deliberately Over Eight Years of Practice.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#3F403F]/12 pt-8">
            {CLINIC_HISTORY.map((item) => (
              <div key={item.year} className="space-y-2.5">
                <span className="font-display text-3xl font-bold text-[#D80428] tabular-nums block">
                  {item.year}
                </span>
                <h3 className="font-display text-lg font-bold text-[#3F403F]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Facilities Preview + CTA */}
      <section className="bg-[#EDF2F4] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#D80428]">People &amp; Environment</p>
            <h2 className="font-display text-3xl font-bold text-[#3F403F]">
              Meet Our Veterinarians &amp; Tour Our Purpose-Built Clinic.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3F403F]/80">
              Our four-doctor veterinary team shares a unified clinical culture supported by
              acoustic waiting bays, dedicated feline suites, in-house diagnostics, and sterile
              surgical facilities.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/veterinary-team')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F8F8FA] bg-[#3F403F] hover:bg-[#8A0000] rounded-full transition-colors"
              >
                <span>Meet the Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/facilities')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#3F403F] border border-[#3F403F]/25 hover:border-[#D80428] hover:text-[#D80428] rounded-full transition-colors"
              >
                <span>View Facilities</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#8A0000] text-[#F8F8FA] rounded-[2rem] p-8 sm:p-10 space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Establish Care for Your Dog or Cat?
            </h3>
            <p className="text-sm sm:text-base text-[#EDF2F4]/85 leading-relaxed">
              New patients are welcome for routine wellness consultations, puppy and kitten
              programmes, or transferring existing medical records.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/book-appointment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors"
            >
              <span>Schedule a First Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   2. VETERINARY SERVICES OVERVIEW (/pet-healthcare)
   ============================================================================ */
export function ServicesOverviewPage({ onNavigate }: PageNavProps) {
  const categories: ServiceItem['category'][] = [
    'Core Medicine',
    'Diagnostics & Procedures',
    'Lifecycle Care',
  ];

  return (
    <div>
      <section className="bg-[#F8F8FA] pt-12 pb-16 lg:pt-20 lg:pb-20 border-b border-[#3F403F]/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#D80428]">Pet Healthcare Services</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
              Comprehensive Veterinary Medicine Across Every Stage of Life.
            </h1>
            <p className="text-base sm:text-lg text-[#3F403F]/80 leading-relaxed">
              Every service at Paw Harmony is delivered by licensed veterinarians using transparent
              clinical plans, calm low-stress handling, and verified in-clinic capabilities.
            </p>
          </div>
        </div>
      </section>

      {categories.map((category, catIdx) => {
        const items = SERVICES.filter((s) => s.category === category);
        return (
          <section
            key={category}
            className={catIdx % 2 === 0 ? 'bg-[#EDF2F4] py-16 lg:py-24' : 'bg-[#F8F8FA] py-16 lg:py-24'}
          >
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#3F403F]/12">
                <div>
                  <span className="font-display text-xs font-semibold text-[#D80428] tabular-nums">
                    Category 0{catIdx + 1}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F403F] mt-1">
                    {category}
                  </h2>
                </div>
                <p className="text-xs text-[#3F403F]/65">{items.length} clinical services</p>
              </div>

              <div className="space-y-6">
                {items.map((service, idx) => (
                  <article
                    key={service.slug}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-[1.75rem] p-6 sm:p-8 border border-[#3F403F]/10 ${
                      catIdx % 2 === 0 ? 'bg-[#F8F8FA]' : 'bg-[#EDF2F4]'
                    }`}
                  >
                    <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-4">
                      <ServiceIllustration id={service.artworkId} className="w-14 h-14 shrink-0" />
                      <span className="font-display text-xs font-semibold text-[#8A0000] tabular-nums">
                        {service.index} · {service.duration}
                      </span>
                    </div>

                    <div className="lg:col-span-7 space-y-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3F403F]">
                        {service.title}
                      </h3>
                      <p className="text-sm font-medium text-[#8A0000]">{service.tagline}</p>
                      <p className="text-sm text-[#3F403F]/80 leading-relaxed">{service.summary}</p>
                    </div>

                    <div
                      className={`lg:col-span-3 flex flex-wrap lg:flex-col items-start lg:items-end justify-end gap-3 ${
                        idx % 2 === 1 ? 'lg:border-l lg:border-[#3F403F]/10 lg:pl-6' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate(`/services/${service.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A0000] hover:text-[#D80428] transition-colors whitespace-nowrap"
                      >
                        <span>Full Service Guide</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/book-appointment', service.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors whitespace-nowrap"
                      >
                        <span>Book Visit</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ============================================================================
   3. INDIVIDUAL SERVICE DETAIL PAGE (/services/:slug)
   ============================================================================ */
export function ServiceDetailPage({
  slug,
  onNavigate,
}: PageNavProps & { slug: string }) {
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Custom Service Hero */}
      <section className="bg-[#F8F8FA] pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#3F403F]/65 mb-6">
            <a
              href="/pet-healthcare"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pet-healthcare');
              }}
              className="hover:text-[#D80428] transition-colors"
            >
              Pet Healthcare
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#8A0000]">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <ServiceIllustration id={service.artworkId} className="w-16 h-16 shrink-0" />
                <div className="text-xs text-[#3F403F]/75">
                  <p className="font-semibold text-[#D80428]">
                    {service.category} · Service {service.index}
                  </p>
                  <p className="mt-0.5">
                    {service.species} · Typical visit: {service.duration}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-lg font-medium text-[#8A0000]">{service.tagline}</p>
              <p className="text-base leading-relaxed text-[#3F403F]/80 max-w-2xl">
                {service.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/book-appointment', service.title)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Book {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#3F403F] border border-[#3F403F]/25 hover:border-[#D80428] rounded-full transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D80428]" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-[300px] sm:h-[380px] rounded-[2rem] overflow-hidden border border-[#3F403F]/10 shadow-sm">
                <ClinicPhoto
                  alt={`${service.title} at Paw Harmony Veterinary Care`}
                  objectPosition={service.photoPosition}
                  className="w-full h-full"
                  imgClassName="scale-[1.12]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Clinical Purpose */}
      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D80428] mb-2">Clinical Benefits &amp; Purpose</p>
            <h2 className="font-display text-3xl font-bold text-[#3F403F]">
              Why This Care Matters for Your Companion.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="bg-[#F8F8FA] rounded-[1.5rem] p-7 border border-[#3F403F]/10 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EDF2F4] text-[#D80428] font-display text-xs font-bold tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-[#3F403F]">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/80">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Pet Owners Can Expect */}
      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-medium text-[#D80428]">Step-by-Step Guide</p>
            <h2 className="font-display text-3xl font-bold text-[#3F403F]">
              What to Expect During Your Visit.
            </h2>
            <p className="text-sm leading-relaxed text-[#3F403F]/75">
              We walk you through every stage calmly so neither you nor your pet encounters
              surprises.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.expectSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[1.5rem] bg-[#EDF2F4] p-6 border border-[#3F403F]/10 space-y-2.5"
              >
                <span className="font-display text-xs font-bold text-[#D80428] tabular-nums">
                  Stage {step.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#3F403F]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#3F403F]/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs & Related Services */}
      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F403F]">
              Common Questions About {service.shortTitle}
            </h2>
            <div className="divide-y divide-[#3F403F]/12 border-t border-b border-[#3F403F]/12">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-4 py-1"
                    >
                      <span className="font-display text-base font-semibold text-[#3F403F]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#D80428] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pt-2.5 text-sm leading-relaxed text-[#3F403F]/80">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-display text-xl font-bold text-[#3F403F]">Related Care Services</h3>
            <div className="space-y-3">
              {related.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onNavigate(`/services/${rel.slug}`)}
                  className="w-full text-left p-5 rounded-2xl bg-[#F8F8FA] border border-[#3F403F]/10 hover:border-[#D80428] transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-[#3F403F]">{rel.title}</p>
                    <p className="text-xs text-[#3F403F]/70 mt-1 line-clamp-1">{rel.tagline}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D80428] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Burgundy Appointment Band */}
      <section className="bg-[#8A0000] text-[#F8F8FA] py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Schedule {service.title} for Your Pet
            </h2>
            <p className="text-sm sm:text-base text-[#EDF2F4]/85">
              Select your preferred date and time online—our veterinary coordinators confirm every
              request promptly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book-appointment', service.title)}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   4. VETERINARY TEAM PAGE (/veterinary-team)
   ============================================================================ */
export function TeamPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      <section className="bg-[#F8F8FA] pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#D80428]">Veterinary Team</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
              Experienced Clinicians Dedicated to Calm, Thoughtful Care.
            </h1>
            <p className="text-base sm:text-lg text-[#3F403F]/80 leading-relaxed">
              Every appointment at Paw Harmony is led by a licensed companion animal veterinarian
              supported by registered veterinary nurses trained in low-stress handling.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {DOCTORS.map((doc, idx) => (
            <article
              key={doc.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F8FA] rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-[#3F403F]/10"
            >
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <DoctorPortraitArtwork
                  doctor={doc}
                  className="w-full h-[340px] sm:h-[380px] rounded-[1.5rem]"
                />
              </div>

              <div className={`lg:col-span-8 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#D80428]">
                    {doc.credentials} · {doc.experience}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F403F]">
                    {doc.name}
                  </h2>
                  <p className="text-sm font-medium text-[#8A0000]">{doc.role}</p>
                </div>

                <blockquote className="text-base font-medium text-[#3F403F] leading-relaxed">
                  &ldquo;{doc.quote}&rdquo;
                </blockquote>

                <p className="text-sm leading-relaxed text-[#3F403F]/80">{doc.bio}</p>
                <p className="text-sm leading-relaxed text-[#3F403F]/80">{doc.approach}</p>

                <div className="pt-4 border-t border-[#3F403F]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-[#3F403F]">Education &amp; Credentials</p>
                    <p className="text-[#3F403F]/75 mt-1">{doc.education}</p>
                    <p className="text-[#3F403F]/65 mt-0.5">{doc.registration}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#3F403F]">Clinical Focus &amp; Languages</p>
                    <p className="text-[#3F403F]/75 mt-1">{doc.specialInterests.join(' · ')}</p>
                    <p className="text-[#3F403F]/65 mt-0.5">Languages: {doc.languages.join(', ')}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/book-appointment', `Consultation with ${doc.name}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors"
                  >
                    <span>Request Visit with {doc.name.split(' ')[0]} {doc.name.split(' ')[1]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   5. CLINIC FACILITIES PAGE (/facilities)
   ============================================================================ */
export function FacilitiesPage({ onNavigate }: PageNavProps) {
  const [filter, setFilter] = useState<'All' | FacilityArea['category']>('All');
  const visible = filter === 'All' ? FACILITIES : FACILITIES.filter((f) => f.category === filter);

  return (
    <div>
      <section className="bg-[#F8F8FA] pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm font-medium text-[#D80428]">Clinic Facilities</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#3F403F] tracking-tight leading-[1.08]">
                Architecture Shaped Around Lower Stress and Safer Medicine.
              </h1>
              <p className="text-base sm:text-lg text-[#3F403F]/80 leading-relaxed">
                Explore our reception, separate feline and canine waiting alcoves, sound-softened
                consultation rooms, in-house diagnostic suite, and enclosed surgical theatre.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#EDF2F4] rounded-xl">
              {(['All', 'Arrival', 'Consultation', 'Diagnostics', 'Clinical'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      filter === cat
                        ? 'bg-[#3F403F] text-[#F8F8FA]'
                        : 'text-[#3F403F]/75 hover:text-[#3F403F]'
                    }`}
                  >
                    {cat === 'All' ? 'All Areas' : cat}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {visible.map((area, idx) => (
            <article
              key={area.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F8FA] rounded-[2rem] overflow-hidden border border-[#3F403F]/10"
            >
              <div
                className={`lg:col-span-7 h-[280px] sm:h-[360px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                {area.usePhoto ? (
                  <ClinicPhoto
                    alt={area.title}
                    objectPosition={area.photoPosition}
                    className="w-full h-full"
                    imgClassName={area.photoScale}
                  />
                ) : (
                  <FacilityBlueprintArtwork area={area} className="w-full h-full" />
                )}
              </div>
              <div className={`lg:col-span-5 p-7 sm:p-9 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs font-semibold text-[#D80428]">
                  {area.category} · {area.designFocus}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#3F403F]">{area.title}</h2>
                <p className="text-sm font-medium text-[#3F403F]/85">{area.caption}</p>
                <p className="text-sm leading-relaxed text-[#3F403F]/75">{area.details}</p>
                <div className="pt-2 flex items-center gap-2 text-xs text-[#8A0000] font-medium">
                  <Check className="w-4 h-4 text-[#D80428]" />
                  <span>Species-conscious environmental protocol</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('/book-appointment')}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors"
          >
            <span>Book a Visit to Experience Our Clinic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
