import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './home/Home';
import HomeHeader from './home/HomeHeader';
import HomeFooter from './home/HomeFooter';
import HomeChat from './home/HomeChat';
import './site/pages.css';
import SEO from './components/SEO';
import { ThemeProvider } from './context/ThemeContext';

// Lazy Load Pages
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const WorksPage = lazy(() => import('./pages/WorksPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// ScrollToTop Component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Loading Fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
  </div>
);

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        {/* Global Layout Wrapper */}
        <div className="bg-white min-h-screen w-full overflow-x-clip font-sans selection:bg-primary-600 selection:text-white flex flex-col transition-colors duration-300">
          <SEO />
          <ScrollToTop />

          <HomeHeader />

          <div className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/works" element={<WorksPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>

          <HomeFooter />
          <HomeChat />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
