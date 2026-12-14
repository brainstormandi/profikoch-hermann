import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteSeo } from '../data/seoRoutes';

export const ScrollManager = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const seo = getRouteSeo(pathname);
        document.title = seo.title;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.setAttribute('content', seo.description);
        }

        const canonicalLink = document.querySelector('link[rel="canonical"]');
        if (canonicalLink) {
            canonicalLink.setAttribute('href', seo.canonical);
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
