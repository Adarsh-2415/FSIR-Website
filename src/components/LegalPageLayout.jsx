import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../site/Page';
import Words from '../home/Words';

const LegalPageLayout = ({ badgeLabel, titleStart, titleHighlight, subtitle, lastUpdated, sections, relatedLink }) => (
    <Page className="p-legal">
        <section className="p-lg-hero">
            <div className="h-wrap" data-r>
                <h1><Words>{`${titleStart} ${titleHighlight}`}</Words></h1>
                <p className="h-badge">{badgeLabel}</p>
                <div><p>{subtitle}</p><p>Last Updated: {lastUpdated}</p></div>
            </div>
        </section>
        <div className="p-lg-body h-wrap">
            <nav aria-label="On this page"><ol>{sections.map((s, i) => <li key={s.title}><a href={`#s${i + 1}`}>{s.title}</a></li>)}</ol></nav>
            <div>
                {sections.map((s, i) => (
                    <section key={s.title} id={`s${i + 1}`}>
                        <h2>{i + 1}. {s.title}</h2>
                        {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                        {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                    </section>
                ))}
            </div>
        </div>
        <section className="p-lg-ask h-wrap" data-r>
            <div>
                <h3>Questions or Legal Requests?</h3>
                <p>Reach out to FutureSoft India directly for privacy requests, clarifications, or agreement inquiries.</p>
                <p className="p-lg-ways">
                    <a href="mailto:mails@futuresoftindia.in">mails@futuresoftindia.in</a> <a href="tel:+919045007799">+91 90450 07799</a> <a href="tel:+917017341422">+91 70173 41422</a> <span>Roorkee, Haridwar, Uttarakhand</span>
                </p>
            </div>
            <div><Link to="/contact" className="h-btn">Contact Us</Link><Link to={relatedLink.to} className="p-link">{relatedLink.label}</Link></div>
        </section>
    </Page>
);

export default LegalPageLayout;
