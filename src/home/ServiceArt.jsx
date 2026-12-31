import React from 'react';

// Small moving drawings for the service cards. They move only while the card is on screen (.on).
const INK = '#0b1633', BLUE = '#2563EB', SKY = '#12a4f4', ORANGE = '#f58a1f', PALE = '#dbe6fb', MUTE = '#4a5878';
const Svg = ({ box, children }) => <svg viewBox={box} aria-hidden="true">{children}</svg>;
const T = ({ x, y, s = 18, c = INK, a, w = 600, children }) => <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a}>{children}</text>;

const modules = [
    [40, 30, 130, 64, BLUE, '#fff', 'Inventory'], [180, 30, 80, 64, SKY, INK, 'HR'], [40, 104, 90, 64, '#fff', INK, 'Billing'], [140, 104, 120, 64, '#33467f', '#fff', 'Approvals'],
    [270, 30, 90, 138, ORANGE, INK, 'Finance'], [370, 30, 110, 64, '#33467f', '#fff', 'Reports'], [370, 104, 110, 64, BLUE, '#fff', 'Payroll'],
];
const Custom = () => (
    <Svg box="30 20 460 158">
        {modules.map(([x, y, w, h, f, c, t], i) => (
            <g key={t} className="a-mod" style={{ '--d': i, '--x': `${[-60, 0, 0, -50, 0, 60, 60][i]}px`, '--y': `${[0, -60, 60, 0, 70, 0, 0][i]}px` }}>
                <rect x={x} y={y} width={w} height={h} rx="3" fill={f} /><T x={x + 12} y={y + h - 13} c={c}>{t}</T>
            </g>
        ))}
    </Svg>
);
const Web = () => (
    <Svg box="10 10 240 156">
        <rect x="16" y="16" width="228" height="144" rx="4" fill="#fff" /><path d="M16 46 V20 a4 4 0 0 1 4 -4 H240 a4 4 0 0 1 4 4 V46 z" fill={INK} />
        <T x={28} y={37} s={15} c="#fff">Approvals</T>
        {['Quotation', 'Invoice'].map((t, i) => <g key={t}><T x={28} y={72 + i * 27} s={15} w={500}>{t}</T><path d={`M206 ${66 + i * 27} l6 6 l12 -13`} fill="none" stroke="#16a34a" strokeWidth="4" /><path d={`M28 ${81 + i * 27} H232`} stroke={PALE} strokeWidth="1.5" /></g>)}
        <g className="a-press"><rect x="136" y="118" width="96" height="32" rx="3" fill={ORANGE} /><T x={184} y={139} s={15} a="middle">Approve</T></g>
        <T x={28} y={139} s={15} w={500}>Purchase</T>
        <path className="a-cursor" d="M206 134 l0 30 l8 -7 l6 13 l7 -3 l-6 -13 l11 -1 z" fill={INK} stroke="#fff" strokeWidth="2.5" />
    </Svg>
);
const feed = [['Vehicle', 'Booked', '#dbe6fb', BLUE], ['Room', 'Reserved', '#ffe6cc', ORANGE], ['Payment', 'Received', '#cfeefd', SKY]];
const Mobile = () => (
    <Svg box="36 4 168 332">
        <rect x="42" y="10" width="156" height="320" rx="24" fill={INK} /><rect x="49" y="17" width="142" height="306" rx="18" fill="#fff" />
        <clipPath id="a-screen"><rect x="49" y="17" width="142" height="306" rx="18" /></clipPath>
        <g clipPath="url(#a-screen)">
            <g className="a-feed">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const [a, b, f, c] = feed[i % 3];
                    return <g key={i} transform={`translate(0 ${44 + i * 92})`}><rect x="59" width="122" height="80" rx="4" fill={f} /><rect x="71" y="14" width="9" height="52" fill={c} /><T x={92} y={35} s={18}>{a}</T><T x={92} y={58} s={15} w={500} c="#33436b">{b}</T></g>;
                })}
            </g>
            <rect x="49" y="17" width="142" height="26" fill="#fff" />
        </g>
        <rect x="98" y="24" width="44" height="11" rx="5.5" fill={INK} />
    </Svg>
);
const nodes = [[90, 44, 'Inventory', SKY], [90, 156, 'HR & Payroll', ORANGE], [430, 44, 'Finance', '#16a34a'], [430, 156, 'Workflows', BLUE]];
const Erp = () => (
    <Svg box="10 4 500 192">
        {nodes.map(([x, y, t, c], i) => (
            <g key={t}>
                <path d={`M${x} ${y} L260 100`} stroke="#c3d3f3" strokeWidth="4" />
                <path className="a-flow" d={i % 2 ? `M260 100 L${x} ${y}` : `M${x} ${y} L260 100`} stroke={BLUE} strokeWidth="6" strokeDasharray="14 400" />
                <rect x={x - 76} y={y - 28} width="152" height="56" rx="4" fill="#fff" stroke="#c3d3f3" strokeWidth="2" /><rect x={x - 76} y={y - 28} width="9" height="56" fill={c} />
                <T x={x - 54} y={y + 7} s={19}>{t}</T>
            </g>
        ))}
        <rect x="206" y="58" width="108" height="84" rx="4" fill={INK} /><T x={260} y={112} s={33} c="#fff" a="middle" w={700}>ERP</T>
    </Svg>
);
const Growth = () => (
    <Svg box="10 4 240 166">
        {[['SEO', 44], ['SMO', 62], ['PPC', 82], ['Growth', 112]].map(([t, h], i) => <g key={t}><rect className="a-bar" style={{ '--d': i }} x={16 + i * 58} y={142 - h} width="50" height={h} fill={INK} opacity={0.25 + i * 0.25} /><T x={41 + i * 58} y={163} s={15} a="middle">{t}</T></g>)}
        <path className="a-line" pathLength="1" d="M20 86 L99 66 L157 46 L236 14" fill="none" stroke="#fff" strokeWidth="5" />
    </Svg>
);
const Shop = ({ x, y, k }) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
        <rect width="176" height="112" fill="#8fd0fb" /><rect x="24" y="40" width="128" height="72" fill="#fff" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${16 + i * 24} 20 h24 v26 a12 12 0 0 1 -24 0 z`} fill={i % 2 ? '#fff' : ORANGE} />)}
        <rect x="38" y="70" width="54" height="42" fill={BLUE} /><rect x="106" y="66" width="32" height="46" fill={INK} />
    </g>
);
const Site = () => (
    <Svg box="0 4 600 192">
        <rect x="10" y="14" width="430" height="172" rx="4" fill="#fff" /><T x={30} y={43} s={18} w={700}>Your Business</T>
        {['Home', 'Services', 'Contact'].map((t, i) => <T key={t} x={[262, 312, 380][i]} y={42} s={14} w={500} c={MUTE}>{t}</T>)}
        <T x={30} y={92} s={27} w={700}>Open for</T><T x={30} y={122} s={27} w={700}>business</T>
        <g className="a-press"><rect x="30" y="138" width="112" height="34" rx="3" fill={ORANGE} /><T x={86} y={161} s={16} a="middle">Contact Us</T></g>
        <Shop x={246} y={60} k={1} />
        <rect x="484" y="10" width="104" height="180" rx="16" fill={INK} /><rect x="490" y="16" width="92" height="168" rx="11" fill="#fff" />
        <T x={500} y={40} s={11} w={700}>Your Business</T><Shop x={499} y={50} k={0.42} /><T x={500} y={120} s={16} w={700}>Open for</T><T x={500} y={137} s={16} w={700}>business</T>
        <g className="a-press"><rect x="500" y="148" width="72" height="24" rx="3" fill={ORANGE} /><T x={536} y={164} s={12} a="middle">Contact Us</T></g>
    </Svg>
);

const arts = { custom: Custom, web: Web, mobile: Mobile, erp: Erp, growth: Growth, site: Site };

const ServiceArt = ({ name }) => {
    const Art = arts[name];
    return <Art />;
};

export default ServiceArt;
