import React from 'react';
import { ShieldCheck, Database, Settings, Share2, Lock, UserCheck } from 'lucide-react';
import LegalPageLayout from '../components/LegalPageLayout';

const privacySections = [
    {
        icon: Database,
        title: 'Information We Collect',
        paragraphs: [
            'FutureSoft India collects only the details you voluntarily provide when reaching out to us through our website or direct communication channels.',
        ],
        bullets: [
            'Contact form details: Name, Email address, Subject, and Message submitted on the Contact page.',
            'Direct inquiries: Information shared when you email mails@futuresoftindia.in, call +91 90450 07799 / +91 70173 41422, or message us via WhatsApp.',
        ],
    },
    {
        icon: Settings,
        title: 'How We Use Information',
        paragraphs: [
            'We use the information you submit solely for legitimate business communication and service delivery.',
        ],
        bullets: [
            'Responding to project inquiries, consultation requests, and quotation questions.',
            'Providing technical support and following up on requested software or consulting services.',
            'We do not sell, rent, or trade your personal information to third parties.',
        ],
    },
    {
        icon: Share2,
        title: 'Third-Party Services & Storage',
        paragraphs: [
            'Our website uses trusted third-party tools and minimal browser storage to deliver core functionality:',
        ],
        bullets: [
            'Contact form delivery: Contact form submissions are transmitted securely via Gmail SMTP (Nodemailer) strictly to deliver your inquiry to our team.',
            'External links and assets: Choosing to open Gmail compose, WhatsApp, or external client portals—as well as loading Google Fonts—is subject to the respective third-party privacy policies.',
            'Local storage: The site saves only a basic display preference key (fsir_theme_v1) in your browser localStorage and does not require user accounts or online payments.',
        ],
    },
    {
        icon: Lock,
        title: 'Data Security & Retention',
        paragraphs: [
            'Guided by our ISO 27001 information security practices, we apply appropriate administrative and technical safeguards to protect inquiry records against unauthorized access or disclosure.',
            'We retain submitted contact information only for as long as needed to respond to your inquiry, maintain ongoing client communications, or satisfy applicable legal obligations.',
        ],
    },
    {
        icon: UserCheck,
        title: 'Your Rights & Contact',
        paragraphs: [
            'You may request access to, correction of, or deletion of any inquiry details you have shared with FutureSoft India at any time.',
            'To submit a privacy request, contact us at mails@futuresoftindia.in or +91 90450 07799 / +91 70173 41422 (Roorkee, Haridwar, Uttarakhand, India).',
        ],
    },
];

const PrivacyPolicyPage = () => {
    return (
        <LegalPageLayout
            badgeIcon={ShieldCheck}
            badgeLabel="Privacy & Security"
            titleStart="Privacy"
            titleHighlight="Policy"
            subtitle="How FutureSoft India collects, uses, and safeguards the information you share when visiting our website or contacting our team."
            lastUpdated="December 2026"
            sections={privacySections}
            relatedLink={{ to: '/terms', label: 'Read Terms & Conditions' }}
        />
    );
};

export default PrivacyPolicyPage;
