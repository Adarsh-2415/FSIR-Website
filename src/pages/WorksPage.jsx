import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Page from '../site/Page';
import Cta from '../site/Cta';
import MiniArt from '../site/MiniArt';
import Words from '../home/Words';

const allProjects = [
    {
        title: "Tender Management System",
        client: "IIT Roorkee",
        category: "Web Applications",
        link: "https://mm.iitr.ac.in",
        description: "Automates end-to-end tender lifecycle including uploads, quotations, approvals, PO generation, invoicing, and vendor management."
    },
    {
        title: "ERP for Manufacturers",
        client: "Private Sector",
        category: "ERP & Enterprise Software",
        link: "#",
        description: "Purchase, production, dispatch, store, and planning modules."
    },
    {
        title: "Stationery Management System",
        client: "IIT Roorkee",
        category: "Education & Institute Systems",
        link: "https://mm.iitr.ac.in/stationeryweb",
        description: "Centralized purchase, inventory, issue, and reporting system."
    },
    {
        title: "Bill Management System (BMS)",
        client: "IIT Roorkee",
        category: "Finance & Billing Systems",
        link: "https://bms.iitr.ac.in",
        description: "Vendor billing, payment tracking, and reporting."
    },
    {
        title: "Hospital Management System",
        client: "Prime Hospital / Salar Hospital",
        category: "Healthcare & Hospitality",
        link: "https://primehospital.in",
        description: "Complete hospital workflow including pathology integration (OPD + IPD)."
    },
    {
        title: "Fast Food Management System",
        client: "Food Courts",
        category: "POS & Retail Solutions",
        link: "https://food.fsir.net",
        description: "Mobile-based billing and digital receipt system."
    },
    {
        title: "Resources Allocation Portal (RAP)",
        client: "IIT Roorkee",
        category: "Web Applications",
        link: "https://rap.iitr.ac.in",
        description: "Online resource allocation and approval portal with admin controls and reporting."
    },
    {
        title: "Finance Management System (FMS)",
        client: "IIT Roorkee",
        category: "Finance & Billing Systems",
        link: "https://fms.iitr.ac.in",
        description: "Fund allocation, approvals, allotment letters, and reports."
    },
    {
        title: "Guest House Management System",
        client: "IIT Roorkee",
        category: "ERP & Enterprise Software",
        link: "https://ghbooking.iitr.ac.in",
        description: "Campus-wide booking, billing, and approval system."
    },
    {
        title: "POS Systems",
        client: "Retail & Garments",
        category: "Finance & Billing Systems",
        link: "#",
        description: "Barcode-based fast billing with inventory."
    },
    {
        title: "Pathology Software (PathLite)",
        client: "Healthcare Providers",
        category: "Healthcare & Hospitality",
        link: "#",
        description: "Patient reports, verification, email delivery."
    },
    {
        title: "Restaurant Management Systems",
        client: "Various Restaurants",
        category: "POS & Retail Solutions",
        link: "#",
        description: "Orders, billing, GST, and reporting management."
    },
    {
        title: "Software Requisition Portal (SRP)",
        client: "IIT Roorkee",
        category: "Web Applications",
        link: "https://srp.iitr.ac.in",
        description: "Centralized software requisition and approval system with admin panel and expiry tracking."
    },
    {
        title: "QIP Course Management System",
        client: "IIT Roorkee",
        category: "Education & Institute Systems",
        link: "http://qip.iitr.ac.in:8080/qipwebsite",
        description: "Short-term course registration, attendance, and certificate automation."
    },
    {
        title: "Ultrasonography Software",
        client: "Diagnostic Centers",
        category: "Healthcare & Hospitality",
        link: "#",
        description: "Fast diagnostic report generation."
    },
    {
        title: "Retail POS Clients",
        client: "Small Shops",
        category: "POS & Retail Solutions",
        link: "#",
        description: "Inventory + billing for small shops."
    },
    {
        title: "PARAM Ganga Allocation Portal (HPC)",
        client: "NSM",
        category: "Web Applications",
        link: "#",
        description: "Manages high-performance computing resource allocation under NSM."
    },
    {
        title: "School & College Management Systems",
        client: "Multiple Institutions",
        category: "Education & Institute Systems",
        link: "https://kldavpgcr.ac.in",
        description: "Student registration, fees, attendance, communication for schools and colleges."
    },
    {
        title: "Hotel Management System",
        client: "Hospitality Partners",
        category: "POS & Retail Solutions",
        link: "https://quickreservations.in",
        description: "Hotel and restaurant management including billing and reservations."
    },
    {
        title: "Document Management System (DMS)",
        client: "IIT Roorkee",
        category: "Web Applications",
        link: "https://dms.iitr.ac.in",
        description: "Secure digital document storage with role-based access and sharing."
    },
    {
        title: "Conference Management Portals",
        client: "Multiple Clients",
        category: "Web Applications",
        link: "https://imesd2023.com",
        description: "Dynamic conference websites with form workflows and approvals."
    },
    {
        title: "Transport Management System",
        client: "IIT Roorkee",
        category: "Web Applications",
        link: "https://transport.iitr.ac.in/",
        description: "Online vehicle booking, driver allotment, trip coordination, billing, and payment tracking portal."
    }
];

