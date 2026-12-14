import { FAQS, type FaqItem } from './faqs';
import { IMPRESSIONS } from './impressions';
import { KOCH_GESUCHT_FAQS } from './kochGesuchtContent';
import { REGIONS, type RegionData } from './regions';
import { EMAIL, LAST_UPDATED, PHONE_HREF, PORTRAIT_OG, SITE_NAME, SITE_URL } from './site';

export interface RouteSeo {
    path: string;
    title: string;
    description: string;
    keywords: string;
    canonical: string;
    schema: Record<string, unknown>;
}

const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SHARED_ADDRESS = {
    '@type': 'PostalAddress',
    streetAddress: 'Wiesenbach 6',
    addressLocality: 'St. Peter in der Au',
    postalCode: '3352',
    addressCountry: 'AT',
};

const SHARED_AREA_SERVED = [
    { '@type': 'AdministrativeArea', name: 'Wien' },
    { '@type': 'AdministrativeArea', name: 'Niederösterreich' },
    { '@type': 'AdministrativeArea', name: 'Oberösterreich' },
    { '@type': 'AdministrativeArea', name: 'Salzburg' },
    { '@type': 'AdministrativeArea', name: 'Tirol' },
    { '@type': 'AdministrativeArea', name: 'Vorarlberg' },
    { '@type': 'AdministrativeArea', name: 'Kärnten' },
    { '@type': 'AdministrativeArea', name: 'Steiermark' },
    { '@type': 'AdministrativeArea', name: 'Burgenland' },
    { '@type': 'Country', name: 'Österreich' },
];

const SHARED_OFFER_CATALOG = {
    '@type': 'OfferCatalog',
    name: 'Leistungen für Hotellerie & Gastronomie in Österreich',
    itemListElement: [
        {
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                name: 'Mietkoch & kurzfristige Küchenunterstützung',
                url: `${SITE_URL}/koch-gesucht`,
                description:
                    'Schnelle Hilfe bei Personalausfall, Krankenstand, Urlaubsvertretung, Saisonspitzen, Banketts und temporärer Küchenleitung für Hotels und Restaurants in Österreich – von einzelnen Tagen bis zur ganzen Saison.',
            },
        },
        {
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                name: 'Küchenmanagement & Prozessoptimierung',
                description:
                    'Strukturierte Küchenabläufe, Stationsaufbau, Mise-en-place-Standards, Teambildung und Entlastung für bestehende Küchenteams.',
            },
        },
        {
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                name: 'HACCP & Hygienekonzepte',
                description:
                    'Rechtssichere Risikoanalyse, Kontroll- und Reinigungspläne sowie praxisnahe Mitarbeiterschulung.',
            },
        },
        {
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                name: 'Menüplanung, Kalkulation & Küchenkonzepte',
                description:
                    'Wirtschaftliche Speisekarten- und Menüplanung, Wareneinsatz-Optimierung, Reduktion von Food Waste und praxistaugliche Arbeitskonzepte.',
            },
        },
    ],
};

const buildOrganizationNode = () => ({
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/bilder/logo.webp`,
        width: 180,
        height: 100,
    },
    image: PORTRAIT_OG,
    telephone: PHONE_HREF.replace('tel:', ''),
    email: EMAIL,
    priceRange: 'Laut Vereinbarung',
    knowsLanguage: 'de-AT',
    description:
        'Schnelle und verlässliche Küchenunterstützung als Mietkoch und geprüfter Küchenmeister für Hotels und Restaurants sowie professionelles Küchenmanagement, HACCP-Beratung und Menüplanung österreichweit in allen 9 Bundesländern (Wien, Niederösterreich, Oberösterreich, Salzburg, Tirol, Vorarlberg, Kärnten, Steiermark und Burgenland).',
    address: SHARED_ADDRESS,
    geo: {
        '@type': 'GeoCoordinates',
        latitude: 48.0458,
        longitude: 14.6247,
    },
    founder: { '@id': PERSON_ID },
    areaServed: SHARED_AREA_SERVED,
    hasOfferCatalog: SHARED_OFFER_CATALOG,
});

const buildPersonNode = () => ({
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Hermann Stöger',
    jobTitle: 'Geprüfter Küchenmeister, Mietkoch & Gastronomieberater',
    url: `${SITE_URL}/`,
    image: PORTRAIT_OG,
    telephone: PHONE_HREF.replace('tel:', ''),
    email: EMAIL,
    description:
        'Geprüfter Küchenmeister mit über 40 Jahren Erfahrung in Küche, Organisation und Führung, ehemaliges Mitglied der österreichischen Koch-Nationalmannschaft, ausgezeichnet mit 13/20 Punkten im Gault Millau.',
    award: [
        'Geprüfter Küchenmeister (WIFI Salzburg)',
        '13 von 20 Punkten im Gault Millau (Restaurant Haller, Maria Alm)',
        'Mehrfache Gold- und Silbermedaillen bei internationalen Kochbewerben (Koch-Nationalteam)',
    ],
    knowsAbout: [
        'Mietkoch für Hotels und Restaurants',
        'Temporäre Küchenleitung',
        'Küchenmanagement',
        'HACCP-Hygiene',
        'Menüplanung und Kalkulation',
        'Saisonale Hotelküche und Bankett',
    ],
});

const buildWebSiteNode = () => ({
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Hermann Stöger | Mietkoch, Küchenmanagement & HACCP',
    inLanguage: 'de-AT',
    publisher: { '@id': ORG_ID },
});

const buildImageGalleryNode = (canonical: string) => ({
    '@type': 'ImageGallery',
    '@id': `${canonical}#gallery`,
    name: 'Impressionen aus Küche, Pass und Bankett – Hermann Stöger',
    image: IMPRESSIONS.map((photo) => ({
        '@type': 'ImageObject',
        contentUrl: `${SITE_URL}${photo.src}`,
        url: `${SITE_URL}${photo.src}`,
        name: photo.caption,
        description: photo.alt,
        width: photo.width,
        height: photo.height,
    })),
});

