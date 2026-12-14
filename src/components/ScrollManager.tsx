import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteSeo, isKnownRoute } from '../data/seoRoutes';

const setMetaAttribute = (selector: string, attribute: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
        el.setAttribute(attribute, value);
    }
};

export const ScrollManager = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const known = isKnownRoute(pathname);
        const seo = getRouteSeo(pathname);

        document.title = known
            ? seo.title
            : 'Seite nicht gefunden | Hermann Stöger – Küchenmeister & Mietkoch';

        setMetaAttribute('meta[name="description"]', 'content', seo.description);
        setMetaAttribute('meta[name="keywords"]', 'content', seo.keywords);
        setMetaAttribute(
            'meta[name="robots"]',
            'content',
            known
                ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
                : 'noindex, follow'
        );

        setMetaAttribute('link[rel="canonical"]', 'href', seo.canonical);
        setMetaAttribute('link[rel="alternate"][hreflang="de-AT"]', 'href', seo.canonical);
        setMetaAttribute('link[rel="alternate"][hreflang="x-default"]', 'href', seo.canonical);

        setMetaAttribute('meta[property="og:url"]', 'content', seo.canonical);
        setMetaAttribute('meta[property="og:title"]', 'content', seo.title);
        setMetaAttribute('meta[property="og:description"]', 'content', seo.description);

        setMetaAttribute('meta[name="twitter:url"]', 'content', seo.canonical);
        setMetaAttribute('meta[name="twitter:title"]', 'content', seo.title);
        setMetaAttribute('meta[name="twitter:description"]', 'content', seo.description);

        const ldScript = document.querySelector('script[type="application/ld+json"]');
        if (ldScript) {
            ldScript.textContent = known ? JSON.stringify(seo.schema) : '{}';
        }

        if (hash) {
            const targetId = hash.replace('#', '');
            const timer = window.setTimeout(() => {
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                }
            }, 80);
            return () => window.clearTimeout(timer);
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, [pathname, hash]);

    return null;
};
