import React from 'react';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { socialLinks } from '../data/socialLinks';

const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/works' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
];

const footerServices = [
    'Custom Software',
    'Website Development',
    'Mobile App Development',
    'Billing Software',
    'ISO Certification',
    'AI Marketing',
    'Transportation Management',
    'Bulk SMS & Email',
    'NABL / NABH',
    'Pathology & Clinical',
    'School & College ERP',
    'Hotel & Restaurant',
    'Gate Pass System',
    'Event & Conference',
];

const certificationBadges = [
    'ISO 27001',
    'CMMI Level 5',
    'ISO 9001',
    'MSME',
    'GeM',
];

const Footer = () => {
    return (
        <footer className="bg-deep-950 pt-14 sm:pt-20 pb-24 sm:pb-10 relative overflow-hidden border-t border-white/10 transition-colors duration-500">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-1/5 w-80 h-80 bg-accent-cyan/10 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Main Multi-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 mb-10 sm:mb-14">
                    {/* Brand & Certifications Column */}
                    <div className="lg:col-span-3">
                        <Link to="/" className="inline-flex items-center mb-5">
                            <img
                                src="/New%20Logo.png"
                                alt="FutureSoft India - Building Intelligent Digital Solutions for You"
                                className="h-11 w-auto max-w-full object-contain"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            FutureSoft India (FSIR) empowers enterprises, institutions, and healthcare providers with premier software and technology services from Roorkee since 2006.
                        </p>

                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">
                                <ShieldCheck size={14} className="text-accent-cyan" />
                                Certified Excellence
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {certificationBadges.map((badge) => (
                                    <span
                                        key={badge}
                                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 hover:border-accent-cyan/40 transition-colors"
                                    >
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6">
                            <div className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">
                                Follow Us
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                {socialLinks.map((social) => {
                                    const SocialIcon = social.Icon;
                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.ariaLabel}
                                            title={social.name}
                                            className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 transition-all duration-300 hover:-translate-y-0.5 ${social.darkHoverClass}`}
                                        >
                                            <SocialIcon size={18} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold mb-5 text-base tracking-wide">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <NavLink
                                        to={link.path}
                                        className={({ isActive }) =>
                                            `text-sm transition-colors flex items-center gap-2 group ${
                                                isActive ? 'text-accent-cyan font-semibold' : 'text-gray-400 hover:text-accent-cyan'
                                            }`
                                        }
                                    >
                                        <ArrowRight
                                            size={13}
                                            className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 shrink-0"
                                        />
                                        <span>{link.name}</span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Wider 2-Column Our Services Block */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center justify-between mb-5">
                            <h4 className="text-white font-bold text-base tracking-wide">Our Services</h4>
                            <Link
                                to="/services"
                                className="text-xs font-semibold text-accent-cyan hover:underline inline-flex items-center gap-1"
                            >
                                View all <ArrowRight size={12} />
                            </Link>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                            {footerServices.map((item) => (
                                <li key={item}>
                                    <Link
                                        to="/services"
                                        className="text-sm text-gray-400 hover:text-accent-cyan transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary-600/70 group-hover:bg-accent-cyan transition-colors shrink-0" />
                                        <span className="truncate">{item}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Clickable Contact Cards Column */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-bold mb-5 text-base tracking-wide">Contact Us</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-accent-cyan/40 hover:bg-white/[0.06] transition-all group">
                                <div className="w-10 h-10 rounded-lg bg-primary-600/15 border border-primary-600/30 flex items-center justify-center text-accent-cyan group-hover:scale-105 transition-transform shrink-0 mt-0.5">
                                    <Phone size={18} />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Call Us</span>
                                    <a
                                        href="tel:+919045007799"
                                        className="block text-sm font-semibold text-white hover:text-accent-cyan transition-colors"
                                    >
                                        +91 90450 07799
                                    </a>
                                    <a
                                        href="tel:+917017341422"
                                        className="block text-sm font-semibold text-white hover:text-accent-cyan transition-colors mt-0.5"
                                    >
                                        +91 70173 41422
                                    </a>
                                </div>
                            </div>

                            <a
                                href="mailto:mails@futuresoftindia.in"
                                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-accent-cyan/40 hover:bg-white/[0.06] transition-all group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-primary-600/15 border border-primary-600/30 flex items-center justify-center text-accent-cyan group-hover:scale-105 transition-transform shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Email Us</span>
                                    <span className="block text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors break-all">
                                        mails@futuresoftindia.in
                                    </span>
                                </div>
                            </a>

                            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary-600 shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Headquarters</span>
                                    <span className="block text-sm text-gray-300">Roorkee, Haridwar, Uttarakhand</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Legal Bar */}
                <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-sm text-gray-400 text-center sm:text-left">
                    <p>&copy; {new Date().getFullYear()} FutureSoft India (FSIR). All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy-policy" className="hover:text-accent-cyan transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="hover:text-accent-cyan transition-colors">
                            Terms &amp; Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
