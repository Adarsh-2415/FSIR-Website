import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const links = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Works', '/works'], ['Contact', '/contact']];
const Arrow = () => <span className="h-swap" aria-hidden="true"><ArrowUpRight size={19} /><ArrowUpRight size={19} /></span>;

const HomeHeader = () => {
    const [open, setOpen] = useState(false);
    const bar = useRef(null);
    const nav = useRef(null);
    const line = useRef(null);
    const { pathname } = useLocation();

    // the line under the menu slides to the link being pointed at, then back to the current page
    const slide = (a) => {
        const to = a || nav.current?.querySelector('.active');
        if (line.current) line.current.style.transform = to ? `translateX(${to.offsetLeft}px) scaleX(${to.offsetWidth / 100})` : 'scaleX(0)';
    };

    useEffect(() => {
        let frame = 0;
        const draw = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.current.style.setProperty('--read', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
            bar.current.classList.toggle('slim', window.scrollY > 60);
        };
        const scroll = () => { frame ||= requestAnimationFrame(draw); };
        const size = () => { slide(); scroll(); };
        size();
        document.fonts?.ready.then(() => slide());
        window.addEventListener('scroll', scroll, { passive: true });
        window.addEventListener('resize', size);
        return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', size); };
    }, [pathname]);

    useEffect(() => {
        if (!open) return undefined;
        const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
        const wide = window.matchMedia('(min-width: 1000px)');
        const shut = () => setOpen(false);
        document.addEventListener('keydown', esc);
        wide.addEventListener('change', shut);
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', esc);
            wide.removeEventListener('change', shut);
            document.documentElement.style.overflow = '';
        };
    }, [open]);

    return (
        <header ref={bar} className="home h-bar">
            <Link to="/" className="h-logo" onClick={() => setOpen(false)}>
                <img src="/New%20Logo.png" width="588" height="114" alt="FutureSoft India - Building Intelligent Digital Solutions for You" />
            </Link>
            <nav ref={nav} className="h-nav" aria-label="Primary navigation" onPointerLeave={() => slide()} onBlur={() => slide()}>
                {links.map(([name, to]) => (
                    <NavLink key={to} to={to} onPointerEnter={(e) => slide(e.currentTarget)} onFocus={(e) => slide(e.currentTarget)}>{name}</NavLink>
                ))}
                <i ref={line} aria-hidden="true" />
            </nav>
            <Link to="/contact" className="h-quote">Get a Free Quote <Arrow /></Link>
            <button type="button" className="h-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
            {open && (
                <nav className="h-sheet" aria-label="Mobile navigation">
                    {links.map(([name, to], i) => <NavLink key={to} to={to} style={{ '--i': i }} onClick={() => setOpen(false)}>{name}</NavLink>)}
                    <Link to="/contact" className="h-btn" onClick={() => setOpen(false)}>Get a Free Quote <ArrowUpRight size={20} /></Link>
                </nav>
            )}
        </header>
    );
};

export default HomeHeader;
