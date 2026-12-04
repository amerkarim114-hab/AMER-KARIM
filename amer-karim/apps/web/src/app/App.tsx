import type { ReactNode } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { LocaleProvider } from './LocaleProvider';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { HomePage } from '../features/home/HomePage';
import { EngineeringPage } from '../features/engineering/EngineeringPage';
import { AiLabPage } from '../features/ai/AiLabPage';
import { ProjectDetailPage, ProjectsPage } from '../features/projects/ProjectsPage';
import { ExperiencesPage } from '../features/experiences/ExperiencesPage';
import { LibraryPage } from '../features/library/LibraryPage';
import { ContactPage } from '../features/contact/ContactPage';
import { DashboardPage, DocsPage, DownloadsPage, EcoDetailPage, JourneyPage, StatusPage, UpdatesPage } from '../features/ecosystem/EcosystemPages';
import { useLocale } from '../locales';

function LocaleShell({ children }: { children: ReactNode }) {
  const { t } = useLocale();
  return (
    <div className="shell">
      <a className="skip-link" href="#main">{t('common.skip')}</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}

function LocaleRoutes() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="engineering" element={<EngineeringPage />} />
      <Route path="ai" element={<AiLabPage />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:slug" element={<ProjectDetailPage />} />
      <Route path="experiences" element={<ExperiencesPage />} />
      <Route path="library" element={<LibraryPage />} />
      <Route path="ecosystem" element={<DashboardPage />} />
      <Route path="ecosystem/:repo" element={<EcoDetailPage />} />
      <Route path="downloads" element={<DownloadsPage />} />
      <Route path="my-journey" element={<JourneyPage />} />
      <Route path="docs" element={<DocsPage />} />
      <Route path="status" element={<StatusPage />} />
      <Route path="updates" element={<UpdatesPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}

function LocaleBoundary() {
  const { locale } = useParams();
  if (locale !== 'en' && locale !== 'ar') return <Navigate to="/en" replace />;
  return (
    <LocaleProvider key={locale}>
      <LocaleShell>
        <LocaleRoutes />
      </LocaleShell>
    </LocaleProvider>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:locale/*" element={<LocaleBoundary />} />
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
