export const SITE_URL = 'https://hermann-stöger-küchenmeister.at';
export const SITE_NAME = 'Hermann Stöger – Küchenmeister & Mietkoch';
export const PHONE_DISPLAY = '+43 676 73 44 834';
export const PHONE_LOCAL = '0676 73 44 834';
export const PHONE_HREF = 'tel:+436767344834';
export const EMAIL = 'stoegerhermann4@gmail.com';
export const EMAIL_HREF = 'mailto:stoegerhermann4@gmail.com';
export const PORTRAIT_WEBP = '/bilder/profikoch-hermann-stoeger.webp';
export const PORTRAIT_OG = `${SITE_URL}/bilder/profikoch-hermann-stoeger.jpg`;
export const LAST_UPDATED = '2026-12-14';

export interface CaseStudy {
    id: string;
    title: string;
    location: string;
    role: string;
    badge: string;
    challenge: string;
    result: string;
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
    'schlosshotel-rosenegg': {
        id: 'schlosshotel-rosenegg',
        title: 'Schlosshotel Rosenegg · Fieberbrunn',
        location: 'Tirol',
        role: 'Küchenchef (4-Sterne-Hotellerie)',
        badge: 'Bis 350 Gäste · Tirol',
        challenge: 'Gesamtverantwortung für anspruchsvolle Menüs und Buffets bis zu 350 Personen inklusive Einkauf sowie Dienst- und Einsatzplanung.',
        result: 'Ruhige, strukturierte Küchenführung auch bei voller Auslastung in der Ferienhotellerie und konstant hohe Qualität am Pass.',
    },
    'restaurant-haller': {
        id: 'restaurant-haller',
        title: 'Restaurant Haller · Maria Alm',
        location: 'Salzburg',
        role: 'Küchenchef · Gault Millau',
        badge: '13/20 Punkte Gault Millau',
        challenge: 'Umsetzung einer kreativen, saisonalen Küche mit höchsten kulinarischen Ansprüchen im laufenden Restaurantbetrieb.',
        result: 'Auszeichnung mit 13 von 20 Punkten im Gault Millau sowie hohe Gästeakzeptanz durch präzise Abläufe und konstante Qualität.',
    },
    'hotel-latini': {
        id: 'hotel-latini',
        title: 'Hotel Latini · Zell am See',
        location: 'Salzburg',
        role: 'Souschef / Chefkoch',
        badge: 'Langjährige Leitung · Pinzgau',
        challenge: 'Tagesgeschäft und Saisonspitzen in einer stark frequentierten Ganzjahres-Urlaubsregion inklusive Einkauf und Lehrlingsausbildung.',
        result: 'Stabile Küchenorganisation über Jahre hinweg; zwei Lehrlinge erfolgreich zur Abschlussprüfung mit Auszeichnung geführt.',
    },
    'hotel-norica': {
        id: 'hotel-norica',
        title: 'Hotel Norica · Maria Alm',
        location: 'Salzburg',
        role: 'Chef de Partie / Entremetier',
        badge: 'À-la-carte & Grill',
        challenge: 'Hohe Eigenverantwortung im schnellen À-la-carte- und Grillservice bei stark wechselnder Gästeauslastung.',
        result: 'Verlässliche, präzise Postenarbeit, hohe Einsatzbereitschaft und direkte Entlastung der Küchenleitung.',
    },
    'ms-arkona': {
        id: 'ms-arkona',
        title: 'MS Arkona · Internationale Gourmetreise',
        location: 'Österreichisches Koch-Nationalteam',
        role: 'Mitglied des Koch-Nationalteams',
        badge: '360 Feinschmecker',
        challenge: 'Kulinarische Versorgung von 360 Feinschmeckern auf höchstem Niveau gemeinsam mit internationalen Spitzenköchen unter engem Zeitdruck.',
        result: 'Prägende kulinarische Handschrift nach wenigen Tagen und besondere Anerkennung durch Eckart Witzigmann.',
    },
    'vital-hotel-rimmele': {
        id: 'vital-hotel-rimmele',
        title: 'Vital Hotel Rimmele',
        location: 'Südtirol / Alpenraum',
        role: 'Küchenchef',
        badge: 'Gesamtleitung Hotelküche',
        challenge: 'Eigenverantwortliche Führung des gesamten Küchenbereichs mit Fokus auf Qualität, Wareneinsatz und Teamstabilität.',
        result: 'Wirtschaftliche Arbeitsweise, konstante Gästezufriedenheit und motivierende Mitarbeiterführung.',
    },
    'wifi-salzburg': {
        id: 'wifi-salzburg',
        title: 'Geprüfter Küchenmeister · WIFI Salzburg',
        location: 'Salzburg',
        role: 'Staatlich geprüfter Küchenmeister',
        badge: 'Meisterqualifikation',
        challenge: 'Verbindung von handwerklicher Spitzenleistung am Herd mit Betriebswirtschaft, Küchenorganisation und Mitarbeiterführung.',
        result: 'Fundierte Basis für Einsätze als temporärer Küchenchef, Mietkoch und Berater in der österreichischen Hotellerie.',
    },
};
