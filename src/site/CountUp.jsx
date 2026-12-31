import React, { useEffect, useRef } from 'react';

// Counts up to a figure such as "20+" the first time it is seen.
const CountUp = ({ to }) => {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current, end = parseInt(to, 10), tail = to.replace(/\d+/, '');
        let frame = 0;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            const t0 = performance.now();
            const tick = (t) => {
                const p = Math.min(1, (t - t0) / 1500);
                el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + tail;
                if (p < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(frame); el.textContent = to; };
    }, [to]);
    return <span ref={ref}>{to}</span>;
};

export default CountUp;
