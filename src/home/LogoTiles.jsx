import React from 'react';

// The window from the FutureSoft logo, blown up: tiles that open out to the right.
const xs = [0, 9.5, 21.5, 35, 51, 67.5, 84, 100];
const top = (x) => Math.max(0, 15 - x * 0.42);
const y = (x, r) => top(x) + ((100 - 2 * top(x)) * r) / 3;
const tint = (c, r) => (c === 0 ? ['#f58a1f', '#c5daff', '#16924a'][r] : '#2563EB');

const LogoTiles = () => (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {xs.slice(0, -1).map((x, c) => [0, 1, 2].map((r) => {
            const a = x + 0.22, b = xs[c + 1] - 0.22;
            return <path key={`${c}${r}`} style={{ '--d': c + r }} fill={tint(c, r)} d={`M${a} ${y(a, r) + 0.4} L${b} ${y(b, r) + 0.4} L${b} ${y(b, r + 1) - 0.4} L${a} ${y(a, r + 1) - 0.4} Z`} />;
        }))}
    </svg>
);

export default LogoTiles;
