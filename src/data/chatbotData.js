
export const knowledgeBase = [
    // --- SPECIFIC SERVICES (Priority High) ---
    {
        keywords: ['web', 'website', 'portal', 'development', 'design', 'custom software'],
        answer: "We build stunning, high-performance websites and web applications. From corporate sites to complex portals, we ensure responsive design and SEO optimization."
    },
    {
        keywords: ['app', 'mobile', 'android', 'ios', 'flutter', 'react native', 'iphone', 'tablet'],
        answer: "We develop native and cross-platform mobile apps for iOS and Android using technologies like React Native and Flutter to ensure a seamless user experience."
    },
    {
        keywords: ['erp', 'enterprise', 'resource', 'planning', 'business software'],
        answer: "Our ERP solutions help streamline your business operations, including HR, Finance, Inventory, and CRM modules tailored to your needs."
    },
    {
        keywords: ['ai marketing', 'ai ads', 'marketing automation', 'predictive', 'ai'],
        answer: "Our AI Marketing services leverage artificial intelligence for predictive audience targeting, automated ad optimization, lead scoring, and high-converting content personalization."
    },
    {
        keywords: ['marketing', 'digital', 'seo', 'smo', 'social', 'promotion'],
        answer: "Our Digital Marketing services include SEO, Social Media Optimization, PPC campaigns, and content strategy to boost your online presence and lead generation."
    },
    {
        keywords: ['pathology', 'lab', 'lis', 'clinical', 'hospital', 'diagnostic'],
        answer: "We offer advanced Pathology & Clinical Management software featuring lab reporting, patient history, and billing integration."
    },
    {
        keywords: ['school', 'college', 'education', 'student', 'academic', 'institute'],
        answer: "Our Education ERP manages everything for schools and colleges: Admission portals, Fee management, Student apps, and Online exams."
    },
    {
        keywords: ['hotel', 'restaurant', 'pos', 'food', 'cafe', 'booking'],
        answer: "We provide comprehensive POS and management software for hotels and restaurants, including table booking, KOT management, and inventory tracking."
    },
    {
        keywords: ['gate', 'visitor', 'pass', 'security', 'entry', 'access'],
        answer: "Our Gate Pass System ensures secure digital visitor tracking with features like photo capture, digital passes, and entry/exit logs."
    },
    {
        keywords: ['certification', 'iso', 'cmmi', 'accreditation', 'quality'],
        answer: "We are proud to be ISO 9001 (Quality Management), ISO 27001 (Info Security), and CMMI Level 3 & 5 certified. We are also MSME and GeM registered."
    },

    // --- GENERIC SERVICES (Fallback) ---
    {
        keywords: ['service', 'offer', 'do for me', 'capabilities', 'work', 'solutions'],
        answer: "We offer a wide range of IT services including: Website Development, Mobile Apps, ERP Solutions, Digital & AI Marketing, and Custom Software Development. What specific service are you interested in?"
    },

    // --- CONTACT & COST (High Priority Actions) ---
    {
        keywords: ['contact', 'reach', 'email', 'phone', 'call', 'number', 'address', 'location', 'office'],
        answer: "You can reach us at: <br/>Email: mails@futuresoftindia.in <br/>Phone: +91 90450 07799, +91 70173 41422 <br/>Address: Roorkee, Haridwar, Uttarakhand. <br/><a href='/contact' class='text-primary-600 underline'>Visit Contact Page</a>"
    },
    {
        keywords: ['quote', 'price', 'cost', 'pricing', 'rate', 'charges'],
        answer: "Pricing depends on the specific project requirements. Please <a href='/contact' class='text-primary-600 underline'>contact us</a> for a free consultation and quote."
    },
    {
        keywords: ['support', 'help', 'issue', 'problem', 'error'],
        answer: "For support, please email our helpdesk at mails@futuresoftindia.in or call our main line. We are here to help!"
    },

    // --- COMPANY INFO ---
    {
        keywords: ['about', 'who are you', 'company', 'futuresoft', 'profile', 'story'],
        answer: "FutureSoft India is a premier global software consulting and technology services company founded in 2006. We partner with Fortune 500 companies, governments, and startups to deliver scalable digital solutions."
    },
    {
        keywords: ['experience', 'years', 'old', 'founded', 'history'],
        answer: "We have over 18 years of experience (since 2006) in the industry, serving clients across four continents."
    },

    // --- GREETINGS (Low Priority) ---
    {
        keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'],
        answer: "Hello! Welcome to FutureSoft India. How can I help you today? You can ask me about our services, products, or contact details."
    },
    {
        keywords: ['bye', 'goodbye', 'see you', 'later'],
        answer: "Goodbye! Have a great day. Feel free to chat anytime if you have more questions."
    },
    {
        keywords: ['thank', 'thanks', 'cool', 'great', 'awesome'],
        answer: "You're welcome! Let me know if you need anything else."
    }
];

export const faqList = [
    {
        question: "🛠️ What services do you offer?",
        answer: "We offer a wide range of IT services including Website Development, Mobile Apps, ERP Solutions, Digital & AI Marketing, and Custom Software Development."
    },
    {
        question: "📞 How can I contact you?",
        answer: "You can email us at mails@futuresoftindia.in or call +91 90450 07799 / +91 70173 41422. We are based in Roorkee, Haridwar, Uttarakhand."
    },
    {
        question: "💻 Do you build custom software?",
        answer: "Yes! We specialize in building custom software solutions tailored to your unique business requirements, ensuring scalability and performance."
    },
    {
        question: "🏢 Tell me about ERP Solutions.",
        answer: "Our ERP solutions streamline business operations with modules for HR, Finance, Inventory, and CRM, tailored specifically to your industry needs."
    },
    {
        question: "🏥 Do you have Healthcare / Lab software?",
        answer: "Yes, our Pathology & Clinical Management software handles lab reporting, patient history, and billing integration for healthcare providers."
    },
    {
        question: "🏆 Are you certified?",
        answer: "Yes, FutureSoft is ISO 9001, ISO 27001, and CMMI Level 3 & 5 certified. We are also MSME and GeM registered."
    },
    {
        question: "💲 How much does a project cost?",
        answer: "Pricing depends on your specific requirements. Please contact us for a free consultation and a detailed quote."
    }
];

export const defaultResponse = "I'm not sure I understand. Could you rephrase that? You can ask about our 'Services', 'Contact' details, or 'Company' profile.";
