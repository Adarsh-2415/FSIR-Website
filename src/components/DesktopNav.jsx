import React from 'react';
import { NavLink } from 'react-router-dom';

export const DesktopNav = ({ navLinks }) => {
    return (
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1.5" aria-label="Primary navigation">
            {navLinks.map((link) => (
                <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                        `relative px-3 lg:px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 whitespace-nowrap ${
                            isActive
                                ? 'text-accent-cyan bg-accent-cyan/15 font-bold shadow-xs'
                                : 'text-gray-200 hover:text-accent-cyan hover:bg-accent-cyan/10'
                        }`
                    }
                >
                    {({ isActive }) => (
                        <>
                            <span>{link.name}</span>
                            {isActive && (
                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                            )}
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
};
