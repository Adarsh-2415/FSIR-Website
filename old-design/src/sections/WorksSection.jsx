import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionDiv = motion.div;
const MotionH2 = motion.h2;
const MotionP = motion.p;
const MotionImg = motion.img;
import tenderImg from '../assets/works/tender.webp';
import rapImg from '../assets/works/rap.webp';
import ghImg from '../assets/works/guesthouse.webp';
import transportImg from '../assets/works/transport.webp';

const projects = [
    {
        title: "Tender Management System",
        category: "Enterprise Management System",
        client: "IIT Roorkee",
        image: tenderImg,
        link: "http://mm.iitr.ac.in",
        description: "An enterprise-grade tender automation system managing the complete procurement lifecycle — from tender publishing to vendor evaluation."
    },
    {
        title: "Resources Allocation Portal",
        category: "Institutional Web Application",
        client: "ICC, IIT Roorkee",
        image: rapImg,
        link: "https://rap.iitr.ac.in",
        description: "Centralized platform enabling requisition requests, multi-level approvals, and automated allotments for institutional resources."
    },
    {
        title: "Guest House Management",
        category: "Hospitality System",
        client: "IIT Roorkee",
        image: ghImg,
        link: "http://ghbooking.iitr.ac.in",
        description: "Comprehensive booking system handling reservations, availability checks, check-in/out workflows, and billing."
    },
    {
        title: "Transport Management System",
        category: "Institutional Operations",
        client: "IIT Roorkee",
        image: transportImg,
        link: "http://transport.iitr.ac.in",
        description: "Operational platform covering vehicle booking requests, driver allotment, trip coordination, and fleet tracking."
    }
];

const WorksSection = () => {
    return (
        <section className="py-14 md:py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 px-1 sm:px-2">
                    <div className="text-left">
                        <MotionH2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
                        >
                            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">Works</span>
                        </MotionH2>
                        <MotionP
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg max-w-xl font-medium"
                        >
                            Delivering enterprise-scale digital solutions.
                        </MotionP>
                    </div>


                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto">
                    {projects.map((project, index) => (
                        <MotionDiv
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[16/9] min-h-[230px] shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
                        >
                            {/* Project Image */}
                            <MotionImg
                                src={project.image}
                                alt={`${project.title} - ${project.client}`}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-85 md:opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                            {/* Content */}
                            <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end">
                                <MotionDiv
                                    className="transform md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-500 ease-out"
                                >
                                    <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
                                        <div className="h-0.5 w-6 bg-accent-cyan" />
                                        <span className="text-accent-cyan text-[11px] sm:text-xs font-bold uppercase tracking-widest">{project.category}</span>
                                    </div>

                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5 sm:mb-2 leading-tight">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-200 md:text-gray-300 text-xs sm:text-sm leading-relaxed max-w-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 delay-75 line-clamp-2">
                                        {project.description}
                                    </p>
                                </MotionDiv>
                            </div>
                        </MotionDiv>
                    ))}
                </div>

                <div className="text-center mt-10 md:mt-16">
                    <MotionDiv
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                    >
                        <Link
                            to="/works"
                            className="inline-block px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-primary-600 text-white font-bold text-base sm:text-lg shadow-xl shadow-primary-600/20 hover:shadow-primary-600/30 transition-all hover:bg-primary-700"
                        >
                            Explore Full Portfolio
                        </Link>
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
};

export default WorksSection;
