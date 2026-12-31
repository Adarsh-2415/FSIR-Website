import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Home from './home/Home';
import HomeHeader from './home/HomeHeader';
import HomeFooter from './home/HomeFooter';
import HomeChat from './home/HomeChat';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import WorksPage from './pages/WorksPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

export function render(url) {
    return renderToString(
        <ThemeProvider>
            <StaticRouter location={url}>
                <div className="bg-white min-h-screen font-sans selection:bg-primary-600 selection:text-white flex flex-col transition-colors duration-300">
                    <HomeHeader />

                    <div className="flex-grow">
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
                    </div>

                    <HomeFooter />
                    <HomeChat />
                </div>
            </StaticRouter>
        </ThemeProvider>
    );
}
