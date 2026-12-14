import type { RegionSlug } from './regions';

export interface ImpressionPhoto {
    id: string;
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    objectPosition?: 'center' | 'top';
}

// Ordered in repeating 4-photo mosaic blocks so vertical portraits fit 1x2 slots
// and square/landscape highlights anchor 2x2 hero tiles cleanly.
export const IMPRESSIONS: ImpressionPhoto[] = [
    {
        id: 'menue-service-pass',
        src: '/bilder/impressionen/menue-service-pass-speckmantel-jus.webp',
        alt: 'Geflügelbrust im Speckmantel mit Polenta, Karotten, Brokkoli und feiner Sauce, frisch angerichtet am Küchenpass von Küchenmeister Hermann Stöger',
        caption: 'Geflügelbrust im Speckmantel – frisch angerichtet für den Menüservice',
        width: 600,
        height: 600,
    },
    {
        id: 'profikueche-am-herd',
        src: '/bilder/impressionen/hermann-stoeger-profikueche-am-herd.webp',
        alt: 'Geprüfter Küchenmeister und Mietkoch Hermann Stöger im aktiven Einsatz am Herd einer österreichischen Hotel- und Restaurantküche',
        caption: 'Küchenmeister Hermann Stöger direkt am Herd in der Profiküche',
        width: 338,
        height: 600,
        objectPosition: 'top',
    },
    {
        id: 'wildfilet-rotkraut',
        src: '/bilder/impressionen/wildfilet-rotkraut-serviettenknoedel.webp',
        alt: 'Rosa gebratenes Wildfilet mit Rotkraut, kräftigem Wildjus und geröstetem Serviettenknödel – gehobene österreichische Hotelküche',
        caption: 'Rosa gebratenes Wildfilet mit Rotkraut und geröstetem Serviettenknödel',
        width: 600,
        height: 450,
    },
    {
        id: 'saiblingsfilet-spargel',
        src: '/bilder/impressionen/saiblingsfilet-gruener-spargel-tomaten.webp',
        alt: 'Auf der Haut kross gebratenes heimisches Saiblingsfilet auf grünem Spargel mit geschmorten Tomaten – À-la-carte-Küche Österreich',
        caption: 'Auf der Haut gebratenes Saiblingsfilet mit grünem Spargel',
        width: 600,
        height: 413,
    },
    {
        id: 'kraeuterknoedel-schwammerl',
        src: '/bilder/impressionen/oesterreichische-kueche-kraeuterknoedel-schwammerlsauce.webp',
        alt: 'Hausgemachte Kräuterknödel in cremiger Schwammerlsauce – bodenständige österreichische Gasthof- und Hotelküche von Hermann Stöger',
        caption: 'Österreichische Küche: Hausgemachte Kräuterknödel in Schwammerlsauce',
        width: 600,
        height: 423,
    },
    {
        id: 'koch-nationalteam-medaillen',
        src: '/bilder/impressionen/hermann-stoeger-koch-nationalteam-medaillen.webp',
        alt: 'Küchenmeister Hermann Stöger mit Medaillen im Dress der österreichischen Koch-Nationalmannschaft',
        caption: 'Ausgezeichnete Erfahrung im österreichischen Koch-Nationalteam',
        width: 825,
        height: 1200,
        objectPosition: 'top',
    },
    {
        id: 'rinderruecken-rosa',
        src: '/bilder/impressionen/rinderruecken-rosa-jus-gemuese.webp',
        alt: 'Zweierlei vom Rind, rosa gebratener Rinderrücken und geschmortes Stück mit Püree, geschichteter Beilage und kräftigem Jus – Gourmetküche',
        caption: 'Zweierlei vom Rind – rosa gebraten und geschmort mit kräftigem Jus',
        width: 600,
        height: 552,
    },
    {
        id: 'fischfilet-kraeutersauce',
        src: '/bilder/impressionen/fischfilet-kartoffeln-kraeutersauce.webp',
        alt: 'Kross gebratenes weißes Fischfilet auf Röstkartoffeln mit feiner Kräuterbuttersauce – gehobene Restaurant- und Hotelküche',
        caption: 'Kross gebratenes Fischfilet auf Röstkartoffeln in Kräuterbuttersauce',
        width: 600,
        height: 516,
    },
    {
        id: 'fischroulade-risotto',
        src: '/bilder/impressionen/fischroulade-muscheln-safranrisotto.webp',
        alt: 'Fischroulade mit Miesmuscheln, Garnelen und cremigem Safranrisotto – moderne Fischküche für Hotels und Restaurants',
        caption: 'Fischroulade mit Miesmuscheln und Garnelen auf Safranrisotto',
        width: 600,
        height: 450,
    },
    {
        id: 'bankett-champignons',
        src: '/bilder/impressionen/bankett-gefuellte-champignons-platte.webp',
        alt: 'Bankettplatte mit gefüllten Champignons und frischen Kräutern – professionelle Bankett- und Buffetvorbereitung für Hotellerie und Events',
        caption: 'Gefüllte Champignons auf der Platte – sauber vorbereitet für Bankett & Buffet',
        width: 319,
        height: 600,
    },
    {
        id: 'bankett-panna-cotta',
        src: '/bilder/impressionen/bankett-panna-cotta-fruchtspiegel-glas.webp',
        alt: 'Dessertgläser mit Panna Cotta, Fruchtspiegel und Minze in Serie angerichtet für Hotel-Halbpension, Buffet und Bankett',
        caption: 'Panna Cotta im Glas mit Fruchtspiegel – vorbereitet für Bankett & Halbpension',
        width: 600,
        height: 338,
    },
    {
        id: 'dessert-palatschinke',
        src: '/bilder/impressionen/dessert-palatschinke-himbeeren-vanilleeis.webp',
        alt: 'Österreichisches Dessert: knusprige Palatschinke mit Himbeermark, frischen Himbeeren und Vanilleeis aus der Profiküche',
        caption: 'Goldbraune Palatschinke mit Himbeermark und Vanilleeis',
        width: 600,
        height: 450,
    },
    {
        id: 'vorspeise-tatar-terrine',
        src: '/bilder/impressionen/vorspeise-tatar-terrine-brotchips.webp',
        alt: 'Kalte Vorspeise mit feinem Tatar, weißer Terrine und gerösteten Brotchips für gehobenes À-la-carte- und Menügeschäft',
        caption: 'Feine Vorspeise: Tatar mit heller Terrine und knusprigen Brotchips',
        width: 600,
        height: 398,
    },
    {
        id: 'tranchierter-braten',
        src: '/bilder/impressionen/tranchierter-braten-kartoffelgratin.webp',
        alt: 'Rosa tranchierter Braten mit kräftiger Sauce, geschichtetem Kartoffelgratin und gegrillter Tomate – österreichische Hotel- und Restaurantküche',
        caption: 'Rosa tranchierter Braten mit Kartoffelgratin und feiner Creme',
        width: 580,
        height: 600,
    },
    {
        id: 'zweierlei-wild-kroketten',
        src: '/bilder/impressionen/zweierlei-vom-wild-rotkraut-kroketten.webp',
        alt: 'Zweierlei vom Wild – rosa gebratenes Filet und geschmortes Ragout mit Rotkraut und knusprigen Kroketten für Saison- und Herbstmenüs',
        caption: 'Zweierlei vom Wild mit Rotkraut und knusprigen Kroketten',
        width: 600,
        height: 496,
    },
    {
        id: 'blaetterteig-pastete',
        src: '/bilder/impressionen/blaetterteig-pastete-kraeutersauce.webp',
        alt: 'Klassisches Küchenhandwerk: goldbraun gebackene Blätterteigpastete mit cremiger Sauce und Schnittlauchöl',
        caption: 'Goldbraune Blätterteigpastete mit cremiger Kräutersauce',
        width: 600,
        height: 600,
    },
    {
        id: 'gefluegelbrust-jus',
        src: '/bilder/impressionen/gefluegelbrust-gemuese-jus-teller.webp',
        alt: 'Saftig gegarte Geflügelbrust im Speck-Salbei-Mantel mit geröstetem Brokkoli, glasierten Karotten und zweierlei Sauce – Detailaufnahme',
        caption: 'Geflügelbrust im Speck-Salbei-Mantel mit geröstetem Brokkoli und Karotten',
        width: 600,
        height: 600,
    },
    {
        id: 'dessert-schokoladenmousse',
        src: '/bilder/impressionen/dessert-schokoladenmousse-fruechte.webp',
        alt: 'Hausgemachte Schokoladenmousse-Schnitte mit marinierten Früchten – Patisserie und Dessertanrichtung für Abendmenü und Bankett',
        caption: 'Schokoladenmousse-Schnitte mit frischen Früchten für Menü & Bankett',
        width: 580,
        height: 600,
    },
    {
        id: 'fischfilet-polenta',
        src: '/bilder/impressionen/fischfilet-aubergine-kuerbis-polenta.webp',
        alt: 'Gebratenes Fischfilet auf cremiger Polenta mit geschmorter Aubergine und Kürbis – mediterran inspirierte Hotel- und Restaurantküche',
        caption: 'Gebratenes Fischfilet auf cremiger Polenta mit Aubergine und Kürbis',
        width: 600,
        height: 600,
    },
    {
        id: 'vegetarisch-kuerbis-curry',
        src: '/bilder/impressionen/vegetarisch-kuerbis-curry-reis.webp',
        alt: 'Moderne vegetarische Restaurantküche mit geröstetem Kürbis, aromatischer Currysauce und Basmatireis von Profikoch Hermann Stöger',
        caption: 'Vegetarische Küche: Gerösteter Kürbis in feiner Currysauce mit Basmatireis',
        width: 600,
        height: 487,
    },
];

