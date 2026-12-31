import React, { useEffect, useRef } from 'react';

const first = 2006, years = Array.from({ length: new Date().getFullYear() - first + 1 }, (_, i) => first + i);

// One floor-by-floor tower per year since 2006. They fill in as the story is scrolled.
const YearBars = () => {
    const root = useRef(null);
    useEffect(() => {
        const el = root.current, bars = [...el.querySelectorAll('i')], now = el.querySelector('b');
        let frame = 0;
        const draw = () => {
            frame = 0;
            const p = Math.min(1, Math.max(0, (window.innerHeight * 0.92 - el.getBoundingClientRect().top) / (window.innerHeight * 0.5)));
            const n = Math.round(p * (bars.length - 1));
            bars.forEach((b, i) => b.classList.toggle('on', i <= n && p > 0));
            now.textContent = years[n];
            now.style.left = `${(n / (bars.length - 1)) * 100}%`;
            now.style.transform = `translateX(${(-n / (bars.length - 1)) * 100}%)`;
        };
        const scroll = () => { frame ||= requestAnimationFrame(draw); };
        draw();
        window.addEventListener('scroll', scroll, { passive: true });
        window.addEventListener('resize', scroll);
        return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll); };
    }, []);
    return <div ref={root} className="p-bars" aria-hidden="true">{years.map((y, i) => <i key={y} style={{ '--h': `${18 + i * 82 / (years.length - 1)}%` }} />)}<b /></div>;
};

export default YearBars;
