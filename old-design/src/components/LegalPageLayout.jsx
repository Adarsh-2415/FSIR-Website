import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const LegalPageLayout = ({
    badgeIcon,
    badgeLabel,
    titleStart,
    titleHighlight,
    subtitle,
    lastUpdated,
    sections,
    relatedLink,
}) => {
    const BadgeIcon = badgeIcon;
    return (
        <main className="bg-gradient-to-b from-slate-50 via-white to-gray-50 min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden text-gray-900">
            {/* Ambient background accents */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-cyan-100/40 rounded-full blur-[110px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-10 sm:mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold tracking-wider uppercase mb-5 sm:mb-6">
                        <BadgeIcon size={14} />
                        {badgeLabel}
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-5">
                        {titleStart}{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">
                            {titleHighlight}
                        </span>
                    </h1>

                    <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-5">
                        {subtitle}
                    </p>

                    <span className="inline-block text-xs font-semibold text-gray-500 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-xs">
                        Last Updated: {lastUpdated}
                    </span>
                </div>

                {/* Legal Sections */}
                <div className="space-y-5 sm:space-y-6">
                    {sections.map((section, index) => {
                        const SectionIcon = section.icon;
                        return (
                            <section
                                key={section.title}
                                className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <div className="flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <SectionIcon size={20} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2.5 sm:mb-3">
                                            {index + 1}. {section.title}
                                        </h2>

                                        {section.paragraphs?.map((paragraph, pIdx) => (
                                            <p key={pIdx} className="text-gray-600 leading-relaxed mb-3 last:mb-0">
                                                {paragraph}
                                            </p>
                                        ))}

                                        {section.bullets && (
                                            <ul className="mt-3 space-y-2.5 text-gray-600">
                                                {section.bullets.map((bullet, bIdx) => (
                                                    <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary-600 mt-2.5 shrink-0" />
                                                        <span>{bullet}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </div>

                {/* Contact & Related Policy Footer Card */}
                <div className="mt-10 sm:mt-12 bg-gray-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-xl">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold mb-2">Questions or Legal Requests?</h3>
                            <p className="text-gray-300 text-sm mb-4 max-w-xl">
                                Reach out to FutureSoft India directly for privacy requests, clarifications, or agreement inquiries.
                            </p>
                            <div className="flex flex-wrap gap-3 sm:gap-5 text-sm text-gray-300">
                                <a href="mailto:mails@futuresoftindia.in" className="inline-flex items-center gap-2 hover:text-accent-cyan transition-colors break-all sm:break-normal">
                                    <Mail size={16} className="text-accent-cyan shrink-0" />
                                    mails@futuresoftindia.in
                                </a>
                                <a href="tel:+919045007799" className="inline-flex items-center gap-2 hover:text-accent-cyan transition-colors">
                                    <Phone size={16} className="text-accent-cyan" />
                                    +91 90450 07799
                                </a>
                                <a href="tel:+917017341422" className="inline-flex items-center gap-2 hover:text-accent-cyan transition-colors">
                                    <Phone size={16} className="text-accent-cyan" />
                                    +91 70173 41422
                                </a>
                                <span className="inline-flex items-center gap-2 text-gray-400">
                                    <MapPin size={16} className="text-accent-cyan" />
                                    Roorkee, Haridwar, Uttarakhand
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <Link
                                to={relatedLink.to}
                                className="px-5 py-2.5 rounded-full border border-white/20 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                            >
                                {relatedLink.label}
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary-600 to-accent-cyan text-white text-sm font-bold shadow-lg hover:shadow-cyan-500/25 transition-all"
                            >
                                Contact Us <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default LegalPageLayout;
