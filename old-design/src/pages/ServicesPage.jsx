import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, FileText, Truck, LayoutGrid, Layers, Monitor, Cpu, MessageSquare, TrendingUp, Sparkles, Award, ShieldCheck, Check, ArrowRight, Stethoscope, GraduationCap, Utensils, Ticket, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;

const ServiceCard = ({ icon, title, description, features, gradient, delay }) => {
    const IconComponent = icon;
    return (
        <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="group relative bg-deep-900 p-6 rounded-2xl border border-gray-800 shadow-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
        >
            {/* Hover Gradient Textures */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${gradient} opacity-5 blur-3xl group-hover:opacity-20 transition-opacity`} />

            <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 text-white shadow-md group-hover:scale-110 transition-transform`}>
                    <IconComponent size={24} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors">{title}</h3>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                    {description}
                </p>

                <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                            <Check className="text-primary-600 shrink-0" size={14} />
                            {feature}
                        </div>
                    ))}
                </div>

                <Link to="/contact" className="inline-flex items-center gap-2 text-sm text-primary-600 font-semibold hover:text-primary-800 transition-colors">
                    Get Quote <ArrowRight size={16} />
                </Link>
            </div>
        </MotionDiv>
    );
};

const ServicesPage = () => {
    const services = [
        {
            icon: Globe,
            title: "Website Development",
            description: "Stunning, responsive websites that drive engagement and convert visitors.",
            features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Custom CMS"],
            gradient: "from-blue-500 to-cyan-400"
        },
        {
            icon: FileText,
            title: "GST Billing Software",
            description: "Comprehensive billing solutions with GST compliance and invoicing.",
            features: ["GST Compliant", "E-Invoicing", "Multi-branch", "Analytics"],
            gradient: "from-green-500 to-emerald-400"
        },
        {
            icon: Truck,
            title: "Transportation Management",
            description: "End-to-end logistics software for fleet tracking and optimization.",
            features: ["GPS Tracking", "Route Planning", "Fuel Management", "Driver App"],
            gradient: "from-orange-500 to-amber-400"
        },
        {
            icon: LayoutGrid,
            title: "Web Applications",
            description: "Custom-built web applications for scalable digital platforms.",
            features: ["Scalable Architecture", "Cloud Native", "High Performance", "SaaS Ready"],
            gradient: "from-indigo-500 to-blue-500"
        },
        {
            icon: Layers,
            title: "ERP Solution",
            description: "ERP solutions for finance, HR, inventory, and operations management.",
            features: ["Inventory Mgmt", "HR & Payroll", "Finance Module", "Automated Workflows"],
            gradient: "from-violet-600 to-indigo-500"
        },
        {
            icon: Monitor,
            title: "Business Website",
            description: "Clean, modern business websites for startups and enterprises.",
            features: ["Corporate Identity", "Lead Generation", "CMS Integration", "Mobile Responsive"],
            gradient: "from-cyan-500 to-teal-400"
        },
        {
            icon: Cpu,
            title: "Customize Software",
            description: "Tailor-made software solutions aligned with unique business needs.",
            features: ["Tailored Logic", "Legacy Integration", "Scalable Code", "Process Automation"],
            gradient: "from-pink-500 to-rose-500"
        },
        {
            icon: MessageSquare,
            title: "Bulk SMS & Email",
            description: "Mass communication solutions for marketing and customer engagement.",
            features: ["Instant Delivery", "API Integration", "Campaign Analytics", "Audience Targeting"],
            gradient: "from-yellow-400 to-orange-500"
        },
        {
            icon: TrendingUp,
            title: "Digital Marketing",
            description: "Data-driven marketing campaigns across digital platforms.",
            features: ["SEO & SMO", "PPC Campaigns", "Content Strategy", "Growth Analytics"],
            gradient: "from-sky-500 to-blue-600"
        },
        {
            icon: Sparkles,
            title: "AI Marketing",
            description: "AI-powered marketing automation, predictive audience targeting, and smarter campaign optimization.",
            features: ["AI Ad Targeting", "Predictive Analytics", "Campaign Automation", "Content Optimization"],
            gradient: "from-fuchsia-500 to-cyan-400"
        },
        {
            icon: Award,
            title: "ISO Certification",
            description: "End-to-end ISO certification consulting services.",
            features: ["Gap Analysis", "Documentation", "Audit Support", "Compliance Check"],
            gradient: "from-amber-400 to-yellow-600"
        },
        {
            icon: ShieldCheck,
            title: "NABL / NABH",
            description: "Certification support for labs and healthcare organizations.",
            features: ["Lab Accreditation", "Quality Standards", "Staff Training", "Process Optimization"],
            gradient: "from-emerald-600 to-green-600"
        },
        {
            icon: Stethoscope,
            title: "Pathology & Clinical",
            description: "Advanced diagnostic and clinical management software for healthcare.",
            features: ["Lab Reports", "Patient Records", "Doctor Portal", "Smart Billing"],
            gradient: "from-teal-500 to-emerald-400"
        },
        {
            icon: GraduationCap,
            title: "School & College ERP",
            description: "Complete academic and administrative management for educational institutes.",
            features: ["Admission Portal", "Fee Mgmt", "Student App", "Online Exams"],
            gradient: "from-blue-600 to-indigo-500"
        },
        {
            icon: Utensils,
            title: "Hotel & Restaurant",
            description: "POS and management suites for hotels, cafes, and food courts.",
            features: ["Fast Billing", "KOT System", "Room Booking", "Inventory"],
            gradient: "from-red-500 to-orange-500"
        },
        {
            icon: Ticket,
            title: "Gate Pass System",
            description: "Secure digital visitor tracking and gate management solutions.",
            features: ["Visitor Logs", "Digital Pass", "Photo Check", "Entry/Exit Tracking"],
            gradient: "from-slate-600 to-slate-800"
        },
        {
            icon: Calendar,
            title: "Event & Conference",
            description: "Feature-rich websites and registration portals for mega events.",
            features: ["Online Reg", "Agenda Display", "Speaker Profiles", "Gallery"],
            gradient: "from-pink-500 to-rose-500"
        },
        {
            icon: Smartphone,
            title: "App Development",
            description: "Native and cross-platform mobile apps for exceptional user experiences.",
            features: ["Native Performance", "Cross-Platform", "Offline Support", "Push Notifications"],
            gradient: "from-purple-500 to-pink-500"
        }
    ];

    return (
        <main className="bg-white min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20 transition-colors duration-500 overflow-x-clip">
            {/* Minimal Header */}
            <section className="container mx-auto px-4 sm:px-6 mb-10 sm:mb-16 text-center">
                <MotionH1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
                >
                    Expert <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">IT Services</span>
                </MotionH1>
                <p className="text-gray-600 max-w-2xl mx-auto font-medium text-base sm:text-lg">
                    Tailored digital solutions to elevate your business operations.
                </p>
            </section>

            {/* Compact Grid */}
            <section className="container mx-auto px-4 sm:px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-7xl mx-auto mt-6 sm:mt-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} delay={index * 0.1} />
                    ))}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="container mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
                <div className="bg-deep-900 border border-gray-800 rounded-2xl sm:rounded-3xl p-7 sm:p-8 md:p-12 text-center relative overflow-hidden transition-colors shadow-2xl">
                    <div className="relative z-10 text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Have a custom requirement?</h2>
                        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                            We specialize in building custom software tailored to your specific business needs.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-block px-8 py-3 rounded-full bg-primary-600 text-white font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20"
                        >
                            Discuss Your Project
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServicesPage;
