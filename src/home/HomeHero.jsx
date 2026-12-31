import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PencilRuler, Palette, CodeXml, Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppWindow, AppPhone } from './AppWindow';
import LogoTiles from './LogoTiles';

const stats = [['10+', 'Segments', 'Experience'], ['15+', 'Government', 'Projects'], ['200+', 'Satisfied', 'Clients']];
const stages = [PencilRuler, Palette, CodeXml, Check];

const HomeHero = () => {
    const root = useRef(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const el = root.current;
        const q = gsap.utils.selector(el);
        const stage = (n) => q('.h-stages i').forEach((d, i) => d.classList.toggle('on', i <= n));
        let scrolled = false; // once scrolling drives the icons, the intro leaves them alone
        const intro = (n) => { if (!scrolled) stage(n); };
        const mm = gsap.matchMedia(el);

        mm.add({ wide: '(min-width: 1024px)', small: '(max-width: 1023px)' }, (ctx) => {
            const { wide } = ctx.conditions;

            // on load: the sketch draws itself, then colour sweeps across it
            gsap.timeline({ defaults: { ease: 'power2.inOut' } })
                .set(q('.clip-ui'), { attr: { width: 0 } })
                .call(intro, [0])
                .fromTo(q('.sk > *'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.03 }, 0.1)
                .from(q('.h-rise'), { y: 34, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, 0)
                .call(intro, [1], 1.7)
                .fromTo(q('.scan'), { attr: { x: -20 } }, { attr: { x: 1620 }, duration: 1.2 }, 1.7)
                .to(q('.clip-ui'), { attr: { width: 1600 }, duration: 1.2 }, 1.7);

            // the design is still a design: its live parts wait for the code
            gsap.set(q('.live-line'), { scaleX: 0, transformOrigin: '0 50%' });
            gsap.set(q('.live-node'), { scale: 0, transformOrigin: '50% 50%' });
            gsap.set(q('.live-row'), { x: 24, opacity: 0.3 });
            gsap.set(q('.live-bar'), { scaleY: 0.3, transformOrigin: '50% 100%' });
            gsap.set(q('.live-ring'), { attr: { 'stroke-dasharray': '22 100' } });
            gsap.set(q('.h-phone'), { yPercent: 70, opacity: 0 });
            gsap.set(q('.live-ok'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' });

            // the three figures count up once
            q('.h-stats dt').forEach((dt, i) => {
                const [full] = stats[i], n = { v: 0 };
                gsap.to(n, { v: parseInt(full, 10), duration: 1.6, delay: 0.7, ease: 'power2.out', onUpdate: () => { dt.textContent = `${Math.round(n.v)}+`; }, onComplete: () => { dt.textContent = full; } });
            });

            // on scroll: code runs over the design and leaves working software behind
            const win = q('.h-win')[0];
            const tl = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                    trigger: wide ? el : win, start: wide ? 'top top' : 'top 72%', end: wide ? 'bottom bottom' : 'top 10%',
                    scrub: 0.5, invalidateOnRefresh: true,
                    onUpdate: (s) => { scrolled = s.progress > 0.02; if (scrolled) stage(s.progress < 0.2 ? 1 : s.progress < 0.62 ? 2 : 3); },
                },
            });
            if (wide) {
                tl.fromTo(win, { x: () => innerWidth * 0.225, scale: () => (innerWidth * 0.5) / win.offsetWidth }, { x: 0, scale: 1, duration: 0.42, ease: 'power1.inOut' }, 0.02)
                    .fromTo(q('.h-field'), { xPercent: 0 }, { xPercent: -66, duration: 0.42, ease: 'power1.inOut' }, 0.02)
                    .to(q('.h-copy'), { x: -120, autoAlpha: 0, duration: 0.2 }, 0.02);
            }
            tl.fromTo(q('.clip-code'), { attr: { x: 0, width: 0 } }, { attr: { width: 1600 }, duration: 0.26 }, 0.2)
                .to(q('.clip-code'), { attr: { x: 1600, width: 0 }, duration: 0.2 }, 0.54)
                .to(q('.live-line'), { scaleX: 1, duration: 0.2 }, 0.68)
                .to(q('.live-node'), { scale: 1, duration: 0.07, stagger: 0.045, ease: 'back.out(2)' }, 0.68)
                .to(q('.live-row'), { x: 0, opacity: 1, duration: 0.08, stagger: 0.025, ease: 'power2.out' }, 0.66)
                .to(q('.live-bar'), { scaleY: 1, duration: 0.12, stagger: 0.02, ease: 'power2.out' }, 0.68)
                .to(q('.live-ring'), { attr: { 'stroke-dasharray': '72 100' }, duration: 0.2 }, 0.7)
                .to(q('.h-phone'), { yPercent: 0, opacity: 1, duration: 0.14, ease: 'power3.out' }, 0.76)
                .to(q('.live-ok'), { scale: 1, opacity: 1, duration: 0.05, stagger: 0.03 }, 0.84)
                .to({}, { duration: 0.04 }, 0.96);
        });
        return () => mm.revert();
    }, []);

    return (
        <section ref={root} className="h-hero">
            <div className="h-pin">
                <div className="h-field"><LogoTiles /></div>
                <div className="h-copy">
                    <h1 className="h-rise"><span>Innovative</span> <span>Digital</span> <span>Solutions</span></h1>
                    <p className="h-badge h-rise">Transforming Ideas into Reality</p>
                    <p className="h-lead h-rise">
                        FutureSoft India (FSIR) builds scalable, secure, and future-proof software ecosystems.
                        From Roorkee to global enterprises, we engineer AI-driven digital success.
                    </p>
                    <Link to="/services" className="h-btn h-rise">Start Your Project <ArrowRight size={20} /></Link>
                    <dl className="h-stats h-rise">
                        {stats.map(([n, a, b]) => <div key={n}><dt>{n}</dt><dd>{a} {b}</dd></div>)}
                    </dl>
                </div>
                <div className="h-win">
                    <AppWindow />
                    <AppPhone />
                    <div className="h-stages" aria-hidden="true">{stages.map((Icon, i) => <i key={i}><Icon size={18} strokeWidth={2.2} /></i>)}</div>
                </div>
            </div>
        </section>
    );
};

export default HomeHero;
