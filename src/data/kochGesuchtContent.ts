import type { FaqItem } from './faqs';

export interface DeploymentScenario {
    num: string;
    title: string;
    text: string;
}

export interface MasterAdvantage {
    title: string;
    text: string;
}

export interface ProcessStep {
    step: string;
    title: string;
    text: string;
}

export const KOCH_GESUCHT_QUICK_FACTS = [
    { label: 'Einsatzgebiet', value: 'Österreichweit · Alle 9 Bundesländer' },
    { label: 'Vorlaufzeit', value: 'In wenigen Tagen – flexibel nach Bedarf' },
    { label: 'Einsatzdauer', value: 'Einzelne Tage, Wochen oder ganze Saison' },
    { label: 'Konditionen', value: 'Individuell laut Vereinbarung' },
];

export const DEPLOYMENT_SCENARIOS: DeploymentScenario[] = [
    {
        num: '01',
        title: 'Kurzfristiger Personalausfall & Notfall-Einsätze',
        text: 'Schnelle Überbrückung bei Krankenstand, unbesetzten Schichten oder kurzfristigen Ausfällen – damit Ihr Küchenbetrieb ruhig und planbar weiterläuft.',
    },
    {
        num: '02',
        title: 'Saison- & Auslastungsspitzen in der Hotellerie',
        text: 'Verlässliche Verstärkung für Hotelküchen, Halbpension und À-la-carte in stark frequentierten Wochen, an Feiertagen sowie während der Winter- und Sommersaison.',
    },
    {
        num: '03',
        title: 'Events, Banketts & Veranstaltungen',
        text: 'Fachliche Unterstützung für Restaurants, Gasthöfe und Hotels bei Menüs, Feiern, Gruppen und besonderen kulinarischen Anlässen.',
    },
    {
        num: '04',
        title: 'Temporäre Küchenleitung & Prozesssicherheit',
        text: 'Strukturierte Unterstützung bei Vorbereitung, Postenorganisation, Pass, Warenwirtschaft und Qualitätsstandards – auf Wunsch auch als Interim-Küchenchef.',
    },
];

export const MASTER_ADVANTAGES: MasterAdvantage[] = [
    {
        title: 'Sofort einsatzbereit:',
        text: 'Klare Abläufe, saubere Arbeitsweise und souveränes Auftreten am Pass und am Posten – vom ersten Tag an.',
    },
    {
        title: 'Entlastung für bestehende Teams:',
        text: 'Keine Hektik, keine langen Erklärungen, sondern spürbare Stabilisierung im gesamten Küchenablauf.',
    },
    {
        title: 'Qualität auf konstant hohem Niveau:',
        text: 'Verlässliche Umsetzung von Speisekarten, Halbpension, À-la-carte-Menüs und den individuellen Anforderungen Ihres Hauses.',
    },
    {
        title: 'Direkte Abstimmung ohne Umwege:',
        text: 'Sie sprechen direkt mit Hermann Stöger – ohne Vermittlungsagentur, mit klaren Absprachen auf Augenhöhe.',
    },
];

export const PROCESS_STEPS: ProcessStep[] = [
    {
        step: 'Schritt 01',
        title: 'Direktes Telefonat oder Schnellanfrage',
        text: 'Sie nennen Einsatzort, Zeitraum, Betriebsart (Hotel, Restaurant, Gasthof) und welche Position bzw. Aufgaben abgedeckt werden sollen.',
    },
    {
        step: 'Schritt 02',
        title: 'Klare Abstimmung vor Einsatzbeginn',
        text: 'Einsatzrahmen, Dienstzeiten und Konditionen werden transparent laut Vereinbarung fixiert. Sie erhalten eine kurze Checkliste für die reibungslose Übergabe.',
    },
    {
        step: 'Schritt 03',
        title: 'Ankommen & sofort mitarbeiten',
        text: 'Ohne lange Einarbeitung übernimmt Hermann Stöger am Posten, am Pass oder als temporärer Küchenchef – ruhig, verlässlich und teamorientiert.',
    },
];