const buildFaqNode = (canonical: string, faqs: FaqItem[]) => ({
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
        },
    })),
});

const buildBreadcrumbNode = (items: { name: string; item: string }[]) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: entry.item,
    })),
});

const buildRegionSeo = (region: RegionData): RouteSeo => {
    const canonical = `${SITE_URL}${region.path}`;
    return {
        path: region.path,
        title: region.metaTitle,
        description: region.metaDescription,
        keywords: region.keywords,
        canonical,
        schema: {
            '@context': 'https://schema.org',
            '@graph': [
                buildWebSiteNode(),
                buildOrganizationNode(),
                buildPersonNode(),
                {
                    '@type': 'WebPage',
                    '@id': `${canonical}#webpage`,
                    url: canonical,
                    name: region.metaTitle,
                    description: region.metaDescription,
                    dateModified: LAST_UPDATED,
                    inLanguage: 'de-AT',
                    isPartOf: { '@id': WEBSITE_ID },
                    about: { '@id': ORG_ID },
                    primaryImageOfPage: {
                        '@type': 'ImageObject',
                        url: PORTRAIT_OG,
                    },
                },
                {
                    '@type': 'Service',
                    '@id': `${canonical}#service`,
                    name: `Mietkoch & Küchenunterstützung in ${region.name}`,
                    serviceType: 'Mietkoch / Temporäre Küchenunterstützung für Hotellerie & Gastronomie',
                    provider: { '@id': ORG_ID },
                    url: canonical,
                    description: region.metaDescription,
                    areaServed: [
                        { '@type': 'AdministrativeArea', name: region.name },
                        ...region.destinations.map((d) => ({
                            '@type': 'Place',
                            name: d.name,
                        })),
                    ],
                },
                buildBreadcrumbNode([
                    { name: 'Startseite', item: `${SITE_URL}/` },
                    { name: 'Koch gesucht?', item: `${SITE_URL}/koch-gesucht` },
                    { name: region.title, item: canonical },
                ]),
                buildFaqNode(canonical, region.faqs),
            ],
        },
    };
};

