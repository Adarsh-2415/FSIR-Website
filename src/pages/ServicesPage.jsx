import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Page from '../site/Page';
import Cta from '../site/Cta';
import Pixels from '../site/Pixels';
import { glyphs } from '../site/glyphs';
import Words from '../home/Words';

const services = [
    {
        title: "Website Development",
        description: "Stunning, responsive websites that drive engagement and convert visitors.",
        features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Custom CMS"]
    },
    {
        title: "GST Billing Software",
        description: "Comprehensive billing solutions with GST compliance and invoicing.",
        features: ["GST Compliant", "E-Invoicing", "Multi-branch", "Analytics"]
    },
    {
        title: "Transportation Management",
        description: "End-to-end logistics software for fleet tracking and optimization.",
        features: ["GPS Tracking", "Route Planning", "Fuel Management", "Driver App"]
    },
    {
        title: "Web Applications",
        description: "Custom-built web applications for scalable digital platforms.",
        features: ["Scalable Architecture", "Cloud Native", "High Performance", "SaaS Ready"]
    },
    {
        title: "ERP Solution",
        description: "ERP solutions for finance, HR, inventory, and operations management.",
        features: ["Inventory Mgmt", "HR & Payroll", "Finance Module", "Automated Workflows"]
    },
    {
        title: "Business Website",
        description: "Clean, modern business websites for startups and enterprises.",
        features: ["Corporate Identity", "Lead Generation", "CMS Integration", "Mobile Responsive"]
    },
    {
        title: "Customize Software",
        description: "Tailor-made software solutions aligned with unique business needs.",
        features: ["Tailored Logic", "Legacy Integration", "Scalable Code", "Process Automation"]
    },
    {
        title: "Bulk SMS & Email",
        description: "Mass communication solutions for marketing and customer engagement.",
        features: ["Instant Delivery", "API Integration", "Campaign Analytics", "Audience Targeting"]
    },
    {
        title: "Digital Marketing",
        description: "Data-driven marketing campaigns across digital platforms.",
        features: ["SEO & SMO", "PPC Campaigns", "Content Strategy", "Growth Analytics"]
    },
    {
        title: "AI Marketing",
        description: "AI-powered marketing automation, predictive audience targeting, and smarter campaign optimization.",
        features: ["AI Ad Targeting", "Predictive Analytics", "Campaign Automation", "Content Optimization"]
    },
    {
        title: "ISO Certification",
        description: "End-to-end ISO certification consulting services.",
        features: ["Gap Analysis", "Documentation", "Audit Support", "Compliance Check"]
    },
    {
        title: "NABL / NABH",
        description: "Certification support for labs and healthcare organizations.",
        features: ["Lab Accreditation", "Quality Standards", "Staff Training", "Process Optimization"]
    },
    {
        title: "Pathology & Clinical",
        description: "Advanced diagnostic and clinical management software for healthcare.",
        features: ["Lab Reports", "Patient Records", "Doctor Portal", "Smart Billing"]
    },
    {
        title: "School & College ERP",
        description: "Complete academic and administrative management for educational institutes.",
        features: ["Admission Portal", "Fee Mgmt", "Student App", "Online Exams"]
    },
    {
        title: "Hotel & Restaurant",
        description: "POS and management suites for hotels, cafes, and food courts.",
        features: ["Fast Billing", "KOT System", "Room Booking", "Inventory"]
    },
    {
        title: "Gate Pass System",
        description: "Secure digital visitor tracking and gate management solutions.",
        features: ["Visitor Logs", "Digital Pass", "Photo Check", "Entry/Exit Tracking"]
    },
    {
        title: "Event & Conference",
        description: "Feature-rich websites and registration portals for mega events.",
        features: ["Online Reg", "Agenda Display", "Speaker Profiles", "Gallery"]
    },
    {
        title: "App Development",
        description: "Native and cross-platform mobile apps for exceptional user experiences.",
        features: ["Native Performance", "Cross-Platform", "Offline Support", "Push Notifications"]
    }
];

const ServicesPage = () => {
    const [at, setAt] = useState(0);
    const list = useRef(null);
    const jump = useRef(null);

    // the drawing on the left follows the service in the middle of the screen
    useEffect(() => {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAt(Number(e.target.dataset.i)); }), { rootMargin: '-46% 0px -53% 0px' });
        list.current.querySelectorAll('article').forEach((a) => io.observe(a));
        return () => io.disconnect();
    }, []);

    // keep the current name in view in the phone row
    useEffect(() => {
        const row = jump.current, a = row.children[at];
        row.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
    }, [at]);

    return (
        <Page className="p-services">
            <section className="p-head h-wrap" data-r>
                <h1><Words>Expert IT Services</Words></h1>
                <p>Tailored digital solutions to elevate your business operations.</p>
            </section>

            <nav ref={jump} className="p-jump" aria-label="Choose a service">
                {services.map((s, i) => <a key={s.title} href={`#service-${i + 1}`} aria-current={i === at ? 'true' : undefined}>{s.title}</a>)}
            </nav>

            <section className="p-svc h-wrap">
                <div className="p-svc-art"><Pixels art={glyphs[services[at].title]} /></div>
                <div ref={list}>
                    {services.map((s, i) => (
                        <article key={s.title} id={`service-${i + 1}`} data-i={i} className={i === at ? 'now' : undefined}>
                            <Pixels art={glyphs[s.title]} className="small" />
                            <h3>{s.title}</h3>
                            <p>{s.description}</p>
                            <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
                            <Link to="/contact" className="p-link">Get Quote <ArrowUpRight size={20} /></Link>
                        </article>
                    ))}
                </div>
            </section>

            <Cta title="Have a custom requirement?" text="We specialize in building custom software tailored to your specific business needs." label="Discuss Your Project" />
        </Page>
    );
};

export default ServicesPage;
