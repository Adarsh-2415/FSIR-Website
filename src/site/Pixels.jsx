import React from 'react';

const fills = { b: '#2563EB', s: '#5cc4f8', o: '#f58a1f', w: '#ffffff' };

// A grid of squares; when the drawing changes the squares recolour in a sweep.
const Pixels = ({ art, empty = '#1a2850', className = '' }) => {
    const rows = art.split('/');
    return (
        <svg className={`p-pixels ${className}`} viewBox={`0 0 ${rows[0].length * 10} ${rows.length * 10}`} aria-hidden="true">
            {rows.map((r, y) => [...r].map((c, x) => <rect key={`${x}-${y}`} x={x * 10 + 0.6} y={y * 10 + 0.6} width="8.8" height="8.8" rx="2" style={{ fill: fills[c] || empty, '--d': x + y }} />))}
        </svg>
    );
};

export default Pixels;
