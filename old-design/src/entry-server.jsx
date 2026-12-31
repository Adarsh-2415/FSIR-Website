import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import WhatsAppWidget from './components/WhatsAppWidget';
import { ThemeProvider } from './context/ThemeContext';
import Hero from './sections/Hero';
import ClientMarquee from './sections/ClientMarquee';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import WhyChooseUs from './sections/WhyChooseUs';
import WorksSection from './sections/WorksSection';
import TestimonialsSection from './sections/TestimonialsSection';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import WorksPage from './pages/WorksPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

const homeElement = (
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

export function render(url) {
    return renderToString(
        <ThemeProvider>
            <StaticRouter location={url}>
                <div className="bg-deep-950 min-h-screen font-sans selection:bg-primary-600 selection:text-white flex flex-col transition-colors duration-300">
                    <Header />

                    <div className="flex-grow">
                        <Routes>
                            <Route path="/" element={homeElement} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/services" element={<ServicesPage />} />
                            <Route path="/works" element={<WorksPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                            <Route path="/terms" element={<TermsPage />} />
                            <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                    </div>

                    <Footer />
                    <Chatbot />
                    <WhatsAppWidget />
                </div>
            </StaticRouter>
        </ThemeProvider>
    );
}
