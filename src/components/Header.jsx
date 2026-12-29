import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Works', path: '/works' },
    { name: 'Contact', path: '/contact' },
];

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        gsap.fromTo(
            '.logo-container',
            { y: -30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
        );
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 pointer-events-none ${
                isScrolled ? 'px-3 sm:px-6 lg:px-8 pt-2.5' : 'px-0 pt-0'
            }`}
        >
            <div
                className={`pointer-events-auto mx-auto transition-all duration-300 border ${
                    isScrolled
                        ? 'max-w-7xl rounded-full bg-deep-950/90 backdrop-blur-xl border-white/15 shadow-xl shadow-primary-600/15 px-4 sm:px-6 py-1.5'
                        : 'max-w-full rounded-none bg-deep-950 border-transparent border-b-white/10 px-4 sm:px-6 lg:px-8 py-2.5'
                }`}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="logo-container inline-flex items-center p-1 rounded-full cursor-pointer shrink-0 max-w-[75vw] sm:max-w-none"
                    >
                        <img
                            src="/New%20Logo.png"
                            alt="FutureSoft India - Building Intelligent Digital Solutions for You"
                            className="h-7 sm:h-8 lg:h-10 w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <DesktopNav navLinks={navLinks} />

                    {/* Desktop CTA */}
                    <div className="hidden md:block shrink-0">
                        <Link
                            to="/contact"
                            className="px-4 lg:px-6 py-2 rounded-full bg-gradient-to-r from-primary-600 to-accent-cyan text-white font-semibold text-xs lg:text-sm shadow-neon-blue hover:shadow-neon-cyan transition-all duration-300 transform hover:scale-105 inline-block whitespace-nowrap"
                        >
                            Get a Free Quote
                        </Link>
                    </div>

                    {/* Mobile Navigation */}
                    <MobileNav navLinks={navLinks} isScrolled={isScrolled} />
                </div>
            </div>
        </header>
    );
};

export default Header;
