import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './sections/Hero';
import ClientMarquee from './sections/ClientMarquee';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import WorksSection from './sections/WorksSection';
import WhyChooseUs from './sections/WhyChooseUs';
import TestimonialsSection from './sections/TestimonialsSection';
import WhatsAppWidget from './components/WhatsAppWidget';
import SEO from './components/SEO';
import { ThemeProvider } from './context/ThemeContext';

// Lazy Load Pages & Widgets
const Chatbot = lazy(() => import('./components/Chatbot'));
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

// Home Page with All Sections
const Home = () => (
  <main>
    <Hero />
    <ClientMarquee />
    <AboutSection />
    <ServicesSection />
    <WhyChooseUs />
    <WorksSection />
    <TestimonialsSection />
  </main>
);

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        {/* Global Layout Wrapper */}
        <div className="bg-deep-950 min-h-screen w-full overflow-x-clip font-sans selection:bg-primary-600 selection:text-white flex flex-col transition-colors duration-300">
          <SEO />
          <ScrollToTop />

          <Header />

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

          <Footer />
          <Suspense fallback={null}>
            <Chatbot />
          </Suspense>
          <WhatsAppWidget />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
