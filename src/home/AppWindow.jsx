import React from 'react';

// The software drawn in the hero: a sketch, a finished interface and a layer of code,
// all on one 1600 x 1000 grid so they line up. Words come from the project descriptions.
const BLUE = '#2563EB', NAVY = '#0b1633', SKY = '#12a4f4', ORANGE = '#f58a1f', GREEN = '#16a34a', SOFT = '#dbe6fb', LINE = '#e3e9f4';

const cards = [[260, 116, 840, 210], [260, 356, 840, 594], [1130, 116, 430, 400], [1130, 546, 430, 404]];
const nodes = [340, 563, 787, 1010];
const rows = [[230, 120, GREEN], [300, 90, ORANGE], [190, 140, BLUE], [270, 110, GREEN], [220, 80, ORANGE], [310, 130, BLUE]];
const bars = [90, 140, 110, 190, 160, 230, 262];
const steps = ['Uploads', 'Quotations', 'Approvals', 'PO generation', 'Invoicing', 'Vendor management'];
const inks = ['#6ea8ff', '#ffffff', '#ffb066', '#7fd6a0'];
const code = [ // [indent, [text, ink] ...]
    [0, ['const ', 0], ['tender ', 1], ['= ', 0], ['await ', 0], ['publish', 2], ['({', 1]],
    [1, ['title: ', 1], ["'Tender Management System'", 3], [',', 1]],
    [1, ['client: ', 1], ["'IIT Roorkee'", 3], [',', 1]],
    [0, ['});', 1]],
    [0],
    [0, ['for ', 0], ['(', 1], ['const ', 0], ['quote ', 1], ['of ', 0], ['tender.quotations) {', 1]],
    [1, ['await ', 0], ['requestApproval', 2], ['(quote);', 1]],
    [0, ['}', 1]],
    [0],
    [0, ['const ', 0], ['vendor ', 1], ['= ', 0], ['evaluate', 2], ['(tender.quotations);', 1]],
    [0, ['await ', 0], ['createPurchaseOrder', 2], ['(tender, vendor);', 1]],
    [0, ['await ', 0], ['sendInvoice', 2], ['(vendor);', 1]],
    [0],
    [0, ['export default ', 0], ['tender;', 1]],
];
// the tiles of the FutureSoft logo
const Mark = () => (
    <g fill={SKY}>
        <path d="M0 9 L13 6 V19 L0 20 Z" fill={ORANGE} /><path d="M0 37 L13 38 V51 L0 48 Z" fill={GREEN} />
        <path d="M16 5.5 L31 2.5 V17.5 L16 18.5 Z M34 2 L52 -1 V16 L34 17 Z M16 22 L31 21 V35.5 L16 35 Z M34 20.5 L52 19.5 V37 L34 36 Z M16 38.5 L31 39.5 V54.5 L16 51.5 Z M34 40 L52 41 V58 L34 55 Z" />
    </g>
);

