import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BrandLogo } from './ClinicArtwork';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';

export interface NavProps {
  currentPath: string;
  onNavigate: (path: string, prefillService?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Our Clinic', path: '/our-clinic' },
  { label: 'Pet Healthcare', path: '/pet-healthcare' },
  { label: 'Veterinary Team', path: '/veterinary-team' },
  { label: 'Pet Health Journal', path: '/journal' },
  { label: 'Contact', path: '/contact' },
];

export function Layout({
  currentPath,
  onNavigate,
  children,
}: NavProps & { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') return currentPath === '/';
    if (itemPath === '/pet-healthcare') {
      return currentPath === '/pet-healthcare' || currentPath.startsWith('/services/');
    }
    if (itemPath === '/journal') {
      return currentPath === '/journal' || currentPath.startsWith('/journal/');
    }
    return currentPath === itemPath;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8FA] text-[#3F403F]">
      {/* Section 1 – Minimal Premium Header (Strict 3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-50 bg-[#F8F8FA]/95 backdrop-blur-md border-b border-[#3F403F]/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Clinic Logo (Single-line wordmark) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            aria-label="Paw Harmony Veterinary Care Home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-[#D80428]"
          >
            <BrandLogo />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7 text-[14px] font-medium text-[#3F403F]/85"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active ? 'text-[#3F403F] font-semibold' : 'hover:text-[#D80428]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#D80428] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/book-appointment')}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] active:bg-[#8A0000] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Schedule a Visit
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3F403F] hover:bg-[#EDF2F4] transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#3F403F]/10 bg-[#F8F8FA] px-4 sm:px-6 py-5 shadow-lg">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#EDF2F4] text-[#D80428] font-semibold'
                        : 'text-[#3F403F] hover:bg-[#EDF2F4]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-[#D80428]" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#3F403F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-sm font-medium text-[#3F403F]/80 hover:text-[#D80428] tabular-nums"
                >
                  Triage & Reception: {CLINIC_INFO.phone}
                </a>
                <a
                  href="/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/facilities');
                  }}
                  className="text-sm font-medium text-[#8A0000] hover:text-[#D80428]"
                >
                  Tour Clinic Facilities
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Section 12 – Modern Footer (Charcoal Grey & Deep Burgundy with Crimson Accents) */}
      <footer className="bg-[#3F403F] text-[#EDF2F4] border-t border-[#D80428]/40">
        {/* Subtle Deep Burgundy Top Accent Band */}
        <div className="bg-[#8A0000] text-[#F8F8FA] border-b border-[#F8F8FA]/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-[15px] text-[#F8F8FA]/95">
              Need same-day daytime urgent triage or a routine wellness check for your dog or cat?
            </p>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-sm font-semibold text-[#F8F8FA] hover:underline tabular-nums whitespace-nowrap"
              >
                {CLINIC_INFO.phone}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/book-appointment')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F8FA] bg-[#E0003F] hover:bg-[#D80428] rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <span>Schedule a Visit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Description */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-block"
              >
                <BrandLogo inverted />
              </a>
              <p className="text-sm leading-relaxed text-[#EDF2F4]/80 max-w-sm">
                {CLINIC_INFO.tagline} Dedicated low-stress arrival bays, in-house diagnostics,
                gentle dentistry, and continuity of care across every life stage.
              </p>
              <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#EDF2F4]/75">
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-[#F8F8FA] transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-[#F8F8FA] transition-colors"
                >
                  Facebook
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#linkedin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-[#F8F8FA] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-[#F8F8FA] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#EDF2F4]/80">
                {[
                  ['Our Clinic', '/our-clinic'],
                  ['Veterinary Team', '/veterinary-team'],
                  ['Clinic Facilities', '/facilities'],
                  ['Pet Health Journal', '/journal'],
                  ['Frequently Asked Questions', '/faq'],
                  ['Contact & Directions', '/contact'],
                ].map(([label, path]) => (
                  <li key={path}>
                    <a
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                      className="hover:text-[#F8F8FA] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Veterinary Services */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#F8F8FA] mb-4">
                Veterinary Services
              </h3>
              <ul className="space-y-2.5 text-sm text-[#EDF2F4]/80">
                {SERVICES.slice(0, 7).map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${service.slug}`);
                      }}
                      className="hover:text-[#F8F8FA] transition-colors"
                    >
                      {service.shortTitle}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/pet-healthcare"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/pet-healthcare');
                    }}
                    className="text-[#F8F8FA] font-medium hover:text-[#E0003F] transition-colors inline-flex items-center gap-1"
                  >
                    View all 9 services
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Opening Hours */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-sm font-semibold text-[#F8F8FA]">
                Clinic Contact & Hours
              </h3>
              <div className="space-y-2.5 text-sm text-[#EDF2F4]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E0003F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {CLINIC_INFO.addressLine1}
                    <br />
                    {CLINIC_INFO.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#E0003F] shrink-0" aria-hidden="true" />
                  <a href={CLINIC_INFO.phoneHref} className="hover:text-[#F8F8FA] transition-colors">
                    {CLINIC_INFO.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E0003F] shrink-0" aria-hidden="true" />
                  <a href={CLINIC_INFO.emailHref} className="hover:text-[#F8F8FA] transition-colors">
                    {CLINIC_INFO.email}
                  </a>
                </p>
              </div>
              <div className="pt-3 border-t border-[#F8F8FA]/12 space-y-1.5 text-xs text-[#EDF2F4]/80 tabular-nums">
                <p className="flex items-center gap-2 text-[#F8F8FA] font-medium mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E0003F]" aria-hidden="true" />
                  <span>Opening Hours</span>
                </p>
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-2">
                    <span>{row.days}</span>
                    <span className="text-[#F8F8FA]/95">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 pt-6 border-t border-[#F8F8FA]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EDF2F4]/70">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="hover:text-[#F8F8FA] transition-colors"
              >
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }}
                className="hover:text-[#F8F8FA] transition-colors"
              >
                Terms and Conditions
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/book-appointment"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/book-appointment');
                }}
                className="text-[#F8F8FA] hover:text-[#E0003F] font-medium transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
