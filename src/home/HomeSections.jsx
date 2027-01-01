import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import ServiceArt from './ServiceArt';
import WorkArt from './WorkArt';
import WhyArt from './WhyArt';
import iitr from '../assets/clients/iit-roorkee-logo.png';
import Words from './Words';
import { testimonials } from './testimonials';

const logos = Object.entries(import.meta.glob('../assets/clients/*', { eager: true })).map(([path, mod], i) => ({
    src: mod.default,
    alt: path.includes('iit-roorkee') ? 'IIT Roorkee - FutureSoft India Client' : `FutureSoft India Client Partner ${i + 1}`,
}));

const half = Math.ceil(logos.length / 2);
const rows = [logos.slice(0, half), logos.slice(half)];

// Two rows of logos drifting past each other. Scrolling the page speeds them up; pointing at a row stops it.
export const Clients = () => {
    const root = useRef(null);

    useEffect(() => {
        let frame = 0, rate = 1, last = window.scrollY;
        const runs = [...root.current.querySelectorAll('.h-run')].flatMap((r) => r.getAnimations());
        const settle = () => {
            rate += (1 - rate) * 0.06;
            if (rate < 1.02) rate = 1;
            runs.forEach((a) => { a.playbackRate = rate; });
            frame = rate > 1 ? requestAnimationFrame(settle) : 0;
        };
        const scroll = () => {
            const y = window.scrollY;
            rate = Math.min(6, Math.max(rate, 1 + Math.abs(y - last) / 14));
            last = y;
            frame ||= requestAnimationFrame(settle);
        };
        window.addEventListener('scroll', scroll, { passive: true });
        return () => { window.removeEventListener('scroll', scroll); cancelAnimationFrame(frame); };
    }, []);

    return (
        <section ref={root} className="h-clients">
            <h3 className="h-wrap" data-r><Words>Trusted by Leading Companies</Words></h3>
            <div data-r>
                {rows.map((row, n) => (
                    <div key={n} className="h-lane" data-play>
                        <div className="h-run">
                            {[0, 1].map((copy) => (
                                <ul key={copy} aria-hidden={copy ? true : undefined}>
                                    {row.map((l) => <li key={l.src}><img src={l.src} alt={copy ? '' : l.alt} decoding="async" fetchPriority="low" /></li>)}
                                </ul>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const points = ['Global Delivery Model', 'Agile Methodology', '24/7 Support', 'Cloud Native'];
const certifications = [
    ['ISO 27001', 'Information Security Management'],
    ['CMMI Dev / 5', 'Capability Maturity Model Integration'],
    ['CMMI Level 3', 'Defined Process Maturity'],
    ['ISO 10002', 'Quality Management - Customer Satisfaction'],
    ['ISO 9001', 'Quality Management System'],
    ['MSME', 'Micro, Small and Medium Enterprises'],
    ['GeM', 'Government e Marketplace'],
];

export const About = () => (
    <section className="h-about h-wrap">
        <h2 data-r><Words>Innovative excellence since 2006</Words></h2>
        <div className="h-about-text">
            <p><Words>FutureSoft India (FSIR) is a premier software consulting and technology services company based in Roorkee, Uttarakhand. We partner with leading organizations to deliver scalable, secure, and intelligent digital solutions.</Words></p>
            <div data-r>
                <p>With over 20 years of experience, we have established ourselves as a trusted partner for government, enterprise, and startups alike, driven by our commitment to quality and innovation.</p>
                <Link to="/about" className="h-btn">Learn More</Link>
            </div>
        </div>
        <ul className="h-points" data-r>{points.map((p, i) => <li key={p} style={{ '--i': i }}>{p}</li>)}</ul>
        <div className="h-cert-row" data-r>
            <h3>Our Certifications</h3>
            <ul className="h-certs">{certifications.map(([a, b], i) => <li key={a} style={{ '--i': i }}><b>{a}</b><span>{b}</span></li>)}</ul>
        </div>
    </section>
);

const services = [
    ['custom', 'Custom Software Development', 'Tailor-made software solutions designed to address your specific business challenges and goals.'],
    ['web', 'Web Applications', 'Scalable, secure, and high-performance web applications built for modern businesses.'],
    ['mobile', 'Mobile App Development', 'Native and cross-platform mobile applications that deliver engaging user experiences.'],
    ['erp', 'ERP Solution', 'Integrated ERP systems to streamline operations, data, and workflows.'],
    ['growth', 'Digital Marketing', 'ROI-driven digital marketing strategies for brand growth and lead generation.'],
    ['site', 'Business Website', 'Professional, responsive business websites designed to convert visitors into clients.'],
];

export const Services = () => (
    <section className="h-services">
        <div className="h-wrap">
            <div className="h-head" data-r>
                <h2><Words>Our Services</Words></h2>
                <p>Comprehensive technology solutions engineered to drive your business forward in the digital age.</p>
            </div>
            <div className="h-bento">
                {services.map(([key, title, text]) => (
                    <article key={key} className={`t-${key}`} data-r data-play>
                        <ServiceArt name={key} />
                        <div><h3>{title}</h3><p>{text}</p></div>
                    </article>
                ))}
            </div>
            <Link to="/services" className="h-btn">Explore More Services</Link>
        </div>
    </section>
);

const projects = [
    ['Tender Management System', 'Enterprise Management System', 'IIT Roorkee', 'tender', 'An enterprise-grade tender automation system managing the complete procurement lifecycle — from tender publishing to vendor evaluation.'],
    ['Resources Allocation Portal', 'Institutional Web Application', 'ICC, IIT Roorkee', 'resources', 'Centralized platform enabling requisition requests, multi-level approvals, and automated allotments for institutional resources.'],
    ['Guest House Management', 'Hospitality System', 'IIT Roorkee', 'guest', 'Comprehensive booking system handling reservations, availability checks, check-in/out workflows, and billing.'],
    ['Transport Management System', 'Institutional Operations', 'IIT Roorkee', 'transport', 'Operational platform covering vehicle booking requests, driver allotment, trip coordination, and fleet tracking.'],
];

export const Works = () => (
    <section className="h-works h-wrap">
        <div className="h-head" data-r>
            <h2><Words>Featured Works</Words></h2>
            <p>Delivering enterprise-scale digital solutions.</p>
        </div>
        <div className="h-stack">
            {projects.map(([title, category, client, art, text], i) => (
                <article key={title} style={{ '--i': i }}>
                    <div><span>{category}</span><h3>{title}</h3><p>{text}</p></div>
                    <WorkArt name={art} label={`${title} - ${client}`} />
                </article>
            ))}
        </div>
        <Link to="/works" className="h-btn">Explore Full Portfolio</Link>
    </section>
);

const reasons = [
    ['Speed & Performance', 'Lightning-fast load times and optimized performance for seamless user experiences.'],
    ['Security & Compliance', 'Enterprise-grade security adhering to ISO 27001 standards to protect your data.'],
    ['Scalability & Growth', 'Architecture designed to scale with your business, handling millions of users.'],
    ['Modern Tech Stack', 'Built with the latest technologies like React, Next.js, and AI-driven solutions.'],
];

export const Why = () => (
    <section className="h-why">
        <div className="h-wrap">
            <h2 data-r><Words>Why Choose FutureSoft India</Words></h2>
            <p className="h-why-lead" data-r>We don&apos;t just build software; we engineer digital excellence that scales with your ambition.</p>
            <ul>{reasons.map(([title, text]) => <li key={title} data-r data-play><h3>{title}</h3><p>{text}</p><WhyArt name={title} /></li>)}</ul>
        </div>
    </section>
);

export const Testimonials = () => {
    const [at, setAt] = useState(0);
    const [full, setFull] = useState(false);
    const [turn, setTurn] = useState(0); // a click starts the wait again
    const [held, setHeld] = useState(false);
    const [seen, setSeen] = useState(false);
    const stage = useRef(null);

    useEffect(() => {
        const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '-20% 0px' });
        io.observe(stage.current);
        return () => io.disconnect();
    }, []);

    // the next voice comes up every 8 seconds, but never while someone is reading or it is off screen
    useEffect(() => {
        if (held || full || !seen) return undefined;
        const id = setTimeout(() => setAt((at + 1) % testimonials.length), 8000);
        return () => clearTimeout(id);
    }, [at, turn, held, full, seen]);

    const mouse = (on) => (e) => { if (e.pointerType === 'mouse') setHeld(on); };
    return (
        <section className="h-say">
            <div className="h-wrap">
                <div className="h-head" data-r>
                    <h2><span><Words>Real Clients</Words></span> <span><Words>Real Clean Results</Words></span></h2>
                    <div><p className="h-badge">TESTIMONIALS</p><p>See how our innovative solutions have transformed businesses across the globe. We take pride in our clients&apos; success stories.</p></div>
                </div>
                <div ref={stage} onPointerEnter={mouse(true)} onPointerLeave={mouse(false)} onFocus={(e) => { if (e.target.matches(':focus-visible')) setHeld(true); }} onBlur={(e) => setHeld(e.currentTarget.matches(':hover'))}>
                    <div className="h-voices">
                        {testimonials.map((v, i) => (
                            <button key={v.id} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setFull(false); setTurn(turn + 1); }}><b>{v.client}</b><span>{v.service}</span></button>
                        ))}
                    </div>
                    <div className="h-quotes">{testimonials.map((t, i) => <figure key={t.id} className={i === at ? 'on' : undefined} aria-hidden={i !== at}>
                        <div>
                            <div className="h-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={20} fill="currentColor" />)}</div>
                            <p className="h-pull" aria-hidden="true">{t.pull}</p>
                            {t.client.includes('IIT Roorkee') && <img src={iitr} width="345" height="146" alt="" />}
                        </div>
                        <div>
                            <blockquote className={full && i === at ? 'full' : undefined}>&quot;{t.content}&quot;</blockquote>
                            <button type="button" className="h-more" aria-expanded={full} onClick={() => setFull(!full)}>{full ? 'Read less' : 'Read more'}</button>
                        </div>
                    </figure>)}</div>
                </div>
            </div>
        </section>
    );
};
