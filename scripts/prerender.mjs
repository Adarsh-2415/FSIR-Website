/* global process, console */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { routeSeoMap, SITE_URL } from '../src/data/seoConfig.js';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

const escapeAttr = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const escapeHtml = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const replaceTag = (html, pattern, replacement) => {
    if (!pattern.test(html)) {
        return html.replace('</head>', `  ${replacement}\n</head>`);
    }
    return html.replace(pattern, replacement);
};

const applyRouteHead = (templateHtml, routePath, seo) => {
    let html = templateHtml;

    html = replaceTag(
        html,
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(seo.title)}</title>`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*name="description"[^>]*>/i,
        `<meta name="description" content="${escapeAttr(seo.description)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*name="keywords"[^>]*>/i,
        `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*name="robots"[^>]*>/i,
        `<meta name="robots" content="${escapeAttr(seo.robots)}" />`
    );

    if (seo.canonical) {
        html = replaceTag(
            html,
            /<link\b[^>]*rel="canonical"[^>]*>/i,
            `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`
        );
    }

    html = replaceTag(
        html,
        /<meta\b[^>]*property="og:type"[^>]*>/i,
        `<meta property="og:type" content="${escapeAttr(seo.ogType || 'website')}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*property="og:url"[^>]*>/i,
        `<meta property="og:url" content="${escapeAttr(seo.canonical || `${SITE_URL}${routePath}`)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*property="og:title"[^>]*>/i,
        `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*property="og:description"[^>]*>/i,
        `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*name="twitter:title"[^>]*>/i,
        `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
    );

    html = replaceTag(
        html,
        /<meta\b[^>]*name="twitter:description"[^>]*>/i,
        `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
    );

    if (seo.jsonLd) {
        const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
        html = replaceTag(
            html,
            /<script\b[^>]*data-route-seo="true"[^>]*>[\s\S]*?<\/script>/i,
            `<script type="application/ld+json" data-route-seo="true">${safeJsonLd}</script>`
        );
    }

    return html;
};

async function prerender() {
    const templatePath = path.join(distDir, 'index.html');
    if (!fs.existsSync(templatePath)) {
        throw new Error('dist/index.html not found. Run vite build first.');
    }

    const templateHtml = fs.readFileSync(templatePath, 'utf8');

    try {
        await build({
            logLevel: 'silent',
            build: {
                ssr: 'src/entry-server.jsx',
                outDir: 'dist-ssr',
                emptyOutDir: true,
            },
        });

        const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
        const { render } = await import(serverEntryUrl);

        const routes = Object.keys(routeSeoMap);
        for (const routePath of routes) {
            const seo = routeSeoMap[routePath];
            const appHtml = render(routePath);
            let pageHtml = applyRouteHead(templateHtml, routePath, seo);
            pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

            const outFile =
                routePath === '/'
                    ? path.join(distDir, 'index.html')
                    : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

            fs.mkdirSync(path.dirname(outFile), { recursive: true });
            fs.writeFileSync(outFile, pageHtml, 'utf8');
            console.log(`Pre-rendered ${routePath} -> ${path.relative(rootDir, outFile)}`);
        }
    } finally {
        fs.rmSync(ssrOutDir, { recursive: true, force: true });
    }
}

prerender().catch((error) => {
    console.error('Pre-render failed:', error);
    process.exit(1);
});
