import React from 'react';
import { FileText, CheckCircle2, Briefcase, Copyright, ExternalLink, AlertTriangle, Scale, Mail } from 'lucide-react';
import LegalPageLayout from '../components/LegalPageLayout';

const termsSections = [
    {
        icon: CheckCircle2,
        title: 'Acceptance of Terms',
        paragraphs: [
            'By accessing or browsing the FutureSoft India website (futuresoftindia.in / fsir.in), you agree to be bound by these Terms & Conditions and all applicable laws and regulations.',
            'If you do not agree with any part of these terms, please discontinue using the website.',
        ],
    },
    {
        icon: Briefcase,
        title: 'Services & Project Scope',
        paragraphs: [
            'Descriptions of IT services, software products (including ERP, Billing, Healthcare, Education, POS, Transportation, Web, and Mobile App solutions), and certifications (ISO 9001, ISO 27001, ISO 10002, CMMI Level 3 & Dev/5, MSME, GeM) are provided for general informational purposes.',
            'Formal project pricing, delivery timelines, technical deliverables, and service-level agreements (SLAs) are governed exclusively by separate written proposals or executed client contracts.',
        ],
    },
    {
        icon: Copyright,
        title: 'Intellectual Property',
        paragraphs: [
            'All website content, branding, trademarks, logos, graphics, copy, and custom source code published on this site are the property of FutureSoft India, except where third-party client names, institutional marks, or partner attributions appear for portfolio display.',
            'No part of this website may be copied, reproduced, republished, or distributed for commercial purposes without prior written consent from FutureSoft India.',
        ],
    },
    {
        icon: ExternalLink,
        title: 'Third-Party & Client Links',
        paragraphs: [
            'This website may include links to external client deployments, institutional portals, Gmail compose, or WhatsApp for your convenience.',
            'FutureSoft India does not control and is not responsible for the availability, security practices, or content of external third-party websites.',
        ],
    },
    {
        icon: AlertTriangle,
        title: 'Acceptable Use & Limitation of Liability',
        paragraphs: [
            'You agree not to misuse contact forms, attempt unauthorized access, scrape automated data, or interfere with the normal operation of this site.',
            'Website content is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, FutureSoft India shall not be liable for any indirect, incidental, or consequential damages arising from site use or third-party service interruptions.',
        ],
    },
    {
        icon: Scale,
        title: 'Governing Law',
        paragraphs: [
            'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts in Haridwar / Uttarakhand, India.',
        ],
    },
    {
        icon: Mail,
        title: 'Contact Information',
        paragraphs: [
            'For questions regarding these Terms & Conditions, contact FutureSoft India at mails@futuresoftindia.in, call +91 90450 07799 / +91 70173 41422, or write to us at Roorkee, Haridwar, Uttarakhand, India.',
        ],
    },
];

const TermsPage = () => {
    return (
        <LegalPageLayout
            badgeIcon={FileText}
            badgeLabel="Terms & Guidelines"
            titleStart="Terms &"
            titleHighlight="Conditions"
            subtitle="Please review the terms governing access to the FutureSoft India website, service information, and external links."
            lastUpdated="December 2026"
            sections={termsSections}
            relatedLink={{ to: '/privacy-policy', label: 'Read Privacy Policy' }}
        />
    );
};

export default TermsPage;
