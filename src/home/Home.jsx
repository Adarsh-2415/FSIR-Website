import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomeHero from './HomeHero';
import { Clients, About, Services, Works, Why, Testimonials } from './HomeSections';
import { useReveal } from './useReveal';
import './home.css';

const Home = () => {
    const root = useRef(null);
    useReveal(root);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const el = root.current;
        const q = gsap.utils.selector(el);
        const mm = gsap.matchMedia(el);

        mm.add('all', () => {
            // the opening paragraph fills in as it is read
            gsap.fromTo(q('.h-about-text>p .w'), { opacity: 0.18 }, {
                opacity: 1, stagger: 0.05, duration: 0.2, ease: 'none',
                scrollTrigger: { trigger: q('.h-about-text>p')[0], start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
            });
            // the orange section opens out to the full width
            gsap.fromTo(q('.h-why'), { clipPath: 'inset(0% 5% round 48px)' }, {
                clipPath: 'inset(0% 0% round 0px)', ease: 'none',
                scrollTrigger: { trigger: q('.h-why')[0], start: 'top 92%', end: 'top 25%', scrub: true },
            });
        });
        // a project steps back as the next one covers it
        mm.add('(min-width: 641px)', () => {
            const cards = q('.h-stack article');
            cards.slice(0, -1).forEach((card, i) => gsap.to(card, {
                scale: 0.93, transformOrigin: '50% 0', ease: 'none',
                scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 110px', scrub: true },
            }));
        });
        // service cards lean towards the pointer
        mm.add('(hover: hover) and (pointer: fine)', () => {
            const cards = q('.h-bento article');
            const move = (e) => {
                const b = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
                e.currentTarget.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
                e.currentTarget.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
            };
            const leave = (e) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };
            cards.forEach((c) => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
            return () => cards.forEach((c) => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); });
        });

        let live = true;
        document.fonts?.ready.then(() => { if (live) ScrollTrigger.refresh(); });
        return () => { live = false; mm.revert(); };
    }, []);

    return (
        <main ref={root} className="home">
            <HomeHero />
            <Clients />
            <About />
            <Services />
            <Works />
            <Why />
            <Testimonials />
        </main>
    );
};

export default Home;
