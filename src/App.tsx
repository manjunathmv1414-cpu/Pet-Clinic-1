import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  FacilitiesPage,
  ServiceDetailPage,
  ServicesOverviewPage,
  TeamPage,
} from './pages/InnerPages';
import {
  AppointmentPage,
  ArticleDetailPage,
  ContactPage,
  FaqPage,
  JournalPage,
  LegalPage,
  NotFoundPage,
} from './pages/JournalAndUtilityPages';
import { JOURNAL_ARTICLES, SERVICES } from './data/clinicData';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

function getPageTitle(path: string): string {
  const brand = 'Paw Harmony Veterinary Care';
  if (path === '/') return `${brand} – Modern Pet Healthcare Clinic`;
  if (path === '/our-clinic') return `Our Clinic – ${brand}`;
  if (path === '/pet-healthcare') return `Pet Healthcare Services – ${brand}`;
  if (path === '/veterinary-team') return `Veterinary Team – ${brand}`;
  if (path === '/facilities') return `Clinic Facilities – ${brand}`;
  if (path === '/journal') return `Pet Health Journal – ${brand}`;
  if (path === '/book-appointment') return `Schedule an Appointment – ${brand}`;
  if (path === '/contact') return `Contact & Directions – ${brand}`;
  if (path === '/faq') return `Frequently Asked Questions – ${brand}`;
  if (path === '/privacy-policy') return `Privacy Policy – ${brand}`;
  if (path === '/terms-and-conditions') return `Terms and Conditions – ${brand}`;

  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) return `${service.title} – ${brand}`;
  }

  if (path.startsWith('/journal/')) {
    const slug = path.replace('/journal/', '');
    const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
    if (article) return `${article.title} – ${brand}`;
  }

  return `Page Not Found – ${brand}`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [prefillService, setPrefillService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  const navigate = (path: string, serviceReason?: string) => {
    const nextPath = normalizePath(path);
    setPrefillService(serviceReason);
    if (nextPath !== currentPath) {
      window.history.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/our-clinic') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/pet-healthcare') {
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const exists = SERVICES.some((s) => s.slug === slug);
      return exists ? (
        <ServiceDetailPage slug={slug} onNavigate={navigate} />
      ) : (
        <NotFoundPage onNavigate={navigate} />
      );
    }
    if (currentPath === '/veterinary-team') {
      return <TeamPage onNavigate={navigate} />;
    }
    if (currentPath === '/facilities') {
      return <FacilitiesPage onNavigate={navigate} />;
    }
    if (currentPath === '/journal') {
      return <JournalPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/journal/')) {
      const slug = currentPath.replace('/journal/', '');
      const exists = JOURNAL_ARTICLES.some((a) => a.slug === slug);
      return exists ? (
        <ArticleDetailPage slug={slug} onNavigate={navigate} />
      ) : (
        <NotFoundPage onNavigate={navigate} />
      );
    }
    if (currentPath === '/book-appointment') {
      return <AppointmentPage prefillReason={prefillService} onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    if (currentPath === '/faq') {
      return <FaqPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" onNavigate={navigate} />;
    }
    if (currentPath === '/terms-and-conditions') {
      return <LegalPage type="terms" onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
