import React from 'react';

// Drawn screens for the four projects, with words from the work each one does.
const INK = '#0b1633', BLUE = '#2563EB', SKY = '#12a4f4', ORANGE = '#f58a1f', PALE = '#dbe6fb', GREEN = '#16a34a';
const Tag = ({ x, y, children, c = INK, a }) => <text x={x} y={y} fontSize="19" fontWeight="600" fill={c} textAnchor={a}>{children}</text>;

const Small = ({ x, y, children, c = '#4a5878', s = 16, w = 500 }) => <text x={x} y={y} fontSize={s} fontWeight={w} fill={c}>{children}</text>;
const Paper = ({ x, y, c, t, s, className }) => (
    <g className={className}><g transform={`translate(${x} ${y})`}>
        <rect width="150" height="92" rx="4" fill="#fff" stroke="#cfdbf3" strokeWidth="2" />
        <rect width="8" height="92" fill={c} /><Small x={22} y={38} s={18} w={600} c={INK}>{t}</Small><Small x={22} y={66}>{s}</Small>
    </g></g>
);
const Tender = () => (
    <>
        <rect x="20" y="40" width="600" height="460" rx="6" fill="#fff" />
        <Tag x={50} y={90}>Tender publishing</Tag><Tag x={590} y={90} a="end">Vendor evaluation</Tag>
        {[50, 235, 420].map((x, i) => <rect key={x} x={x} y="112" width="170" height="358" rx="4" fill={['#eef4ff', '#e2ecff', '#fff0df'][i]} />)}
        <Paper x={60} y={124} c={SKY} t="Lab items" s="Uploaded" /><Paper x={60} y={344} c={BLUE} t="Stationery" s="Uploaded" /><Paper x={245} y={234} c={ORANGE} t="IT hardware" s="Quotations" /><Paper x={245} y={124} c={BLUE} t="Civil works" s="Approvals" /><Paper x={430} y={344} c={GREEN} t="Furniture" s="PO generated" />
        <Paper x={60} y={234} c={ORANGE} t="Security" s="In progress" className="w-doc" />
    </>
);

const people = [[320, 150], [320, 270]];
const Resources = () => (
    <>
        <rect x="20" y="40" width="600" height="460" rx="6" fill="#fff" />
        <Tag x={50} y={92}>Requisition requests</Tag><Tag x={590} y={92} a="end">Automated allotments</Tag>
        {[0, 1, 2].map((i) => <g key={i}><rect x="50" y={130 + i * 112} width="150" height="88" rx="4" fill="#eef4ff" /><rect x="50" y={130 + i * 112} width="8" height="88" fill={[ORANGE, SKY, BLUE][i]} /><Small x={72} y={168 + i * 112} s={19} w={600} c={INK}>{['Software', 'Storage', 'Compute'][i]}</Small><Small x={72} y={196 + i * 112}>Requested</Small></g>)}
        {[0, 1, 2].map((i) => <path key={i} d={`M200 ${174 + i * 112} C250 ${174 + i * 112} 250 286 290 286`} fill="none" stroke={PALE} strokeWidth="5" />)}
        {[0, 1, 2].map((i) => <path key={i} className="w-run" style={{ '--d': i }} pathLength="100" d={`M200 ${174 + i * 112} C250 ${174 + i * 112} 250 286 290 286`} fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" />)}
        <rect x="280" y="130" width="84" height="312" rx="42" fill={INK} />
        {[...people, [320, 390]].map(([x, y], i) => <g key={y} className="w-ok" style={{ '--d': i }}><circle cx="322" cy={y + 28} r="28" fill={BLUE} /><path d={`M${x - 9} ${y + 29} l8 8 l14 -16`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>)}
        <path d="M364 286 L408 286" stroke={BLUE} strokeWidth="5" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} className={i % 3 ? 'w-cell' : ''} style={{ '--d': i }} x={412 + (i % 4) * 46} y={174 + Math.floor(i / 4) * 58} width="38" height="48" rx="4" fill={i % 3 ? [BLUE, SKY, ORANGE][i % 3 === 1 ? 0 : i % 2 ? 2 : 1] : PALE} />)}
        <text x="322" y="482" fontSize="17" fontWeight="600" fill={INK} textAnchor="middle">Multi-level approvals</text>
    </>
);