export const AppWindow = () => (
    <svg className="h-app" viewBox="0 0 1600 1000" aria-hidden="true">
        <defs>
            <clipPath id="h-clip-ui"><rect className="clip-ui" x="0" y="0" width="1600" height="1000" /></clipPath>
            <clipPath id="h-clip-code"><rect className="clip-code" x="0" y="0" width="0" height="1000" /></clipPath>
            <clipPath id="h-clip-win"><rect width="1600" height="1000" rx="10" /></clipPath>
        </defs>
        <g clipPath="url(#h-clip-win)">
            <rect width="1600" height="1000" fill="#fff" />

            <g className="sk" fill="none" stroke="#8fa3c8" strokeWidth="4" strokeLinecap="round">
                <path pathLength="1" d="M0 77 Q800 72 1600 78" />
                <path pathLength="1" d="M221 76 Q216 540 222 1000" />
                {cards.map(([x, y, w, h]) => (
                    <path key={`${x}${y}`} pathLength="1" d={`M${x + 4} ${y - 3} L${x + w + 5} ${y + 3} L${x + w - 3} ${y + h + 4} L${x - 4} ${y + h - 2} Z`} />
                ))}
                {nodes.map((x) => <circle key={x} pathLength="1" cx={x} cy="225" r="25" />)}
                <path pathLength="1" d="M366 228 L984 222" />
                {rows.map((r, i) => <path key={i} pathLength="1" d={`M300 ${488 + i * 78} q 200 -7 ${380 + r[0]} 2`} />)}
                {bars.map((b, i) => <path key={i} pathLength="1" d={`M${1180 + i * 50} 480 l2 ${-b}`} />)}
                <circle pathLength="1" cx="1262" cy="762" r="92" />
                {[0, 1, 2, 3, 4].map((i) => <path key={i} pathLength="1" d={`M44 ${150 + i * 66} q 60 5 128 -2`} />)}
            </g>

            <g className="ui" clipPath="url(#h-clip-ui)">
                <rect width="1600" height="1000" fill="#f4f7fd" />
                <rect width="1600" height="76" fill="#fff" />
                <rect y="75" width="1600" height="1.5" fill={LINE} />
                <g transform="translate(40 12) scale(.92)"><Mark /></g>
                <text x="260" y="49" fontSize="31" fontWeight="600" fill={NAVY}>Tender Management System</text>
                <text x="1560" y="47" fontSize="24" fill="#51607f" textAnchor="end">IIT Roorkee</text>
                <rect y="76" width="220" height="924" fill={NAVY} />
                <rect x="0" y="116" width="220" height="58" fill={BLUE} />
                {steps.slice(0, 5).map((t, i) => <text key={t} x="36" y={154 + i * 66} fontSize="25" fontWeight={i ? 400 : 600} fill={i ? '#b7c4e6' : '#fff'}>{t}</text>)}
                {cards.map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="6" fill="#fff" stroke={LINE} strokeWidth="2" />)}

                <text x="296" y="164" fontSize="25" fontWeight="600" fill={NAVY}>Procurement lifecycle</text>
                <rect x="340" y="221" width="670" height="8" rx="4" fill={SOFT} />
                <rect className="live-line" x="340" y="221" width="670" height="8" rx="4" fill={BLUE} />
                {nodes.map((x) => <circle key={x} cx={x} cy="225" r="25" fill="#fff" stroke={SOFT} strokeWidth="6" />)}
                {nodes.map((x) => (
                    <g key={x} className="live-node">
                        <circle cx={x} cy="225" r="28" fill={BLUE} />
                        <path d={`M${x - 11} 226 l8 8 l15 -17`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                ))}
                <text x="296" y="296" fontSize="22" fill="#51607f">Tender publishing</text>
                <text x="1064" y="296" fontSize="22" fill="#51607f" textAnchor="end">Vendor evaluation</text>

                <text x="296" y="412" fontSize="25" fontWeight="600" fill={NAVY}>End-to-end tender lifecycle</text>
                {rows.map(([a, , c], i) => (
                    <g key={i} transform={`translate(0 ${450 + i * 80})`}>
                        <rect x="296" y="0" width="768" height="1.5" fill={LINE} />
                        <rect x="710" y="36" width="220" height="8" fill={SOFT} />
                        <g className="live-row">
                            <text x="296" y="49" fontSize="25" fill={NAVY}>{steps[i]}</text>
                            <rect x="710" y="36" width={a * 0.7} height="8" fill={c} />
                            <path d="M1030 40 l9 9 l18 -20" fill="none" stroke={c} strokeWidth="5" />
                        </g>
                    </g>
                ))}

                <text x="1166" y="164" fontSize="25" fontWeight="600" fill={NAVY}>Quotations</text>
                {bars.map((b, i) => (
                    <g key={i}>
                        <rect x={1166 + i * 52} y="218" width="34" height="262" rx="2" fill="#eef3fd" />
                        <rect className="live-bar" x={1166 + i * 52} y={480 - b} width="34" height={b} rx="2" fill={i === 6 ? ORANGE : BLUE} />
                    </g>
                ))}
                <text x="1166" y="596" fontSize="25" fontWeight="600" fill={NAVY}>Approvals</text>
                <circle cx="1262" cy="762" r="84" fill="none" stroke="#e6edfb" strokeWidth="34" />
                <circle className="live-ring" cx="1262" cy="762" r="84" fill="none" stroke={BLUE} strokeWidth="34" pathLength="100" strokeDasharray="72 100" transform="rotate(-90 1262 762)" />
            </g>

            <g clipPath="url(#h-clip-code)">
                <rect width="1600" height="1000" fill="#081027" />
                {code.map(([ind, ...parts], i) => (
                    <text key={i} x={130 + ind * 60} y={96 + i * 64} fontSize="36" fontFamily="Consolas, Menlo, monospace" xmlSpace="preserve">
                        <tspan x="44" fill="#4d5f92">{i + 1}</tspan>
                        {parts.map(([t, c], j) => <tspan key={j} x={j ? undefined : 130 + ind * 60} fill={inks[c]}>{t}</tspan>)}
                    </text>
                ))}
            </g>
            <rect className="scan" x="-20" y="0" width="8" height="1000" fill={ORANGE} />
        </g>
    </svg>
);

export const AppPhone = () => (
    <svg className="h-phone" viewBox="0 0 300 600" aria-hidden="true">
        <rect width="300" height="600" rx="44" fill={NAVY} />
        <rect x="12" y="12" width="276" height="576" rx="34" fill="#fff" />
        <rect x="112" y="26" width="76" height="16" rx="8" fill={NAVY} />
        <text x="34" y="92" fontSize="21" fontWeight="600" fill={NAVY}>Multi-level</text>
        <text x="34" y="118" fontSize="21" fontWeight="600" fill={NAVY}>approvals</text>
        <rect x="56" y="180" width="4" height="230" fill={SOFT} />
        {[0, 1, 2].map((i) => (
            <g key={i} className="live-ok">
                <rect x="34" y={150 + i * 100} width="232" height="80" rx="6" fill={i === 2 ? '#fff4e8' : '#eef4ff'} />
                <circle cx="66" cy={190 + i * 100} r="17" fill={i === 2 ? ORANGE : BLUE} />
                <path d={`M58 ${191 + i * 100} l6 6 l11 -12`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <text x="98" y={197 + i * 100} fontSize="21" fontWeight="600" fill={NAVY}>{['Quotations', 'PO generation', 'Invoicing'][i]}</text>
            </g>
        ))}
        <rect x="34" y="490" width="232" height="58" rx="6" fill={BLUE} /><text x="150" y="527" fontSize="22" fontWeight="600" fill="#fff" textAnchor="middle">Approvals</text>
    </svg>
);
