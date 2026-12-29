import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const testimonials = [
    {
        id: 3,
        client: "Mr. Abhishek Kumar Srivastav, Material Management Department, IIT Roorkee",
        service: "Custom ERP Software & Web Development",
        content: "Working with Futuresoft India, Roorkee has been a transformative experience for the Material Management Department at IIT Roorkee. We required a highly sophisticated and secure software solution to handle complex procurement, inventory tracking, and departmental workflows, and Futuresoft delivered beyond our expectations. Their team demonstrated a profound understanding of institutional requirements, ensuring the software is both robust and user-friendly. The integration of our custom portal has brought unprecedented transparency and efficiency to our management processes. Futuresoft India stands out for their technical prowess, timely delivery, and exceptional post-deployment support. It is rare to find a local partner in Roorkee capable of meeting the rigorous standards of an Institute of National Importance like IIT Roorkee. We are extremely satisfied with their performance!",
        rating: 5,
    },
    {
        id: 2,
        client: "Dr. Praveen Salar, Salar Hospital",
        service: "Website Design & Custom Healthcare Software",
        content: "As a healthcare provider, managing patient records and hospital operations with precision is our top priority. We partnered with Futuresoft India, Roorkee for our website and custom software development, and the results have been outstanding. The team at Futuresoft deeply understood the unique requirements of Salar Hospital. They delivered a highly professional website and a robust software solution that has simplified our appointment scheduling, patient management, and daily workflows. Their technical expertise, coupled with their ability to provide local, hands-on support in Roorkee, made the entire process seamless. We highly recommend Futuresoft India to any professional or organization looking for reliable, high-quality IT solutions. They are a dedicated team that delivers exactly what they promise!",
        rating: 5,
    },
    {
        id: 1,
        client: "RAA Agarwal & Associates",
        service: "Website & Custom Software Development",
        content: "We are extremely pleased with the digital transformation journey we’ve experienced with Futuresoft India, Roorkee. As a firm that values precision and reliability, finding a partner that could mirror those values in technology was critical. Futuresoft India didn't just build us a website; they developed a robust, user-centric software solution that has significantly streamlined our internal operations and client management processes. Their team demonstrated exceptional technical expertise, a deep understanding of our professional requirements, and an unwavering commitment to deadlines. The seamless integration of our custom software has improved our efficiency tenfold. If you are looking for a development team that combines innovation with a professional, client-first approach, we highly recommend Futuresoft India. They are truly the best in the business!",
        rating: 5,
    },

];

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextTestimonial = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, []);

    const prevTestimonial = () => {
        setDirection(-1);
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextTestimonial();
        }, 8000); // Auto-play every 8 seconds

        return () => clearInterval(timer);
    }, [nextTestimonial]);

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        })
    };

    return (
        <section className="pt-16 pb-20 md:pt-24 md:pb-24 relative overflow-hidden bg-gradient-to-br from-slate-50 to-white">
            {/* Background Decorations for Glassmorphism */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-cyan-400/20 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid lg:grid-cols-5 gap-10 lg:gap-20 items-center">

                    {/* Left Column: Heading & Controls */}
                    <MotionDiv
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-4 sm:mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            TESTIMONIALS
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight">
                            Real Clients<br />
                            <MotionSpan
                                animate={{
                                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 bg-[length:200%_auto]"
                            >
                                Real Clean Results
                            </MotionSpan>
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                            See how our innovative solutions have transformed businesses across the globe. We take pride in our clients' success stories.
                        </p>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                aria-label="Previous testimonial"
                                onClick={prevTestimonial}
                                className="p-3.5 sm:p-4 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next testimonial"
                                onClick={nextTestimonial}
                                className="p-3.5 sm:p-4 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    </MotionDiv>

                    {/* Right Column: Glassmorphism Slider */}
                    <div className="lg:col-span-3 relative min-h-[300px] lg:min-h-[420px] flex items-center">
                        <AnimatePresence initial={false} custom={direction} mode='wait'>
                            <MotionDiv
                                key={currentIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 }
                                }}
                                className="relative w-full"
                            >
                                {/* Glassmorphism Card */}
                                <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl sm:rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] overflow-hidden text-left">
                                    {/* Decorative Quote Mark */}
                                    <div className="absolute top-4 right-5 sm:top-6 sm:right-8 text-blue-100/50 pointer-events-none">
                                        <Quote className="w-16 h-16 sm:w-28 sm:h-28" fill="currentColor" />
                                    </div>

                                    <div className="relative z-10">

                                        {/* Client Info (Top) */}
                                        <div className="flex items-center gap-3.5 sm:gap-4 border-b border-gray-100/50 pb-5 sm:pb-6 mb-5 sm:mb-6">
                                            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg ring-4 ring-white/50">
                                                {testimonials[currentIndex].client.charAt(0)}
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-bold text-gray-900 text-base sm:text-lg md:text-xl break-words">{testimonials[currentIndex].client}</h4>
                                                <p className="text-blue-600 text-xs sm:text-sm font-medium">{testimonials[currentIndex].service}</p>
                                                <div className="flex gap-1 text-yellow-400 mt-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} size={14} fill="currentColor" />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Message (Bottom) */}
                                        <p className="text-gray-700 text-base sm:text-lg leading-relaxed italic font-medium">
                                            "{testimonials[currentIndex].content}"
                                        </p>

                                    </div>
                                </div>
                            </MotionDiv>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
