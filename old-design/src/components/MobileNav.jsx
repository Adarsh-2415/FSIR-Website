import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const MotionDiv = motion.div;

export const MobileNav = ({ navLinks, isScrolled }) => {
    const { pathname } = useLocation();
    const [openForPath, setOpenForPath] = useState(null);

    const isOpen = openForPath === pathname;

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setOpenForPath(null);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    const closeDrawer = () => {
        setOpenForPath(null);
    };

    return (
        <div className="md:hidden flex items-center shrink-0 pointer-events-auto">
            <button
                type="button"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
                className="p-2 rounded-full text-white hover:text-accent-cyan hover:bg-white/10 transition-colors cursor-pointer"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <MotionDiv
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`fixed left-3 right-3 ${
                            isScrolled ? 'top-[70px]' : 'top-[68px]'
                        } z-50 rounded-2xl bg-deep-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto`}
                    >
                        <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={closeDrawer}
                                    className={({ isActive }) =>
                                        `px-4 py-2.5 text-base font-semibold rounded-xl transition-colors flex items-center justify-between ${
                                            isActive
                                                ? 'text-accent-cyan bg-accent-cyan/15 font-bold'
                                                : 'text-gray-200 hover:text-accent-cyan hover:bg-white/5'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <span>{link.name}</span>
                                            {isActive && (
                                                <span className="w-2 h-2 rounded-full bg-accent-cyan" />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}

                            <div className="pt-3 mt-2 border-t border-white/10">
                                <Link
                                    to="/contact"
                                    onClick={closeDrawer}
                                    className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-primary-600 to-accent-cyan text-white font-bold text-sm shadow-neon-blue text-center flex items-center justify-center gap-2"
                                >
                                    Get a Free Quote
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </nav>
                    </MotionDiv>
                )}
            </AnimatePresence>
        </div>
    );
};
