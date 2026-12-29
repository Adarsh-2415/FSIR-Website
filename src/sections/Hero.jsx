import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import TechGlobe from '../components/TechGlobe';

const MotionDiv = motion.div;

const Hero = () => {
    const containerRef = useRef(null);
    const floatRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Cinematic Entrance Sequence
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.from('.hero-badge', {
                y: -20,
                opacity: 0,
                duration: 1,
                filter: 'blur(10px)'
            })
                .from('.hero-heading-char', {
                    y: 100,
                    opacity: 0,
                    duration: 1.2,
                    stagger: 0.05,
                    rotateX: -45
                }, "-=0.6")
                .from('.hero-content', {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.1
                }, "-=0.8");

            // Ambient Background Pulse
            gsap.to('.bg-pulse', {
                scale: 1.2,
                opacity: 0.3,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const scrollToContent = () => {
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };

    return (
        <section ref={containerRef} className="relative w-full min-h-screen flex items-center bg-deep-950 overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-8">
            {/* Abstract Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="bg-pulse absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[100px]" />
                <div className="bg-pulse absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[120px] delay-1000" />

                {/* Tech Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                {/* Left Content */}
                <div className="max-w-3xl">
                    <div className="hero-badge inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-premium text-accent-cyan text-xs sm:text-sm font-medium mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
                        </span>
                        Transforming Ideas into Reality
                    </div>

                    <h1 className="relative z-20 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-5 sm:mb-6 tracking-tight text-text-main">
                        <div className="flex flex-wrap gap-x-2.5 sm:gap-x-4">
                            <span className="hero-heading-char inline-block">Innovative</span>
                            <span className="hero-heading-char inline-block text-gradient drop-shadow-lg">Digital</span>
                            <span className="hero-heading-char inline-block text-gradient drop-shadow-lg">Solutions</span>
                        </div>
                    </h1>

                    <p className="hero-content text-base sm:text-lg text-text-muted mb-6 sm:mb-8 leading-relaxed max-w-lg">
                        FutureSoft India (FSIR) builds scalable, secure, and future-proof software ecosystems.
                        From Roorkee to global enterprises, we engineer AI-driven digital success.
                    </p>

                    {/* Statistics Section */}
                    <MotionDiv
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-between gap-3 sm:gap-6 mb-8 sm:mb-12 w-full max-w-2xl p-4 sm:p-6 glass-card rounded-2xl border border-white/10 shadow-lg shadow-primary-600/10 backdrop-blur-md"
                    >
                        <div className="flex flex-col items-center">
                            <span className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-blue-500">10+</span>
                            <span className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-wider sm:tracking-widest mt-1.5 sm:mt-2 text-center">Segments<br />Experience</span>
                        </div>
                        <div className="w-px h-12 bg-white/10 hidden sm:block"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-blue-500">15+</span>
                            <span className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-wider sm:tracking-widest mt-1.5 sm:mt-2 text-center">Government<br />Projects</span>
                        </div>
                        <div className="w-px h-12 bg-white/10 hidden sm:block"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-blue-500">200+</span>
                            <span className="text-[10px] sm:text-xs text-text-muted font-bold uppercase tracking-wider sm:tracking-widest mt-1.5 sm:mt-2 text-center">Satisfied<br />Clients</span>
                        </div>
                    </MotionDiv>

                    <div className="hero-content flex flex-wrap gap-4">
                        <Link to="/services" className="group px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-primary-600 text-white text-sm sm:text-base font-bold hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg shadow-primary-600/20 hover:scale-105">
                            Start Your Project
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                    </div>


                </div>

                {/* Right Visuals (Tech Globe Animation) */}
                <div className="flex items-center justify-center w-full h-[300px] sm:h-[420px] md:h-[550px] lg:h-[700px] lg:-translate-y-16" ref={floatRef}>
                    <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-700">
                        <TechGlobe />
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 cursor-pointer animate-float text-gray-500 hover:text-white transition-colors" onClick={scrollToContent}>
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <ChevronDown size={20} />
            </div>
        </section>
    );
};

export default Hero;
