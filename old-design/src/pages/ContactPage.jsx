import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, CheckSquare, ExternalLink, X } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';

const MotionDiv = motion.div;

const cardColorStyles = {
    blue: {
        badge: 'bg-blue-50 text-blue-600 ring-blue-100',
        hoverBg: 'bg-blue-100',
        hoverText: 'group-hover:text-blue-600',
    },
};

const ContactInfoCard = ({ icon, title, content, color = 'blue', onClick, isEmail }) => {
    const IconComponent = icon;
    const styles = cardColorStyles[color] || cardColorStyles.blue;

    return (
        <div
            onClick={onClick}
            className={`group relative flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden hover:-translate-y-1 ${onClick ? 'cursor-pointer' : ''} ${isEmail ? 'hover:border-blue-100' : ''}`}
        >
            <div className={`relative p-3.5 sm:p-5 rounded-full shrink-0 ${styles.badge} group-hover:scale-110 transition-transform duration-300 shadow-sm ring-1 overflow-hidden`}>
                <IconComponent strokeWidth={1.5} className="relative z-10 w-6 h-6 sm:w-8 sm:h-8" />
                <div className={`absolute inset-0 ${styles.hoverBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>

            <div className="flex-grow min-w-0">
                <h4 className="text-gray-500 font-semibold mb-1 text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                    {title}
                    {isEmail && <ExternalLink size={12} className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity" />}
                </h4>
                <div className={`text-gray-900 text-base sm:text-xl md:text-2xl font-bold leading-tight break-all sm:break-words ${styles.hoverText} transition-colors`}>
                    {content}
                </div>
                {isEmail && (
                    <p className="text-xs text-gray-400 mt-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                        Click to open Gmail and send directly
                    </p>
                )}
            </div>
        </div>
    );
};

const ContactPage = () => {
    const form = useRef();
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSending, setIsSending] = useState(false);

    const sendEmail = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setErrorMessage('');

        const formData = new FormData(form.current);
        const payload = {
            name: String(formData.get('name') || ''),
            email: String(formData.get('email') || ''),
            subject: String(formData.get('subject') || ''),
            message: String(formData.get('message') || ''),
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'Failed to send message. Please try again.');
            }

            setIsSending(false);
            setShowSuccess(true);
            form.current.reset();
            setTimeout(() => setShowSuccess(false), 5000);
        } catch (error) {
            setIsSending(false);
            const message = error?.message || 'Failed to send message. Please try again.';
            console.error('Contact form failed:', message);
            setErrorMessage(message);
        }
    };

    const handleEmailClick = () => {
        const email = "mails@futuresoftindia.in";
        const subject = "Inquiry from Website";
        const body = "Hello FutureSoft India,\nI would like to connect regarding your services.";

        // Gmail Compose URL
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Open Gmail in new tab
        const newWindow = window.open(gmailUrl, '_blank');

        // Fallback: If popup blocked or user prefers default client
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
            window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }
    };

    return (
        <main className="bg-white min-h-screen pt-24 sm:pt-28 pb-24 sm:pb-20 relative overflow-hidden transition-colors duration-500">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-[100px] pointer-events-none" />

            {/* Success Popup */}
            <AnimatePresence>
                {showSuccess && (
                    <MotionDiv
                        initial={{ opacity: 0, y: -50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: -50, x: '-50%' }}
                        className="fixed top-20 sm:top-28 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md flex items-center gap-3 px-4 sm:px-6 py-4 bg-white rounded-2xl shadow-2xl border border-green-100"
                    >
                        <div className="p-2 bg-green-50 text-green-600 rounded-full">
                            <CheckSquare size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">Message Sent!</h4>
                            <p className="text-sm text-gray-500">We'll get back to you shortly.</p>
                        </div>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="ml-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </MotionDiv>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                    {/* Left Column: Form Card */}
                    <MotionDiv
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white border border-gray-100 rounded-3xl sm:rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative"
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 tracking-tight">Leave your message</h2>

                        <form ref={form} onSubmit={sendEmail} className="space-y-5 sm:space-y-6">

                            <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                                <div className="space-y-2">

                                    <label className="text-sm font-semibold text-gray-700 ml-1">Name</label>
                                    <input type="text" name="name" required placeholder="Your Name" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder-gray-400 font-medium" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Email</label>
                                    <input type="email" name="email" required placeholder="john@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder-gray-400 font-medium" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Subject</label>
                                <input type="text" name="subject" required placeholder="Project Inquiry" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder-gray-400 font-medium" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Message</label>
                                <textarea name="message" required rows="4" placeholder="Tell us about your project or inquiry..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none placeholder-gray-400 font-medium" />
                            </div>

                            {errorMessage && (
                                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
                                    {errorMessage}
                                </div>
                            )}

                            <button disabled={isSending} className="w-full py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-blue-600/30 transition-all transform hover:-translate-y-1 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed">
                                {isSending ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </MotionDiv>

                    {/* Right Column: Contact Info & Text */}
                    <MotionDiv
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="pt-2 lg:pt-12"
                    >
                        <div className="mb-8 sm:mb-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-5 sm:mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                CONTACT US
                            </div>
                            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight tracking-tight">
                                Let's build something <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">extraordinary.</span>
                            </h1>
                            <p className="text-gray-600 leading-relaxed text-base sm:text-lg font-medium max-w-lg">
                                Have a vision? Connect with FutureSoft India (FSIR) in Roorkee to discuss how we can transform your ideas into powerful digital solutions.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-1 gap-4 sm:gap-6 mb-8 sm:mb-12">
                            <ContactInfoCard
                                icon={Phone}
                                title="Phone Support"
                                content={
                                    <div className="flex flex-col gap-1">
                                        <a href="tel:+919045007799" className="hover:text-blue-600 transition-colors">
                                            +91 90450 07799
                                        </a>
                                        <a href="tel:+917017341422" className="hover:text-blue-600 transition-colors">
                                            +91 70173 41422
                                        </a>
                                    </div>
                                }
                                color="blue"
                            />
                            <ContactInfoCard
                                icon={Mail}
                                title="Email Us"
                                content="mails@futuresoftindia.in"
                                color="blue"
                                isEmail={true}
                                onClick={handleEmailClick}
                            />

                            <div className="p-4 sm:p-6 rounded-2xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                <h4 className="text-gray-500 font-semibold mb-3 text-xs sm:text-sm uppercase tracking-wide">
                                    Connect With Us
                                </h4>
                                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                                    {socialLinks.map((social) => {
                                        const SocialIcon = social.Icon;
                                        return (
                                            <a
                                                key={social.name}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.ariaLabel}
                                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-semibold text-gray-800 transition-all duration-300 hover:-translate-y-0.5 ${social.lightHoverClass}`}
                                            >
                                                <SocialIcon size={17} />
                                                <span>{social.name}</span>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>


                    </MotionDiv>
                </div>
            </div>

        </main>
    );
};

export default ContactPage;
