import React, { useState } from 'react';
import { motion, LayoutGroup, AnimatePresence } from 'framer-motion';
import { ExternalLink, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
import dashboardImg from '../assets/works/dashboard.webp';
import healthcareImg from '../assets/works/healthcare.webp';
import tenderImg from '../assets/works/tender.webp';
import rapImg from '../assets/works/rap.webp';
import ghImg from '../assets/works/guesthouse.webp';
import transportImg from '../assets/works/transport.webp';
import financeNewImg from '../assets/works/finance.webp';
import retailPosImg from '../assets/works/retail_pos.webp';

// Import images or use placeholders mapped to categories
const getProjectImage = (category) => {
    switch (category) {
        case 'Web Applications': return rapImg;
        case 'ERP & Enterprise Software': return tenderImg;
        case 'Education & Institute Systems': return ghImg;
        case 'Institutional Operations': return transportImg;
        case 'Finance & Billing Systems': return financeNewImg;
        case 'Healthcare & Hospitality': return healthcareImg;
        case 'POS & Retail Solutions': return retailPosImg;
        default: return dashboardImg;
    }
};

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
        image: transportImg,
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

const ProjectCard = ({ title, category, description, client, image }) => (
    <MotionDiv
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
        <div className="h-44 sm:h-48 overflow-hidden relative">
            <img
                src={image || getProjectImage(category)}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />

            {/* Category Tag Overlay */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className="bg-white/95 backdrop-blur text-blue-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-white/20">
                    {category}
                </span>
            </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col flex-grow">
            <div className="mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{client}</span>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight group-hover:text-primary-600 transition-colors mt-1">
                    {title}
                </h3>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-4 sm:mb-6 flex-grow">
                {description}
            </p>
        </div>
    </MotionDiv>
);

const FilterBar = ({ activeCategory, setActiveCategory }) => (
    <div className="flex justify-center mb-8 sm:mb-12">
        <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2 bg-gray-900 p-1.5 sm:p-2 rounded-2xl sm:rounded-[2rem] shadow-[0_20px_40px_-5px_rgba(0,0,0,0.2),0_8px_10px_-6px_rgba(0,0,0,0.1)] border border-gray-800 max-w-full"
        >
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 z-10 ${activeCategory === cat
                        ? 'text-white font-semibold'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800 hover:-translate-y-px'
                        }`}
                >
                    {activeCategory === cat && (
                        <MotionDiv
                            layoutId="activeFilter"
                            className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full shadow-[0_8px_20px_rgba(37,99,235,0.35)]"
                            animate={{ opacity: [1, 0.85, 1] }}
                            transition={{
                                opacity: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                                layout: { type: "spring", stiffness: 300, damping: 30 }
                            }}
                            style={{ zIndex: -1 }}
                        />
                    )}
                    <span className="relative z-10">{cat}</span>
                </button>
            ))}
        </MotionDiv>
    </div>
);

const WorksPage = () => {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    const filteredProjects = activeCategory === "All Projects"
        ? allProjects
        : allProjects.filter(project => project.category === activeCategory);

    return (
        <main className="bg-gradient-to-b from-white via-white to-slate-50 min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-32 overflow-x-clip">
            {/* Header */}
            <section className="container mx-auto px-4 sm:px-6 mb-8 sm:mb-12 text-center">
                <div className="inline-flex items-center justify-center p-1.5 mb-5 sm:mb-6 rounded-full bg-white border border-gray-200 shadow-sm">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 flex items-center gap-1.5">
                        <Zap size={12} className="fill-blue-700" /> PORTFOLIO
                    </span>
                    <span className="pl-3 pr-4 text-xs sm:text-sm font-medium text-gray-900">
                        Recent Deployments
                    </span>
                </div>

                <MotionH1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight"
                >
                    Exceptional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Works</span>
                </MotionH1>
                <MotionP
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-gray-900 max-w-2xl mx-auto font-medium text-base sm:text-lg leading-relaxed"
                >
                    A showcase of our most impactful digital solutions delivering real results.
                </MotionP>
            </section>

            {/* Filter */}
            <section className="container mx-auto px-4 sm:px-6">
                <FilterBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            </section>

            {/* Projects Grid */}
            <section className="container mx-auto px-4 sm:px-6 mb-16 sm:mb-24">
                <LayoutGroup>
                    <MotionDiv
                        layout
                        className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 max-w-7xl mx-auto"
                    >
                        <AnimatePresence mode='popLayout'>
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.title} {...project} />
                            ))}
                        </AnimatePresence>
                    </MotionDiv>
                </LayoutGroup>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-gray-400">
                        <p>No projects found in this category.</p>
                    </div>
                )}
            </section>

            {/* Footer CTA */}
            <section className="container mx-auto px-4 sm:px-6">
                <div className="bg-gray-900 rounded-2xl sm:rounded-3xl p-7 sm:p-12 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Start Your Next Project</h2>
                        <p className="text-gray-400 mb-6 sm:mb-8 max-w-lg mx-auto text-sm sm:text-base">
                            Transform your idea into a working reality with our expert team.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-gray-900 font-bold hover:bg-gray-100 transition-colors"
                        >
                            Get in Touch <ExternalLink size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default WorksPage;
