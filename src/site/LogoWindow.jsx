import React from 'react';

// The FutureSoft window. Mission: its tiles fly in and lock together. Vision: the sun comes up behind it.
const tiles = [
    ['M0 18 L26 12 V38 L0 40 Z', '#f58a1f', -40, -30], ['M0 44 L26 42 V70 L0 68 Z', '#fff', -60, 0], ['M0 72 L26 74 V102 L0 96 Z', '#16924a', -40, 34],
    ['M31 11 L62 4 V35 L31 37.5 Z', '#2563EB', -10, -50], ['M31 41.5 L62 40 V73 L31 70.5 Z', '#2563EB', 0, 46], ['M31 74.5 L62 77 V110 L31 103 Z', '#2563EB', -12, 50],
    ['M67 3 L106 -6 V31.5 L67 34.5 Z', '#2563EB', 50, -40], ['M67 39.5 L106 37 V77 L67 74 Z', '#2563EB', 64, 0], ['M67 78.5 L106 82 V120 L67 111 Z', '#2563EB', 50, 40],
];

const LogoWindow = ({ sunrise }) => (
    <svg viewBox="-4 -10 114 134" aria-hidden="true" data-play>
        {sunrise ? (
            <>
                <clipPath id="p-panes">{tiles.map(([d]) => <path key={d} d={d} />)}</clipPath>
                <g clipPath="url(#p-panes)">
                    <rect x="-4" y="-10" width="114" height="134" fill="#0b1633" /><rect className="z-day" x="-4" y="-10" width="114" height="134" fill="#5fb8f8" />
                    <circle className="z-sun" cx="58" cy="58" r="24" fill="#f58a1f" />
                    <path d="M-4 88 L22 74 L46 90 L74 68 L112 90 V126 H-4 Z" fill="#2563EB" /><path d="M-4 102 L34 92 L70 106 L112 96 V126 H-4 Z" fill="#0b1633" />
                </g>
            </>
        ) : tiles.map(([d, f, x, y], i) => <path key={d} className="z-tile" style={{ '--x': `${x}px`, '--y': `${y}px`, '--d': i }} d={d} fill={f} />)}
    </svg>
);

export default LogoWindow;
