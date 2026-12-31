import React from 'react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

// Import all client logos eagerly
const clientLogosGlob = import.meta.glob('../assets/clients/*', { eager: true });
const clientLogos = Object.entries(clientLogosGlob).map(([filePath, mod], idx) => ({
    src: mod.default,
    alt: filePath.includes('iit-roorkee')
        ? 'IIT Roorkee - FutureSoft India Client'
        : `FutureSoft India Client Partner ${idx + 1}`,
}));

const ClientMarquee = () => {
    if (clientLogos.length === 0) return null;

    return (
        <section className="py-12 sm:py-16 border-y border-gray-100 relative overflow-hidden transition-colors duration-500 rounded-t-3xl mt-[-30px] z-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 mb-6 sm:mb-8 text-center">
                <h3 className="text-base sm:text-xl text-gray-800 font-bold uppercase tracking-widest">Trusted by Leading Companies</h3>
            </div>


            <div className="w-full bg-gradient-to-b from-slate-100 to-gray-50 border-y border-gray-200 py-8 sm:py-12 overflow-hidden">
                <div className="relative w-full overflow-hidden flex">
                    <MotionDiv
                        className="flex gap-6 sm:gap-16 items-center flex-shrink-0"
                        animate={{ x: "-100%" }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    >
                        {[...clientLogos, ...clientLogos].map((logo, index) => (
                            <div key={index} className="w-32 h-20 sm:w-48 sm:h-28 shrink-0 flex items-center justify-center p-4 sm:p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                            </div>
                        ))}
                    </MotionDiv>
                    <MotionDiv
                        aria-hidden="true"
                        className="flex gap-6 sm:gap-16 items-center flex-shrink-0 ml-6 sm:ml-16" // Add margin to match gap
                        animate={{ x: "-100%" }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    >
                        {[...clientLogos, ...clientLogos].map((logo, index) => (
                            <div key={`dup-${index}`} className="w-32 h-20 sm:w-48 sm:h-28 shrink-0 flex items-center justify-center p-4 sm:p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <img src={logo.src} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                            </div>
                        ))}
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
};

export default ClientMarquee;