export const ROUTE_SEO_LIST: RouteSeo[] = [
    {
        path: '/',
        title: 'Hermann Stöger | Mietkoch, Küchenmanagement & HACCP',
        description:
            'Koch gesucht für Hotel oder Restaurant? Mietkoch & Küchenmeister Hermann Stöger hilft österreichweit – plus Küchenmanagement & HACCP Beratung.',
        keywords:
            'Koch gesucht, Hotel sucht Koch, Restaurant sucht Koch, Mietkoch, Profikoch auf Zeit, Küchenmeister, Küchenunterstützung, Wien, Niederösterreich, Oberösterreich, Salzburg, Tirol, Vorarlberg, Kärnten, Steiermark, Burgenland, Österreich, Küchenmanagement, HACCP Beratung, Menüplanung',
        canonical: `${SITE_URL}/`,
        schema: {
            '@context': 'https://schema.org',
            '@graph': [
                buildWebSiteNode(),
                buildOrganizationNode(),
                buildPersonNode(),
                {
                    '@type': 'WebPage',
                    '@id': `${SITE_URL}/#webpage`,
                    url: `${SITE_URL}/`,
                    name: 'Hermann Stöger | Mietkoch, Küchenmanagement & HACCP',
                    description:
                        'Koch gesucht für Hotel oder Restaurant? Mietkoch & Küchenmeister Hermann Stöger hilft österreichweit – plus Küchenmanagement & HACCP Beratung.',
                    dateModified: LAST_UPDATED,
                    inLanguage: 'de-AT',
                    isPartOf: { '@id': WEBSITE_ID },
                    about: { '@id': ORG_ID },
                    primaryImageOfPage: {
                        '@type': 'ImageObject',
                        url: PORTRAIT_OG,
                    },
                },
                buildImageGalleryNode(`${SITE_URL}/`),
                buildFaqNode(`${SITE_URL}/`, FAQS),
            ],
        },
    },
    {
        path: '/koch-gesucht',
        title: 'Koch gesucht? Mietkoch für Hotels & Restaurants Österreich',
        description:
            'Hotel oder Restaurant sucht dringend einen Koch? Küchenmeister Hermann Stöger springt österreichweit in allen 9 Bundesländern in wenigen Tagen ein.',
        keywords:
            'Koch gesucht, Hotelier sucht dringend Koch, Restaurant sucht dringend Koch, Mietkoch Österreich, Mietkoch Wien, Mietkoch Tirol, Mietkoch Salzburg, Profikoch auf Zeit, Notfall Koch Hotel, Saisonkoch Österreich, Küchenmeister auf Zeit',
        canonical: `${SITE_URL}/koch-gesucht`,
        schema: {
            '@context': 'https://schema.org',
            '@graph': [
                buildWebSiteNode(),
                buildOrganizationNode(),
                buildPersonNode(),
                {
                    '@type': 'WebPage',
                    '@id': `${SITE_URL}/koch-gesucht#webpage`,
                    url: `${SITE_URL}/koch-gesucht`,
                    name: 'Koch gesucht? Mietkoch für Hotels & Restaurants Österreich',
                    description:
                        'Kurzfristige Küchenunterstützung durch Mietkoch und Küchenmeister Hermann Stöger für Hotellerie & Gastronomie in Österreich.',
                    dateModified: LAST_UPDATED,
                    inLanguage: 'de-AT',
                    isPartOf: { '@id': WEBSITE_ID },
                    about: { '@id': ORG_ID },
                    primaryImageOfPage: {
                        '@type': 'ImageObject',
                        url: PORTRAIT_OG,
                    },
                },
                {
                    '@type': 'Service',
                    '@id': `${SITE_URL}/koch-gesucht#service`,
                    name: 'Koch gesucht – Mietkoch & temporäre Küchenunterstützung in Österreich',
                    serviceType: 'Mietkoch / Profikoch auf Zeit für Hotels und Restaurants',
                    provider: { '@id': ORG_ID },
                    url: `${SITE_URL}/koch-gesucht`,
                    areaServed: SHARED_AREA_SERVED,
                    description:
                        'Schnelle Überbrückung bei Personalausfall, Krankenstand, Saisonspitzen, Banketts und temporärer Küchenleitung in Österreich.',
                },
                buildBreadcrumbNode([
                    { name: 'Startseite', item: `${SITE_URL}/` },
                    { name: 'Koch gesucht?', item: `${SITE_URL}/koch-gesucht` },
                ]),
                buildImageGalleryNode(`${SITE_URL}/koch-gesucht`),
                buildFaqNode(`${SITE_URL}/koch-gesucht`, KOCH_GESUCHT_FAQS),
            ],
        },
    },
    ...REGIONS.map(buildRegionSeo),
    {
        path: '/impressum',
        title: 'Impressum | Hermann Stöger – Küchenmeister & Mietkoch',
        description:
            'Impressum und rechtliche Angaben von Hermann Stöger, geprüfter Küchenmeister, Mietkoch und Berater in St. Peter in der Au, Österreich.',
        keywords: 'Impressum Hermann Stöger, Küchenmeister St. Peter in der Au',
        canonical: `${SITE_URL}/impressum`,
        schema: {
            '@context': 'https://schema.org',
            '@graph': [
                buildWebSiteNode(),
                buildOrganizationNode(),
                buildBreadcrumbNode([
                    { name: 'Startseite', item: `${SITE_URL}/` },
                    { name: 'Impressum', item: `${SITE_URL}/impressum` },
                ]),
            ],
        },
    },
    {
        path: '/datenschutz',
        title: 'Datenschutz | Hermann Stöger – Küchenmeister & Mietkoch',
        description:
            'Datenschutzerklärung von Hermann Stöger, geprüfter Küchenmeister, Mietkoch und Berater für Hotellerie und Gastronomie.',
        keywords: 'Datenschutz Hermann Stöger, DSGVO Gastronomieberatung Österreich',
        canonical: `${SITE_URL}/datenschutz`,
        schema: {
            '@context': 'https://schema.org',
            '@graph': [
                buildWebSiteNode(),
                buildOrganizationNode(),
                buildBreadcrumbNode([
                    { name: 'Startseite', item: `${SITE_URL}/` },
                    { name: 'Datenschutz', item: `${SITE_URL}/datenschutz` },
                ]),
            ],
        },
    },
];

export const isKnownRoute = (pathname: string): boolean => {
    const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    return ROUTE_SEO_LIST.some((r) => r.path === normalized);
};

export const getRouteSeo = (pathname: string): RouteSeo => {
    const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    return ROUTE_SEO_LIST.find((r) => r.path === normalized) || ROUTE_SEO_LIST[0];
};
