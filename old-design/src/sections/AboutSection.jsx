import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const MotionDiv = motion.div;

const certifications = [
    { name: "ISO 27001", description: "Information Security Management", color: "text-green-500", borderClass: "border-t-green-500" },
    { name: "CMMI Dev / 5", description: "Capability Maturity Model Integration", color: "text-cyan-500", borderClass: "border-t-cyan-500" },
    { name: "CMMI Level 3", description: "Defined Process Maturity", color: "text-blue-500", borderClass: "border-t-blue-500" },
    { name: "ISO 10002", description: "Quality Management - Customer Satisfaction", color: "text-yellow-500", borderClass: "border-t-yellow-500" },
    { name: "ISO 9001", description: "Quality Management System", color: "text-red-500", borderClass: "border-t-red-500" },
    { name: "MSME", description: "Micro, Small and Medium Enterprises", color: "text-orange-500", borderClass: "border-t-orange-500" },
    { name: "GeM", description: "Government e Marketplace", color: "text-indigo-500", borderClass: "border-t-indigo-500" },
];

const AboutSection = () => {
    return (
        <section className="py-16 md:py-24 relative overflow-hidden bg-white">
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    <MotionDiv
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">excellence</span> since 2006</h2>
                        <p className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed">
                            FutureSoft India (FSIR) is a premier software consulting and technology services company based in Roorkee, Uttarakhand. We partner with leading organizations to deliver scalable, secure, and intelligent digital solutions.
                        </p>
                        <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
                            With over 20 years of experience, we have established ourselves as a trusted partner for government, enterprise, and startups alike, driven by our commitment to quality and innovation.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-primary-600" />
                                <span className="text-gray-800 font-medium">Global Delivery Model</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-primary-600" />
                                <span className="text-gray-800 font-medium">Agile Methodology</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-primary-600" />
                                <span className="text-gray-800 font-medium">24/7 Support</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-primary-600" />
                                <span className="text-gray-800 font-medium">Cloud Native</span>
                            </div>
                        </div>

                        <Link to="/about" className="mt-10 inline-block px-8 py-3 rounded-full border border-primary-600 text-primary-600 font-semibold hover:bg-primary-600 hover:text-white transition-all">
                            Learn More
                        </Link>
                    </MotionDiv>

                    <MotionDiv
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-primary-600/5 blur-3xl rounded-full" />
                        <div className="relative z-10 grid grid-cols-1 gap-6">
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 text-gray-900">
                                <Award className="text-primary-600" /> Our Certifications
                            </h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {certifications.map((cert, index) => (
                                    <div
                                        key={index}
                                        className={`p-6 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform bg-white border border-gray-100 shadow-md hover:shadow-xl rounded-xl border-t-4 ${cert.borderClass} ${index === certifications.length - 1 ? 'sm:col-span-2 sm:w-1/2 sm:mx-auto' : ''}`}
                                    >
                                        <div className={`text-3xl font-bold mb-2 ${cert.color}`}>{cert.name}</div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{cert.description}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </MotionDiv>

                </div>
            </div>
        </section>
    );
};


export default AboutSection;
