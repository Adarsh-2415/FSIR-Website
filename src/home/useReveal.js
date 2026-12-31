import { useEffect } from 'react';

// Adds .in once a [data-r] block is reached, and .on while a [data-play] drawing is on screen.
export const useReveal = (ref, key) => {
    useEffect(() => {
        const el = ref.current;
        el.classList.add('js');
        const seen = new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
        }), { rootMargin: '0px 0px -12% 0px' });
        const play = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)));
        el.querySelectorAll('[data-r]').forEach((n) => seen.observe(n));
        el.querySelectorAll('[data-play]').forEach((n) => play.observe(n));
        return () => { seen.disconnect(); play.disconnect(); };
    }, [ref, key]);
};
