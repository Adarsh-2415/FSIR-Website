import React, { useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, Check, X } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
import Page from '../site/Page';
import Words from '../home/Words';

const fields = [
    ['name', 'Name', 'text', 'Your Name', 'name'],
    ['email', 'Email', 'email', 'john@example.com', 'email'],
    ['subject', 'Subject', 'text', 'Project Inquiry', 'off'],
];

// A small building: one floor goes up for each field that is filled in, the flag when the message is sent.
const Building = ({ floors, done }) => (
    <svg className={`p-build${done ? ' done' : ''}`} viewBox="0 0 120 130" aria-hidden="true">
        <path className="flag" d="M60 34 V4 l22 8 l-22 9" fill="#f58a1f" stroke="#0b1633" strokeWidth="3" strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${102 - i * 23})`}>
                <rect x="21" y="1" width="78" height="19" rx="5" fill="none" stroke="#c5d3ef" strokeWidth="2" strokeDasharray="4 5" />
                <g className={i < floors ? 'floor up' : 'floor'}><rect x="20" width="80" height="21" rx="5" fill={['#0b1633', '#2563EB', '#12a4f4', '#f58a1f'][i]} />{[32, 54, 76].map((x) => <rect key={x} x={x} y="6" width="12" height="9" rx="2" fill="#fff" />)}</g>
            </g>
        ))}
        <rect x="8" y="125" width="104" height="4" rx="2" fill="#0b1633" />
    </svg>
);

const ContactPage = () => {
    const form = useRef(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [filled, setFilled] = useState(0);
    const count = () => setFilled([...form.current.querySelectorAll('input,textarea')].filter((f) => f.value.trim() && f.validity.valid).length);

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
            setFilled(0);
            setTimeout(() => setShowSuccess(false), 5000);
        } catch (error) {
            setIsSending(false);
            const message = error?.message || 'Failed to send message. Please try again.';
            console.error('Contact form failed:', message);
            setErrorMessage(message);
        }
    };

    const openGmail = (e) => {
        e.preventDefault();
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
        <Page className="p-contact">
            {showSuccess && (
                <div className="p-toast" role="status">
                    <Check size={26} strokeWidth={3} />
                    <div><h4>Message Sent!</h4><p>We&apos;ll get back to you shortly.</p></div>
                    <button type="button" aria-label="Close" onClick={() => setShowSuccess(false)}><X size={20} /></button>
                </div>
            )}
            <div className="h-wrap">
                <div className="p-ct-text">
                    <div data-r>
                        <h1><Words>Let&apos;s build something extraordinary.</Words></h1>
                        <p className="h-badge">CONTACT US</p>
                        <p>Have a vision? Connect with FutureSoft India (FSIR) in Roorkee to discuss how we can transform your ideas into powerful digital solutions.</p>
                    </div>
                    <ul className="p-ways" data-r>
                        <li><h4>Phone Support</h4><div><a href="tel:+919045007799">+91 90450 07799</a><a href="tel:+917017341422">+91 70173 41422</a></div></li>
                        <li><h4>Email Us</h4><div><a href="mailto:mails@futuresoftindia.in" onClick={openGmail}>mails@futuresoftindia.in</a><small>Click to open Gmail and send directly</small></div></li>
                        <li><h4>Headquarters</h4><div><b>Roorkee, Haridwar, Uttarakhand</b></div></li>
                        <li><h4>Connect With Us</h4><div className="p-social">
                            {socialLinks.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.ariaLabel}>{s.name} <ArrowUpRight size={18} /></a>)}
                        </div></li>
                    </ul>
                </div>

                <form ref={form} onSubmit={sendEmail} onInput={count} className="p-form" data-r>
                    <div className="p-form-top"><h2>Leave your message</h2><Building floors={showSuccess ? 4 : filled} done={showSuccess} /></div>
                    {fields.map(([name, label, type, hint, auto]) => (
                        <label key={name}><span>{label}</span><input type={type} name={name} required placeholder={hint} autoComplete={auto} /></label>
                    ))}
                    <label><span>Message</span><textarea name="message" required rows="4" placeholder="Tell us about your project or inquiry..." /></label>
                    {errorMessage && <p className="p-error" role="alert">{errorMessage}</p>}
                    <button type="submit" className="h-btn" disabled={isSending}>{isSending ? 'Sending...' : 'Send Message'} <ArrowRight size={20} /></button>
                </form>
            </div>
        </Page>
    );
};

export default ContactPage;