const categories = [
    "All Projects",
    "Web Applications",
    "ERP & Enterprise Software",
    "Education & Institute Systems",
    "Finance & Billing Systems",
    "Healthcare & Hospitality",
    "POS & Retail Solutions"
];

const tones = ['pale', 'ink', 'peach', 'blue', 'mist', 'orange'];
const tone = (title) => {
    const i = allProjects.findIndex((p) => p.title === title);
    return tones[(i * 2 + Math.floor(i / 3)) % 6];
};
// project sites that were open to visitors when last checked (31 Dec 2026)
const open = ['mm.iitr.ac.in/stationeryweb', 'bms.iitr.ac.in', 'primehospital.in', 'rap.iitr.ac.in', 'fms.iitr.ac.in', 'ghbooking.iitr.ac.in', 'srp.iitr.ac.in', 'kldavpgcr.ac.in', 'dms.iitr.ac.in', 'transport.iitr.ac.in'];
const isOpen = (link) => open.includes(link.replace(/^https?:\/\/|\/$/g, ''));
const reels = [0, 1].map((n) => allProjects.filter((_, i) => i % 2 === n).slice(0, 6));

const Project = ({ title, client, category, description, link }) => {
    const art = useRef(null);
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => e.target.classList.toggle('on', e.isIntersecting));
        io.observe(art.current);
        return () => io.disconnect();
    }, []);
    return (
        <article>
            <div ref={art} className={`p-tile ${tone(title)}`}><MiniArt name={title} /></div>
            <p className="p-meta"><b>{client}</b> <span>{category}</span></p>
            <h3>{title}</h3>
            <p>{description}</p>
            {isOpen(link) && <a className="p-link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title}`}>Visit <ArrowUpRight size={20} /></a>}
        </article>
    );
};

const WorksPage = () => {
    const [active, setActive] = useState('All Projects');
    const [all, setAll] = useState(false);
    const shown = active === 'All Projects' ? allProjects : allProjects.filter((p) => p.category === active);

    return (
        <Page className="p-works">
            <section className="p-wk-hero">
                <div className="h-wrap">
                    <div data-r>
                        <h1><Words>Exceptional Works</Words></h1>
                        <p className="h-badge"><b>PORTFOLIO</b> Recent Deployments</p>
                        <p>A showcase of our most impactful digital solutions delivering real results.</p>
                    </div>
                    <div className="p-reels" aria-hidden="true" data-play>
                        {reels.map((reel, n) => (
                            <div key={n}>{[...reel, ...reel].map((p, i) => <div key={i} className={`p-tile ${tone(p.title)}`}><MiniArt name={p.title} /></div>)}</div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="h-wrap">
                <div className="p-filter" role="group" aria-label="Filter projects">
                    {categories.map((c) => <button key={c} type="button" aria-pressed={c === active} onClick={() => { setActive(c); setAll(false); }}>{c}</button>)}
                </div>
                <div className={all ? 'p-grid' : 'p-grid less'} key={active}>{shown.map((p) => <Project key={p.title} {...p} />)}</div>
                {!all && shown.length > 8 && <button type="button" className="h-btn p-more" onClick={() => setAll(true)}>Show more</button>}
            </section>

            <Cta title="Start Your Next Project" text="Transform your idea into a working reality with our expert team." label="Get in Touch" />
        </Page>
    );
};

export default WorksPage;
