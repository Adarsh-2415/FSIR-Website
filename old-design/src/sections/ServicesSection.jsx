import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Globe, Smartphone, Layers, TrendingUp, Monitor, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const services = [
    {
        Icon: Code,
        color: "text-blue-500",
        bgColor: "bg-blue-500",
        ringColor: "group-hover:ring-blue-100",
        title: "Custom Software Development",
        description: "Tailor-made software solutions designed to address your specific business challenges and goals."
    },
    {
        Icon: Globe,
        color: "text-cyan-500",
        bgColor: "bg-cyan-500",
        ringColor: "group-hover:ring-cyan-100",
        title: "Web Applications",
        description: "Scalable, secure, and high-performance web applications built for modern businesses."
    },
    {
        Icon: Smartphone,
        color: "text-purple-500",
        bgColor: "bg-purple-500",
        ringColor: "group-hover:ring-purple-100",
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications that deliver engaging user experiences."
    },
    {
        Icon: Layers,
        color: "text-indigo-500",
        bgColor: "bg-indigo-500",
        ringColor: "group-hover:ring-indigo-100",
        title: "ERP Solution",
        description: "Integrated ERP systems to streamline operations, data, and workflows."
    },
    {
        Icon: TrendingUp,
        color: "text-sky-500",
        bgColor: "bg-sky-500",
        ringColor: "group-hover:ring-sky-100",
        title: "Digital Marketing",
        description: "ROI-driven digital marketing strategies for brand growth and lead generation."
    },
    {
        Icon: Monitor,
        color: "text-teal-500",
        bgColor: "bg-teal-500",
        ringColor: "group-hover:ring-teal-100",
        title: "Business Website",
        description: "Professional, responsive business websites designed to convert visitors into clients."
    }
];

const ServicesSection = () => {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden bg-white">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-cyan/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 text-gray-900 tracking-tight">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">Services</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        Comprehensive technology solutions engineered to drive your business forward in the digital age.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {services.map((service, index) => (
                        <MotionDiv
                            key={index}
                            className="group relative p-6 sm:p-8 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 hover:border-gray-900"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="mb-6 inline-block relative">
                                {/* Dynamic colored glow */}
                                <div className={`absolute inset-0 ${service.bgColor} opacity-0 group-hover:opacity-20 blur-2xl rounded-full transition-all duration-500 scale-150`} />

                                {/* Icon Container */}
                                <div className={`relative p-5 rounded-2xl bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-sm group-hover:shadow-lg ring-1 ring-transparent ${service.ringColor}`}>
                                    <service.Icon
                                        size={32}
                                        className={`${service.color} transition-transform duration-300 group-hover:scale-110`}
                                        strokeWidth={1.5}
                                    />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed group-hover:text-gray-900 transition-colors">
                                {service.description}
                            </p>
                        </MotionDiv>
                    ))}
                </div>

                <div className="text-center mt-12 md:mt-16">
                    <MotionDiv
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                    >
                        <Link
                            to="/services"
                            className="group inline-flex items-center gap-2 px-7 sm:px-10 py-3.5 sm:py-4 rounded-full bg-primary-600 text-white font-bold text-base sm:text-lg shadow-xl shadow-primary-600/20 hover:shadow-primary-600/30 transition-all hover:bg-primary-700"
                        >
                            Explore More Services
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
