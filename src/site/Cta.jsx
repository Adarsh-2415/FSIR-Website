import React from 'react';
import { Link } from 'react-router-dom';
import Words from '../home/Words';

const Cta = ({ title, text, label }) => (
    <section className="p-cta h-wrap" data-r>
        <h2><Words>{title}</Words></h2>
        <div><p>{text}</p><Link to="/contact" className="h-btn">{label}</Link></div>
    </section>
);

export default Cta;