export const HANDOVER_CHECKLIST: string[] = [
    'Aktuelle Speisekarte, Halbpensions- oder Bankettplan',
    'Kurze Übersicht der Posten und eingeteilten Mitarbeiter',
    'Servicezeiten (Frühstück, Mittag, À-la-carte, Abendmenü)',
    'Zugang zu Kühlhäusern, Lager und zentralen Lieferantenlisten',
    'Vorhandene HACCP- und Reinigungspläne im Betrieb',
];

export const KOCH_GESUCHT_FAQS: FaqItem[] = [
    {
        q: 'Hotel oder Restaurant sucht dringend einen Koch – wie schnell kann Hermann Stöger einspringen?',
        a: 'Je nach Bedarf und aktueller Verfügbarkeit ist ein Einsatz oft bereits innerhalb weniger Tage möglich. Im Akutfall empfiehlt sich ein direkter Anruf unter +43 676 73 44 834, damit Zeitraum und Einsatzort sofort geklärt werden.',
    },
    {
        q: 'In welchen Bundesländern und Regionen übernimmt Hermann Stöger Einsätze?',
        a: 'Der Einsatz erfolgt österreichweit in allen neun Bundesländern – in Wien, Niederösterreich, Oberösterreich, Salzburg, Tirol, Vorarlberg, Kärnten, der Steiermark und im Burgenland.',
    },
    {
        q: 'Für welche Einsatzdauer ist eine Buchung als Mietkoch möglich?',
        a: 'Die Einsatzdauer richtet sich flexibel nach Ihrem Bedarf: von einzelnen Tagen, Wochenenden und Banketts über mehrwöchige Urlaubs- und Krankenstandsvertretungen bis hin zur Begleitung über eine gesamte Winter- oder Sommersaison.',
    },
    {
        q: 'Wie werden Konditionen und Honorar geregelt?',
        a: 'Einsatzumfang, Anreise, Unterkunft und Honorar werden transparent und individuell laut Vereinbarung festgelegt – abgestimmt auf Position, Betriebsgröße und Einsatzdauer.',
    },
    {
        q: 'Welche Aufgaben übernimmt Hermann Stöger in der Küche?',
        a: 'Je nach Bedarf arbeitet Hermann Stöger eigenverantwortlich auf einem Posten (z. B. Entremetier, Saucier, À-la-carte), am Pass zur Qualitätskontrolle oder übernimmt als geprüfter Küchenmeister die temporäre Küchenleitung inklusive Einkauf und Dienstplanung.',
    },
    {
        q: 'Funktioniert ein Einsatz auch in der gehobenen Ferienhotellerie mit Halbpension und Großveranstaltungen?',
        a: 'Ja. Durch langjährige Erfahrung als Küchenchef in der 4-Sterne-Hotellerie (z. B. bis 350 Personen im Schlosshotel Rosenegg in Tirol) und im Gault-Millau-Bereich ist sowohl das klassische À-la-carte-Geschäft als auch die organisierte Halbpension bestens vertraut.',
    },
    {
        q: 'Was unterscheidet Hermann Stöger von einer klassischen Leiharbeits- oder Vermittlungsagentur?',
        a: 'Sie haben keine anonyme Vermittlung und keinen Personalwechsel: Sie sprechen direkt mit einem geprüften Küchenmeister mit über 40 Jahren Praxiserfahrung, der selbst in Ihre Küche kommt und Ihr bestehendes Team stabilisiert.',
    },
    {
        q: 'Wie viel Einarbeitungszeit wird vor Ort benötigt?',
        a: 'Minimal. Durch jahrzehntelange Routine in verschiedenen Küchenstrukturen findet sich Hermann Stöger nach einer kurzen Begehung von Lager, Geräten und Speisekarte bereits am ersten Tag sicher zurecht.',
    },
];
