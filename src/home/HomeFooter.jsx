import React, { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
import { useReveal } from './useReveal';
import Words from './Words';

const quickLinks = [['Home', '/'], ['About Us', '/about'], ['Portfolio', '/works'], ['Services', '/services'], ['Contact', '/contact']];
const services = [
    'Custom Software', 'Website Development', 'Mobile App Development', 'Billing Software', 'ISO Certification', 'AI Marketing',
    'Transportation Management', 'Bulk SMS & Email', 'NABL / NABH', 'Pathology & Clinical', 'School & College ERP',
    'Hotel & Restaurant', 'Gate Pass System', 'Event & Conference',
];
const badges = ['ISO 27001', 'CMMI Level 5', 'ISO 9001', 'MSME', 'GeM'];

// One place, reaching out: lines travel from the pin to the points around it.
const reach = ['M90 150 Q190 20 330 48', 'M90 150 Q230 70 420 130', 'M90 150 Q220 190 350 214'];
const Signal = () => (
    <svg className="h-signal" viewBox="0 0 460 260" aria-hidden="true" data-play>
        {reach.map((d, i) => <g key={d} style={{ '--d': i }} fill="none" strokeLinecap="round"><path d={d} stroke="#7ea3f7" strokeWidth="2.5" strokeDasharray="1 9" /><path className="s-run" d={d} pathLength="100" stroke="#fff" strokeWidth="4" /></g>)}
        {[[330, 48], [420, 130], [350, 214]].map(([x, y], i) => <circle key={x} className="s-dot" style={{ '--d': i }} cx={x} cy={y} r="13" fill={['#f58a1f', '#fff', '#8fdcff'][i]} />)}
        <circle className="s-wave" cx="90" cy="150" r="60" fill="#fff" />
        <path d="M90 158 C64 126 56 112 56 96 a34 34 0 0 1 68 0 C124 112 116 126 90 158 z" fill="#f58a1f" /><circle cx="90" cy="96" r="13" fill="#0b1633" />
    </svg>
);

const HomeFooter = () => {
    const root = useRef(null);
    // the contact page already shows these details
    const bare = useLocation().pathname.replace(/\/$/, '') === '/contact';
    useReveal(root, bare);
    return (
        <footer ref={root} className="home h-foot">
            {!bare && <div className="h-contact">
                <div className="h-wrap h-card" data-r>
                    <div>
                        <h4 className="h-foot-title"><Words>Contact Us</Words></h4>
                        <Signal />
                    </div>
                    <ul className="h-reach">
                        <li><span>Call Us</span><div><a href="tel:+919045007799">+91 90450 07799</a><a href="tel:+917017341422">+91 70173 41422</a></div></li>
                        <li><span>Email Us</span><div><a href="mailto:mails@futuresoftindia.in">mails@futuresoftindia.in</a></div></li>
                        <li><span>Headquarters</span><div><b>Roorkee, Haridwar, Uttarakhand</b></div></li>
                    </ul>
                </div>
            </div>}
            <div className="h-base">
                <div className="h-wrap">
                    <div className="h-base-top">
                        <div>
                            <Link to="/" className="h-base-logo"><img src="/New%20Logo.png" width="588" height="114" loading="lazy" alt="FutureSoft India - Building Intelligent Digital Solutions for You" /></Link>
                            <p>FutureSoft India (FSIR) empowers enterprises, institutions, and healthcare providers with premier software and technology services from Roorkee since 2006.</p>
                            <h4>Follow Us</h4>
                            <ul className="h-socials">
                                {socialLinks.map((s) => {
                                    const Icon = s.Icon;
                                    return <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.ariaLabel} title={s.name}><Icon size={22} strokeWidth={1.8} /></a></li>;
                                })}
                            </ul>
                        </div>
                        <div><h4>Quick Links</h4><ul>{quickLinks.map(([n, to]) => <li key={to}><Link to={to}>{n}</Link></li>)}</ul></div>
                        <div className="h-base-services">
                            <h4>Our Services <Link to="/services">View all <ArrowUpRight size={16} /></Link></h4>
                            <ul>{services.map((s) => <li key={s}><Link to="/services">{s}</Link></li>)}</ul>
                        </div>
                        <div><h4>Certified Excellence</h4><ul>{badges.map((b) => <li key={b}>{b}</li>)}</ul></div>
                    </div>
                    <div className="h-legal">
                        <p>&copy; {new Date().getFullYear()} FutureSoft India (FSIR). All rights reserved.</p>
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/terms">Terms &amp; Conditions</Link>
                        <button type="button" className="h-up" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={22} /></button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default HomeFooter;