const stays = [[0, 0, 3, BLUE], [0, 4, 2, ORANGE], [1, 1, 4, SKY], [2, 0, 2, ORANGE], [2, 3, 3, BLUE], [3, 2, 3, INK], [4, 0, 4, BLUE], [4, 5, 1, SKY]];
const Guest = () => (
    <>
        <rect x="20" y="40" width="600" height="460" rx="6" fill="#fff" />
        <Tag x={50} y={92}>Reservations</Tag><rect x="452" y="68" width="138" height="38" rx="4" fill={INK} /><text x="521" y="93" fontSize="17" fontWeight="600" fill="#fff" textAnchor="middle">Check-in/out</text>
        {[0, 1, 2, 3, 4, 5].map((c) => <Small key={c} x={148 + c * 76} y={144} w={600}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][c]}</Small>)}
        {[0, 1, 2, 3, 4].map((r) => (
            <g key={r}>
                <rect x="50" y={164 + r * 62} width="64" height="44" rx="4" fill="#ffe6cc" /><path d={`M66 ${194 + r * 62} v-14 M66 ${188 + r * 62} h32 v6 M66 ${182 + r * 62} h32`} stroke={ORANGE} strokeWidth="4" fill="none" strokeLinecap="round" />
                {[0, 1, 2, 3, 4, 5].map((c) => <rect key={c} x={130 + c * 76} y={164 + r * 62} width="70" height="44" rx="4" fill="#f1f5fd" />)}
            </g>
        ))}
        {stays.map(([r, c, n, col], i) => <g key={i} className="w-stay" style={{ '--d': i }}><rect x={130 + c * 76} y={164 + r * 62} width={n * 76 - 6} height="44" rx="4" fill={col} />{n > 1 && <Small x={142 + c * 76} y={192 + r * 62} s={18} w={600} c={col === ORANGE || col === SKY ? INK : '#fff'}>{i % 3 === 1 ? 'Billing' : i % 2 ? 'Checked in' : 'Reserved'}</Small>}</g>)}
    </>
);

const roadA = 'M20 390 H170 Q200 390 200 360 V230 Q200 200 230 200 H410 Q440 200 440 170 V40';
const roadB = 'M620 330 H350 Q320 330 320 360 V500';
const Transport = () => (
    <>
        <clipPath id="w-map"><rect x="20" y="40" width="600" height="460" rx="6" /></clipPath>
        <g clipPath="url(#w-map)">
            <rect x="20" y="40" width="600" height="460" fill="#eaf1ff" />
            <rect x="40" y="60" width="130" height="110" rx="4" fill="#cfe0ff" /><rect x="232" y="60" width="170" height="106" rx="4" fill="#c9efd8" /><rect x="474" y="60" width="130" height="180" rx="4" fill="#cfe0ff" />
            <rect x="40" y="232" width="126" height="124" rx="4" fill="#ffe1c2" /><rect x="236" y="236" width="190" height="62" rx="4" fill="#cfe0ff" /><path d="M20 440 Q160 420 290 470 V520 H20 z" fill="#b5e2fb" />
            {[roadA, roadB, 'M440 200 V330', 'M200 230 V360'].map((d) => <path key={d} d={d} fill="none" stroke="#fff" strokeWidth="34" />)}
            <path d={roadA} fill="none" stroke={BLUE} strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
            <path d={roadB} fill="none" stroke={ORANGE} strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
            {[[roadA, BLUE, 9, 0], [roadA, INK, 9, -4.5], [roadB, ORANGE, 6, 0]].map(([d, c, s, b]) => (
                <g key={c}>
                    <rect x="-22" y="-13" width="44" height="26" rx="4" fill={c} /><rect x="4" y="-9" width="9" height="18" rx="3" fill="#fff" opacity=".85" />
                    <animateMotion dur={`${s}s`} begin={`${b}s`} repeatCount="indefinite" rotate="auto" path={d} />
                </g>
            ))}
            <rect x="370" y="372" width="230" height="108" rx="4" fill="#fff" /><Tag x={390} y={406}>Fleet tracking</Tag>
            {[[SKY, 'Vehicle booked'], [ORANGE, 'Driver allotted']].map(([c, w], i) => <g key={c}><circle cx="398" cy={430 + i * 26} r="7" fill={c} /><Small x={414} y={436 + i * 26} c={INK}>{w}</Small></g>)}
        </g>
    </>
);

const arts = { tender: Tender, resources: Resources, guest: Guest, transport: Transport };
const WorkArt = ({ name, label }) => {
    const Art = arts[name];
    return <svg viewBox="0 0 640 540" role="img" aria-label={label} data-play><Art /></svg>;
};

export default WorkArt;
