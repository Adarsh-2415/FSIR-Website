import React from 'react';

// A city whose floors are lines of code. Each line types itself in, from the ground up.
const floors = [3, 6, 4, 9, 5, 12, 7, 4, 10, 6, 14, 8, 5, 11, 7, 3];
const inks = ['#2563EB', '#12a4f4', '#f58a1f', '#ffffff', '#5b83f0'];
const W = 1600, H = 330, STEP = 22;

const Skyline = () => (
    <svg className="p-sky" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {floors.map((n, b) => Array.from({ length: n }, (_, f) => {
            const x = b * 100 + 6, cut = 20 + ((b * 7 + f * 13) % 5) * 10, two = (b + f) % 3 !== 0;
            return (
                <g key={`${b}-${f}`} className="p-floor" style={{ '--d': (f * 1.4 + (b % 5)).toFixed(1) }}>
                    <rect x={x} y={H - (f + 1) * STEP} width={two ? cut : 88} height="14" rx="4" fill={inks[(b * 2 + f * 3) % 5]} />
                    {two && <rect x={x + cut + 6} y={H - (f + 1) * STEP} width={82 - cut} height="14" rx="4" fill={inks[(b + f * 2 + 1) % 5]} opacity=".55" />}
                </g>
            );
        }))}
        <rect className="p-caret" x={1012} y={H - 15 * STEP - 2} width="10" height="18" fill="#fff" />
    </svg>
);

export default Skyline;
