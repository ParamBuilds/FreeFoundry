
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import GlobalEffects from './components/ui/GlobalEffects';

const HomePage = lazy(() => import('./pages/HomePage'));
const SeoMetaGeneratorPage = lazy(() => import('./pages/tools/SeoMetaGeneratorPage'));
const ResumeAtsCheckerPage = lazy(() => import('./pages/tools/ResumeAtsCheckerPage'));
const PrivacyPolicyGeneratorPage = lazy(() => import('./pages/tools/PrivacyPolicyGeneratorPage'));
const InvoiceGeneratorPage = lazy(() => import('./pages/tools/InvoiceGeneratorPage'));
const LinkInBioBuilderPage = lazy(() => import('./pages/tools/LinkInBioBuilderPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PageLayout = () => {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <GlobalEffects />
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
           <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/seo-meta-generator" element={<SeoMetaGeneratorPage />} />
              <Route path="/resume-ats-checker" element={<ResumeAtsCheckerPage />} />
              <Route path="/privacy-policy-generator" element={<PrivacyPolicyGeneratorPage />} />
              <Route path="/invoice-generator" element={<InvoiceGeneratorPage />} />
              <Route path="/link-in-bio-builder" element={<LinkInBioBuilderPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <PageLayout />
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
