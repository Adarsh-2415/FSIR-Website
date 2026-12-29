import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Zap, Heart, Users } from 'lucide-react';

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionH2 = motion.h2;

const AboutPage = () => {
    const values = [
        { icon: <Shield className="w-8 h-8" />, title: "Integrity", description: "Transparency and honesty in every interaction and solution we deliver." },
        { icon: <Zap className="w-8 h-8" />, title: "Innovation", description: "Constantly pushing boundaries to integrate the latest tech into your business." },
        { icon: <Heart className="w-8 h-8" />, title: "Client First", description: "Your success is our primary metric. We grow together with our partners." },
        { icon: <Users className="w-8 h-8" />, title: "Excellence", description: "A commitment to quality that goes beyond just meeting requirements." },
    ];

    return (
        <main className="pt-20 sm:pt-28 bg-gray-50 min-h-screen text-gray-900 transition-colors duration-500 overflow-x-clip">
            {/* Hero Section */}
            <section className="relative py-14 md:py-24 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-blue-100 blur-[120px] rounded-full pointer-events-none opacity-60" />
                <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
                    <MotionDiv
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary-600 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4 block">Our Story & Purpose</span>
                        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold mb-6 md:mb-8 leading-tight text-gray-900">
                            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan">Future</span> <br /> One Line of Code at a Time
                        </h1>
                    </MotionDiv>
                </div>
            </section>

            {/* Our Journey Narrative */}
            <section className="py-14 md:py-24 bg-white transition-colors duration-500 border-y border-gray-100 overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <MotionDiv
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-block p-6 sm:p-10 bg-white rounded-3xl sm:rounded-[2.5rem] border border-blue-100 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] mb-6 sm:mb-8 relative overflow-hidden group hover:scale-105 transition-transform duration-500">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100/50 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                                <span className="relative text-5xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">20+</span>
                                <p className="relative text-gray-700 mt-2 text-base sm:text-lg font-bold tracking-tight">Years of Experience</p>
                            </div>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-900">A Legacy of <span className="text-primary-600">Digital Transformation</span></h2>
                            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-5 sm:mb-6">
                                Founded in 2006 in Roorkee, Uttarakhand, FutureSoft India (FSIR) started with a simple vision: to bridge the gap between complex business challenges and elegant technology solutions. What began as a boutique consultancy has grown into a trusted powerhouse of innovation.
                            </p>
                            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                                Today, we serve as a strategic technology partner to Fortune 500 companies, governments, and disruptive startups across four continents. Our journey is defined not by the time we've spent, but by the impact we've created for our clients.
                            </p>
                        </MotionDiv>

                        <MotionDiv
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="aspect-auto sm:aspect-square bg-white shadow-xl rounded-2xl rotate-0 sm:rotate-3 transform border border-gray-100 flex flex-col items-center justify-center p-7 sm:p-12 text-center relative z-10">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary-600 rounded-full flex items-center justify-center mb-5 sm:mb-6 shadow-lg shadow-blue-200">
                                    <Users size={36} className="text-white" />
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">Our People</h3>
                                <p className="text-gray-600 text-sm sm:text-base">Our greatest asset isn't our servers or scales—it's the 200+ brilliant minds working together to solve your hardest problems.</p>
                            </div>
                            <div className="hidden sm:block absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-cyan-400 rounded-tr-3xl opacity-50" />
                            <div className="hidden sm:block absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-cyan-400 rounded-bl-3xl opacity-50" />
                        </MotionDiv>
                    </div>
                </div>
            </section>

            {/* Core Values Grid */}
            <section className="py-14 md:py-24 relative overflow-hidden">
                {/* Background Decoration for Glass Effect */}
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl -z-10" />

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center mb-10 md:mb-16 px-2 sm:px-4">
                        <MotionSpan
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary-600 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 block"
                        >
                            What Drives Us
                        </MotionSpan>
                        <MotionH2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 text-gray-900 tracking-tight"
                        >
                            Our Core Values
                        </MotionH2>
                        <MotionDiv
                            initial={{ width: 0 }}
                            whileInView={{ width: 80 }}
                            viewport={{ once: true }}
                            className="h-1.5 bg-gradient-to-r from-primary-600 to-accent-cyan mx-auto rounded-full"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {values.map((v, i) => (
                            <MotionDiv
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                                className="group relative bg-white/80 backdrop-blur-sm border border-white/60 p-6 sm:p-8 rounded-2xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:bg-white hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.1)] transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

                                <div className="relative z-10 w-14 h-14 bg-blue-50/80 rounded-2xl flex items-center justify-center mb-6 text-gray-600 group-hover:text-primary-600 group-hover:bg-primary-50 transition-colors duration-300">
                                    {v.icon}
                                </div>

                                <h4 className="relative z-10 text-xl font-bold mb-3 text-gray-900 group-hover:text-primary-700 transition-colors">{v.title}</h4>
                                <p className="relative z-10 text-gray-600 text-sm leading-relaxed group-hover:text-gray-700">{v.description}</p>
                            </MotionDiv>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="pt-14 pb-20 md:pt-24 md:pb-36 relative overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="grid md:grid-cols-2 gap-6 md:gap-10">
                        {/* Mission */}
                        <MotionDiv
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="group relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-blue-50/90 to-white/60 backdrop-blur-md border border-blue-100 p-7 sm:p-12 hover:shadow-[0_20px_50px_-12px_rgba(37,99,235,0.15)] hover:scale-[1.01] transition-all duration-500"
                        >
                            {/* Decorative Background Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-100/30 rounded-full blur-2xl -ml-20 -mb-20 transition-transform duration-700 group-hover:scale-110" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl shadow-sm border border-blue-50 flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-300">
                                    <Target className="w-7 h-7 sm:w-8 sm:h-8 text-primary-600" />
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 sm:mb-6 text-gray-900">Our Mission</h3>
                                <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-medium">
                                    To empower businesses through intelligent technology solutions that drive efficiency, growth, and long-term sustainability. We aim to be the catalyst for our clients' digital evolution.
                                </p>
                            </div>
                        </MotionDiv>

                        {/* Vision */}
                        <MotionDiv
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="group relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-cyan-50/90 to-white/60 backdrop-blur-md border border-cyan-100 p-7 sm:p-12 hover:shadow-[0_20px_50px_-12px_rgba(6,182,212,0.15)] hover:scale-[1.01] transition-all duration-500"
                        >
                            {/* Decorative Background Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-100/40 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-100/30 rounded-full blur-2xl -ml-20 -mb-20 transition-transform duration-700 group-hover:scale-110" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl shadow-sm border border-cyan-50 flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-300">
                                    <Eye className="w-7 h-7 sm:w-8 sm:h-8 text-accent-cyan" />
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 sm:mb-6 text-gray-900">Our Vision</h3>
                                <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-medium">
                                    To become the world's most trusted partner in digital innovation, recognized for our craft, our culture, and our unwavering commitment to human-centric technology.
                                </p>
                            </div>
                        </MotionDiv>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
