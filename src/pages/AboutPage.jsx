import React from 'react';
import Page from '../site/Page';
import Skyline from '../site/Skyline';
import CountUp from '../site/CountUp';
import YearBars from '../site/YearBars';
import LogoWindow from '../site/LogoWindow';
import Words from '../home/Words';

const INK = '#0b1633', BLUE = '#2563EB', ORANGE = '#f58a1f';
const values = [
    ['Integrity', 'Transparency and honesty in every interaction and solution we deliver.',
        <><circle className="v-a" cx="62" cy="60" r="40" fill={BLUE} opacity=".8" /><circle className="v-b" cx="98" cy="60" r="40" fill={ORANGE} opacity=".8" /></>],
    ['Innovation', 'Constantly pushing boundaries to integrate the latest tech into your business.',
        <><rect x="40" y="20" width="80" height="80" rx="14" fill="none" stroke="#fff" strokeWidth="6" /><path className="v-push" d="M80 80 V26 M58 46 L80 24 L102 46" fill="none" stroke={ORANGE} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></>],
    ['Client First', 'Your success is our primary metric. We grow together with our partners.',
        <><rect className="v-g1" x="36" y="16" width="38" height="88" rx="10" fill="#fff" /><rect className="v-g2" x="86" y="16" width="38" height="88" rx="10" fill={ORANGE} /></>],
    ['Excellence', 'A commitment to quality that goes beyond just meeting requirements.',
        <><circle cx="80" cy="60" r="42" fill="none" stroke="#fff" strokeWidth="10" opacity=".55" /><circle className="v-ring" cx="80" cy="60" r="42" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" pathLength="100" transform="rotate(-90 80 60)" /><path d="M62 61 l13 13 l24 -27" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></>],
];

const AboutPage = () => (
    <Page className="p-about">
        <section className="p-ab-hero">
            <div className="h-wrap" data-r>
                <h1><span><Words>Building the Future</Words></span> <span><Words>One Line of Code at a Time</Words></span></h1>
                <p className="h-badge">Our Story &amp; Purpose</p>
            </div>
            <Skyline />
        </section>

        <section className="p-story h-wrap">
            <div className="p-years" data-r><b><CountUp to="20+" /></b><p>Years of Experience</p><YearBars /></div>
            <div data-r>
                <h2><Words>A Legacy of Digital Transformation</Words></h2>
                <p>Founded in 2006 in Roorkee, Uttarakhand, FutureSoft India (FSIR) started with a simple vision: to bridge the gap between complex business challenges and elegant technology solutions. What began as a boutique consultancy has grown into a trusted powerhouse of innovation.</p>
                <p>Today, we serve as a strategic technology partner to Fortune 500 companies, governments, and disruptive startups across four continents. Our journey is defined not by the time we&apos;ve spent, but by the impact we&apos;ve created for our clients.</p>
            </div>
        </section>

        <section className="p-people">
            <div className="h-wrap">
                <div data-r>
                    <h3><Words>Our People</Words></h3>
                    <p>Our greatest asset isn&apos;t our servers or scales—it&apos;s the 200+ brilliant minds working together to solve your hardest problems.</p>
                </div>
                <svg viewBox="0 0 500 250" aria-hidden="true" data-play>
                    {Array.from({ length: 200 }, (_, i) => {
                        const x = (i % 20) * 25 + 12, y = Math.floor(i / 20) * 25 + 12, lit = (i * 7) % 11 === 0;
                        return <circle key={i} className={lit ? 'p-mind' : undefined} style={lit ? { '--d': i % 13 } : undefined} cx={x} cy={y} r="8" fill={lit ? ORANGE : i % 4 ? '#6f9bf8' : '#c5daff'} />;
                    })}
                </svg>
            </div>
        </section>

        <section className="p-values h-wrap">
            <div className="h-head" data-r><h2><Words>Our Core Values</Words></h2><p>What Drives Us</p></div>
            <div className="p-value-grid">
                {values.map(([title, text, art], i) => (
                    <article key={title} style={{ '--n': i }} data-r data-play><svg viewBox="0 0 160 120" aria-hidden="true">{art}</svg><h4>{title}</h4><p>{text}</p></article>
                ))}
            </div>
        </section>

        <section className="p-aim h-wrap" data-r>
            <div><LogoWindow /><h3>Our Mission</h3><p>To empower businesses through intelligent technology solutions that drive efficiency, growth, and long-term sustainability. We aim to be the catalyst for our clients&apos; digital evolution.</p></div>
            <div><LogoWindow sunrise /><h3>Our Vision</h3><p>To become the world&apos;s most trusted partner in digital innovation, recognized for our craft, our culture, and our unwavering commitment to human-centric technology.</p></div>
        </section>
    </Page>
);

export default AboutPage;
