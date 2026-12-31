import React from 'react';
import { Zap, Shield, TrendingUp, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const reasons = [
    {
        icon: <Zap size={40} className="text-yellow-400" />,
        title: "Speed & Performance",
        description: "Lightning-fast load times and optimized performance for seamless user experiences."
    },
    {
        icon: <Shield size={40} className="text-green-400" />,
        title: "Security & Compliance",
        description: "Enterprise-grade security adhering to ISO 27001 standards to protect your data."
    },
    {
        icon: <TrendingUp size={40} className="text-blue-400" />,
        title: "Scalability & Growth",
        description: "Architecture designed to scale with your business, handling millions of users."
    },
    {
        icon: <Cpu size={40} className="text-purple-400" />,
        title: "Modern Tech Stack",
        description: "Built with the latest technologies like React, Next.js, and AI-driven solutions."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-deep-950 to-black relative overflow-hidden rounded-t-3xl mt-[-20px] z-20">
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 text-white">
                        Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-blue-500">FutureSoft India</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
                        We don't just build software; we engineer digital excellence that scales with your ambition.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {reasons.map((item, index) => (
                        <MotionDiv
                            key={index}
                            className="group relative p-6 sm:p-8 rounded-3xl bg-deep-900/30 border border-white/5 hover:border-accent-cyan/30 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.3)] hover:-translate-y-2"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="mb-6 inline-block p-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                {item.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-accent-cyan transition-colors duration-300">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                                {item.description}
                            </p>

                            {/* Decorative Corner */}
                            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/10 group-hover:bg-accent-cyan/50 transition-colors duration-500" />
                        </MotionDiv>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
