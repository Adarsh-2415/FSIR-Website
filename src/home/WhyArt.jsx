import React from 'react';

// One moving drawing per reason, in one colour so it turns white with the row.
const L = (p) => <path fill="none" stroke="currentColor" strokeWidth="9" {...p} />;
const arts = {
    'Speed & Performance': <>{[22, 50, 78, 106].map((y, i) => <g key={y}><L d={`M10 ${y} H230`} opacity=".22" /><L className="y-run" style={{ '--d': i }} pathLength="100" d={`M10 ${y} H230`} /></g>)}</>,
    'Security & Compliance': <><L className="y-shut" d="M92 62 V42 a28 28 0 0 1 56 0 V62" /><rect x="74" y="58" width="92" height="62" rx="3" fill="currentColor" /><rect className="y-key" x="115" y="78" width="10" height="24" /></>,
    'Scalability & Growth': <>{Array.from({ length: 24 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return <rect key={i} className="y-grow" style={{ '--d': c + (2 - r) }} x={10 + c * 28} y={18 + r * 34} width="23" height="29" rx="2" fill="currentColor" />; })}</>,
    'Modern Tech Stack': <>{[0, 1, 2].map((i) => <path key={i} className="y-stack" style={{ '--d': 2 - i }} d={`M120 ${14 + i * 26} L212 ${44 + i * 26} L120 ${74 + i * 26} L28 ${44 + i * 26} Z`} fill={i === 2 ? 'currentColor' : 'var(--gap)'} stroke="currentColor" strokeWidth="6" />).reverse()}</>,
};
const WhyArt = ({ name }) => <svg viewBox="0 0 240 134" aria-hidden="true">{arts[name]}</svg>;

export default WhyArt;