export const KOCH_GESUCHT_GALLERY_IDS: string[] = [
    'menue-service-pass',
    'profikueche-am-herd',
    'rinderruecken-rosa',
    'bankett-panna-cotta',
    'saiblingsfilet-spargel',
    'bankett-champignons',
    'wildfilet-rotkraut',
    'kraeuterknoedel-schwammerl',
    'fischfilet-kraeutersauce',
    'koch-nationalteam-medaillen',
    'vorspeise-tatar-terrine',
    'dessert-palatschinke',
    'fischroulade-risotto',
    'tranchierter-braten',
    'zweierlei-wild-kroketten',
    'blaetterteig-pastete',
    'gefluegelbrust-jus',
    'dessert-schokoladenmousse',
    'fischfilet-polenta',
    'vegetarisch-kuerbis-curry',
];

export const REGION_GALLERY_IDS: Record<RegionSlug, string[]> = {
    salzburg: [
        'profikueche-am-herd',
        'wildfilet-rotkraut',
        'kraeuterknoedel-schwammerl',
        'saiblingsfilet-spargel',
        'menue-service-pass',
        'dessert-palatschinke',
    ],
    tirol: [
        'profikueche-am-herd',
        'zweierlei-wild-kroketten',
        'kraeuterknoedel-schwammerl',
        'tranchierter-braten',
        'bankett-panna-cotta',
        'menue-service-pass',
    ],
    vorarlberg: [
        'profikueche-am-herd',
        'rinderruecken-rosa',
        'saiblingsfilet-spargel',
        'vorspeise-tatar-terrine',
        'koch-nationalteam-medaillen',
        'dessert-schokoladenmousse',
    ],
    kaernten: [
        'profikueche-am-herd',
        'fischfilet-kraeutersauce',
        'fischroulade-risotto',
        'fischfilet-polenta',
        'gefluegelbrust-jus',
        'dessert-palatschinke',
    ],
    steiermark: [
        'profikueche-am-herd',
        'wildfilet-rotkraut',
        'vegetarisch-kuerbis-curry',
        'kraeuterknoedel-schwammerl',
        'bankett-champignons',
        'tranchierter-braten',
    ],
    wien: [
        'profikueche-am-herd',
        'menue-service-pass',
        'rinderruecken-rosa',
        'blaetterteig-pastete',
        'bankett-panna-cotta',
        'dessert-schokoladenmousse',
    ],
    oberoesterreich: [
        'profikueche-am-herd',
        'saiblingsfilet-spargel',
        'fischfilet-kraeutersauce',
        'tranchierter-braten',
        'menue-service-pass',
        'dessert-palatschinke',
    ],
    niederoesterreich: [
        'profikueche-am-herd',
        'wildfilet-rotkraut',
        'vorspeise-tatar-terrine',
        'gefluegelbrust-jus',
        'bankett-champignons',
        'zweierlei-wild-kroketten',
    ],
    burgenland: [
        'profikueche-am-herd',
        'fischfilet-polenta',
        'fischroulade-risotto',
        'vegetarisch-kuerbis-curry',
        'bankett-panna-cotta',
        'menue-service-pass',
    ],
};

export const getImpressionsByIds = (ids: string[]): ImpressionPhoto[] => {
    const map = new Map(IMPRESSIONS.map((item) => [item.id, item]));
    return ids.map((id) => map.get(id)).filter((item): item is ImpressionPhoto => Boolean(item));
};

export const getRegionImpressions = (regionSlug: RegionSlug): ImpressionPhoto[] => {
    const leadIds = REGION_GALLERY_IDS[regionSlug] ?? [];
    const leadSet = new Set(leadIds);
    const leadPhotos = getImpressionsByIds(leadIds);
    const remainingPhotos = IMPRESSIONS.filter((item) => !leadSet.has(item.id));
    return [...leadPhotos, ...remainingPhotos];
};
