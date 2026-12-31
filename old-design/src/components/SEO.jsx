import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_OG_IMAGE, getSeoForPath, SITE_URL } from '../data/seoConfig';

const upsertMeta = (attrName, attrValue, content) => {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
};

const upsertCanonical = (href) => {
    let el = document.head.querySelector('link[rel="canonical"]');
    if (!href) {
        if (el) el.remove();
        return;
    }
    if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        document.head.appendChild(el);
    }
    el.setAttribute('href', href);
};

const upsertRouteJsonLd = (schema) => {
    const selector = 'script[type="application/ld+json"][data-route-seo="true"]';
    let el = document.head.querySelector(selector);
    if (!schema) {
        if (el) el.remove();
        return;
    }
    if (!el) {
        el = document.createElement('script');
        el.setAttribute('type', 'application/ld+json');
        el.setAttribute('data-route-seo', 'true');
        document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(schema);
};

const SEO = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const seo = getSeoForPath(pathname);
        document.title = seo.title;

        upsertMeta('name', 'description', seo.description);
        upsertMeta('name', 'keywords', seo.keywords);
        upsertMeta('name', 'robots', seo.robots);
        upsertCanonical(seo.canonical);

        upsertMeta('property', 'og:type', seo.ogType || 'website');
        upsertMeta('property', 'og:title', seo.title);
        upsertMeta('property', 'og:description', seo.description);
        upsertMeta('property', 'og:url', seo.canonical || `${SITE_URL}${pathname}`);
        upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);

        upsertMeta('name', 'twitter:title', seo.title);
        upsertMeta('name', 'twitter:description', seo.description);
        upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

        upsertRouteJsonLd(seo.jsonLd);
    }, [pathname]);

    return null;
};

export default SEO;
