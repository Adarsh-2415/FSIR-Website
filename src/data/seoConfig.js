export const SITE_URL = 'https://fsir.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

const ORGANIZATION_REF = { '@id': `${SITE_URL}/#organization` };
const WEBSITE_REF = { '@id': `${SITE_URL}/#website` };

const makeBreadcrumb = (items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: item.url,
    })),
});

export const routeSeoMap = {
    '/': {
        title: 'FutureSoft India (FSIR) | Software, ERP & AI Solutions in Roorkee',
        description:
            'FutureSoft India (FSIR) is an ISO 27001 & CMMI Level 5 certified software company in Roorkee, India. Custom software, ERP, web/mobile apps & AI marketing since 2006.',
        keywords:
            'FutureSoft India, FSIR, FSIR Roorkee, FutureSoft India Roorkee, software development company Roorkee, software company Uttarakhand, custom software development India, ERP software, web application development, mobile app development, AI marketing, ISO 27001 certified IT company',
        canonical: `${SITE_URL}/`,
        ogType: 'website',
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'WebPage',
                    '@id': `${SITE_URL}/#webpage`,
                    url: `${SITE_URL}/`,
                    name: 'FutureSoft India (FSIR) | Software, ERP & AI Solutions in Roorkee',
                    isPartOf: WEBSITE_REF,
                    about: ORGANIZATION_REF,
                    description:
                        'Custom software, enterprise web portals, ERP systems, mobile apps, and AI marketing solutions by FutureSoft India (FSIR) in Roorkee since 2006.',
                },
                makeBreadcrumb([{ name: 'Home', url: `${SITE_URL}/` }]),
                {
                    '@type': 'FAQPage',
                    mainEntity: [
                        {
                            '@type': 'Question',
                            name: 'What does FSIR stand for?',
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: 'FSIR stands for FutureSoft India, Roorkee — an ISO 27001 and CMMI Level 5 certified software development, ERP, web application, and AI marketing company operating from Roorkee, Uttarakhand since 2006.',
                            },
                        },
                        {
                            '@type': 'Question',
                            name: 'What services does FutureSoft India (FSIR) offer?',
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: 'FutureSoft India (FSIR) offers Website Development, Mobile App Development, Custom Software, ERP Solutions, Digital & AI Marketing, GST Billing Software, Healthcare/Pathology Systems, School & College ERP, and ISO/NABL/NABH consulting.',
                            },
                        },
                        {
                            '@type': 'Question',
                            name: 'Is FutureSoft India (FSIR) certified?',
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: 'Yes. FutureSoft India (FSIR) is ISO 9001, ISO 27001, ISO 10002, and CMMI Level 3 & CMMI Dev/5 certified, and is MSME and GeM registered.',
                            },
                        },
                        {
                            '@type': 'Question',
                            name: 'How can I contact FutureSoft India (FSIR) in Roorkee?',
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: 'You can email mails@futuresoftindia.in or call +91 90450 07799 or +91 70173 41422. FutureSoft India (FSIR) is headquartered in Roorkee, Haridwar, Uttarakhand.',
                            },
                        },
                    ],
                },
            ],
        },
    },
    '/about': {
        title: 'About FutureSoft India (FSIR) | Software Company in Roorkee Since 2006',
        description:
            'Founded in 2006 by Mr. Deepak Mathur in Roorkee, FutureSoft India (FSIR) delivers ISO 9001, ISO 27001 & CMMI Level 5 certified software consulting worldwide.',
        keywords:
            'About FutureSoft India, FSIR Roorkee, Deepak Mathur FutureSoft, Roorkee IT company, ISO 27001 software firm India, CMMI Level 5 software company',
        canonical: `${SITE_URL}/about`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'AboutPage',
                    '@id': `${SITE_URL}/about#webpage`,
                    url: `${SITE_URL}/about`,
                    name: 'About FutureSoft India',
                    isPartOf: WEBSITE_REF,
                    about: ORGANIZATION_REF,
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'About Us', url: `${SITE_URL}/about` },
                ]),
            ],
        },
    },
    '/services': {
        title: 'IT Services | Software, ERP & AI Marketing - FutureSoft India (FSIR)',
        description:
            'Explore 18 IT services from FutureSoft India (FSIR) in Roorkee: Website & Mobile App Development, ERP, GST Billing, Transport, Pathology, School ERP, AI Marketing & ISO consulting.',
        keywords:
            'FSIR Roorkee services, custom software development, web application development, ERP solution, AI marketing, digital marketing, GST billing software, school college ERP, pathology software, ISO certification consulting, app development',
        canonical: `${SITE_URL}/services`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'CollectionPage',
                    '@id': `${SITE_URL}/services#webpage`,
                    url: `${SITE_URL}/services`,
                    name: 'IT Services - FutureSoft India',
                    isPartOf: WEBSITE_REF,
                    mainEntity: {
                        '@type': 'OfferCatalog',
                        name: 'FutureSoft India IT & Software Services',
                        provider: ORGANIZATION_REF,
                        itemListElement: [
                            'Website Development',
                            'GST Billing Software',
                            'Transportation Management',
                            'Web Applications',
                            'ERP Solution',
                            'Business Website',
                            'Customize Software',
                            'Bulk SMS & Email',
                            'Digital Marketing',
                            'AI Marketing',
                            'ISO Certification',
                            'NABL / NABH',
                            'Pathology & Clinical',
                            'School & College ERP',
                            'Hotel & Restaurant',
                            'Gate Pass System',
                            'Event & Conference',
                            'App Development',
                        ].map((serviceName) => ({
                            '@type': 'Offer',
                            itemOffered: {
                                '@type': 'Service',
                                name: serviceName,
                                provider: ORGANIZATION_REF,
                            },
                        })),
                    },
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'Services', url: `${SITE_URL}/services` },
                ]),
            ],
        },
    },
    '/works': {
        title: 'Portfolio & Projects | IIT Roorkee & Enterprise - FutureSoft India (FSIR)',
        description:
            'Explore live software deployments by FutureSoft India (FSIR) in Roorkee including IIT Roorkee portals (Tender, RAP, FMS, BMS, Transport), hospital software, ERP, and POS systems.',
        keywords:
            'FutureSoft India portfolio, FSIR Roorkee projects, IIT Roorkee software projects, Tender Management System, Hospital Management System, ERP projects, POS software India',
        canonical: `${SITE_URL}/works`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'CollectionPage',
                    '@id': `${SITE_URL}/works#webpage`,
                    url: `${SITE_URL}/works`,
                    name: 'Portfolio & Projects - FutureSoft India',
                    isPartOf: WEBSITE_REF,
                    about: ORGANIZATION_REF,
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'Works', url: `${SITE_URL}/works` },
                ]),
            ],
        },
    },
    '/contact': {
        title: 'Contact FutureSoft India (FSIR) | Free Software Quote & Roorkee Office',
        description:
            'Contact FutureSoft India (FSIR) in Roorkee, Haridwar, Uttarakhand. Call +91 90450 07799 or +91 70173 41422, email mails@futuresoftindia.in, or request a free project quote.',
        keywords:
            'contact FutureSoft India, FSIR Roorkee contact, software quote Roorkee, IT consulting Uttarakhand, mails@futuresoftindia.in, +91 90450 07799, +91 70173 41422',
        canonical: `${SITE_URL}/contact`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'ContactPage',
                    '@id': `${SITE_URL}/contact#webpage`,
                    url: `${SITE_URL}/contact`,
                    name: 'Contact FutureSoft India',
                    isPartOf: WEBSITE_REF,
                    mainEntity: ORGANIZATION_REF,
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'Contact', url: `${SITE_URL}/contact` },
                ]),
            ],
        },
    },
    '/privacy-policy': {
        title: 'Privacy Policy | FutureSoft India',
        description:
            'Privacy Policy for FutureSoft India covering contact form data handling, security practices, and user privacy rights.',
        keywords: 'FutureSoft India privacy policy, data protection, ISO 27001 privacy',
        canonical: `${SITE_URL}/privacy-policy`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'WebPage',
                    '@id': `${SITE_URL}/privacy-policy#webpage`,
                    url: `${SITE_URL}/privacy-policy`,
                    name: 'Privacy Policy - FutureSoft India',
                    isPartOf: WEBSITE_REF,
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'Privacy Policy', url: `${SITE_URL}/privacy-policy` },
                ]),
            ],
        },
    },
    '/terms': {
        title: 'Terms & Conditions | FutureSoft India',
        description:
            'Terms and Conditions for accessing the FutureSoft India website, IT service information, and external links.',
        keywords: 'FutureSoft India terms and conditions, service terms',
        canonical: `${SITE_URL}/terms`,
        ogType: 'website',
        robots: 'index, follow',
        jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'WebPage',
                    '@id': `${SITE_URL}/terms#webpage`,
                    url: `${SITE_URL}/terms`,
                    name: 'Terms & Conditions - FutureSoft India',
                    isPartOf: WEBSITE_REF,
                },
                makeBreadcrumb([
                    { name: 'Home', url: `${SITE_URL}/` },
                    { name: 'Terms & Conditions', url: `${SITE_URL}/terms` },
                ]),
            ],
        },
    },
};

export const notFoundSeo = {
    title: 'Page Not Found (404) | FutureSoft India',
    description:
        'The requested page could not be found on FutureSoft India. Visit our Home, Services, Works, or Contact page.',
    keywords: '404, page not found, FutureSoft India',
    canonical: null,
    ogType: 'website',
    robots: 'noindex, nofollow',
    jsonLd: null,
};

export const normalizePathname = (pathname = '/') => {
    if (!pathname || pathname === '/') return '/';
    return pathname.replace(/\/+$/, '') || '/';
};

export const getSeoForPath = (pathname) => {
    const clean = normalizePathname(pathname);
    return routeSeoMap[clean] || notFoundSeo;
};
