import type { FaqItem } from './faqs';

export type RegionSlug =
    | 'wien'
    | 'niederoesterreich'
    | 'oberoesterreich'
    | 'salzburg'
    | 'tirol'
    | 'vorarlberg'
    | 'kaernten'
    | 'steiermark'
    | 'burgenland';

export interface TourismDestination {
    name: string;
    seasons: 'Sommer & Winter' | 'Ganzjahr' | 'Fokus Winter' | 'Fokus Sommer';
    detail: string;
}

export interface RegionData {
    slug: RegionSlug;
    path: string;
    name: string;
    adjective: string;
    title: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    heroBadge: string;
    h1Main: string;
    h1Accent: string;
    lead: string;
    tourismIntro: string;
    destinations: TourismDestination[];
    winterFocusTitle: string;
    winterFocusText: string;
    summerFocusTitle: string;
    summerFocusText: string;
    regionalAdvantage: string;
    caseStudyIds: string[];
    faqs: FaqItem[];
}

export const REGIONS: RegionData[] = [
    {
        slug: 'salzburg',
        path: '/mietkoch-salzburg',
        name: 'Salzburg',
        adjective: 'Salzburger',
        title: 'Mietkoch Salzburg',
        metaTitle: 'Koch gesucht in Salzburg? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Salzburg? Küchenmeister Hermann Stöger unterstützt im Pinzgau, Pongau, Flachgau & der Stadt Salzburg – in wenigen Tagen einsatzbereit.',
        keywords:
            'Koch gesucht Salzburg, Mietkoch Salzburg, Profikoch Pinzgau, Koch Zell am See, Koch Maria Alm, Hotelküche Salzburg Verstärkung, Küchenmeister Salzburg',
        heroBadge: 'Salzburg · Pinzgau · Pongau · Salzkammergut',
        h1Main: 'Koch gesucht in Salzburg?',
        h1Accent: 'Mietkoch & Küchenmeister für Hotellerie & Gastronomie.',
        lead: 'Vom Pinzgau und Pongau bis in die Stadt Salzburg und das Salzkammergut: Hermann Stöger kennt die Salzburger Gastronomie aus eigener langjähriger Tätigkeit – unter anderem als Küchenmeister am WIFI Salzburg sowie aus Führungspositionen in Maria Alm und Zell am See.',
        tourismIntro:
            'Das Salzburger Land zählt zu den stärksten Ganzjahres-Tourismusregionen Österreichs. Während im Winter Skiorte wie Obertauern, Saalbach-Hinterglemm oder Zell am See Hochbetrieb melden, verlagert sich die Nachfrage im Sommer auf Seen, Wanderhotels und die Festspiel-Gastronomie.',
        destinations: [
            { name: 'Zell am See – Kaprun', seasons: 'Sommer & Winter', detail: 'Ganzjahres-Hotellerie zwischen Gletscher, See und anspruchsvollen Halbpensionsbetrieben.' },
            { name: 'Hochkönig (Maria Alm · Dienten · Mühlbach)', seasons: 'Sommer & Winter', detail: 'Skigebiete und traditionelle Wirtshaus- sowie Gourmetküche – u. a. bekannt durch frühere Stationen vor Ort.' },
            { name: 'Saalbach Hinterglemm Leogang', seasons: 'Sommer & Winter', detail: 'Starke Winter-Spitzen und stark wachsende Bike- und Wanderhotellerie im Sommer.' },
            { name: 'Obertauern & Lungau', seasons: 'Fokus Winter', detail: 'Lange, schneesichere Wintersaison mit intensivem Hotel- und Pistengastronomie-Betrieb.' },
            { name: 'Gasteinertal & Flachau (Ski amadé)', seasons: 'Sommer & Winter', detail: 'Thermen-, Familien- und Sporthotels mit hohem Durchsatz bei Frühstück, Nachmittag und Abendmenü.' },
            { name: 'Salzkammergut & Stadt Salzburg', seasons: 'Ganzjahr', detail: 'Seen-Hotellerie am Wolfgangsee/Fuschlsee sowie gehobene Stadthotellerie und Festspielsaison.' },
        ],
        winterFocusTitle: 'Wintersaison in Salzburg',
        winterFocusText:
            'In schneereichen Wochen zwischen Dezember und April laufen Küchen in Zell am See, Obertauern, Saalbach oder Flachau unter Volllast. Fällt ein Postenkoch oder Souschef aus, übernimmt Hermann Stöger sofort – sicher am Pass, bei großen Halbpensionsmenüs und im flotten À-la-carte-Geschäft.',
        summerFocusTitle: 'Sommersaison & Festspielzeit',
        summerFocusText:
            'Zwischen Juni und Oktober sorgen Wander-, Bike- und Seegäste rund um Zell am See, Maria Alm, Wolfgangsee und Stadt Salzburg für volle Terrassen und Bankette. Flexibler Einsatz für Urlaubsvertretungen, Wochenenden oder durchgehend über die gesamte Sommersaison.',
        regionalAdvantage:
            'Besonderer Vorteil für Salzburger Betriebe: Durch die abgelegte Küchenmeisterprüfung am WIFI Salzburg und mehrjährige Stationen in Maria Alm und Zell am See sind Standards, Gästeerwartungen und saisonale Abläufe im Salzburger Land bestens vertraut.',
        caseStudyIds: ['hotel-latini', 'restaurant-haller', 'hotel-norica', 'wifi-salzburg'],
        faqs: [
            {
                q: 'In welchen Salzburger Regionen ist Hermann Stöger als Mietkoch im Einsatz?',
                a: 'Einsätze sind im gesamten Bundesland Salzburg möglich – insbesondere im Pinzgau (Zell am See, Kaprun, Saalbach, Maria Alm), Pongau (Flachau, Gastein, Obertauern), Tennengau, Flachgau, Salzkammergut sowie in der Stadt Salzburg.',
            },
            {
                q: 'Wie kurzfristig steht ein Mietkoch in Salzburg bei Personalausfall zur Verfügung?',
                a: 'Je nach Bedarf und aktueller Auslastung ist ein Einsatz meist innerhalb weniger Tage möglich. Rufen Sie im Akutfall am besten direkt unter +43 676 73 44 834 an.',
            },
            {
                q: 'Kennt Hermann Stöger die Anforderungen der Salzburger Saisonhotellerie?',
                a: 'Ja. Durch jahrelange Tätigkeit als Chefkoch und Souschef in Zell am See (Hotel Latini) sowie als Küchenchef und Chef de Partie in Maria Alm (Restaurant Haller, Hotel Norica) sind sowohl Gault-Millau-Küche als auch 4-Sterne-Halbpension vertraut.',
            },
            {
                q: 'Sind Einsätze in Salzburg auch für eine ganze Winter- oder Sommersaison möglich?',
                a: 'Ja, Einsätze sind flexibel möglich – von wenigen Tagen zur Überbrückung eines Krankenstands über mehrwöchige Vertretungen bis hin zur gesamten Saison.',
            },
            {
                q: 'Wie werden Honorar und Anreise in Salzburg geregelt?',
                a: 'Alle Konditionen inklusive Einsatzzeitraum, Position und Unterkunft werden transparent und individuell laut Vereinbarung festgelegt.',
            },
        ],
    },
    {
        slug: 'tirol',
        path: '/mietkoch-tirol',
        name: 'Tirol',
        adjective: 'Tiroler',
        title: 'Mietkoch Tirol',
        metaTitle: 'Koch gesucht in Tirol? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Tirol? Küchenmeister Hermann Stöger springt im Zillertal, Ötztal, Kitzbühel, Pillerseetal & ganz Tirol rasch ein.',
        keywords:
            'Koch gesucht Tirol, Mietkoch Tirol, Hotel sucht Koch Tirol, Profikoch Kitzbühel, Koch Zillertal, Koch Ötztal, Küchenchef auf Zeit Tirol',
        heroBadge: 'Tirol · Kitzbüheler Alpen · Zillertal · Ötztal · Arlberg',
        h1Main: 'Koch gesucht in Tirol?',
        h1Accent: 'Erfahrener Mietkoch & Küchenmeister für Tiroler Betriebe.',
        lead: 'In den Tiroler Tourismustälern entscheidet eine stabile Küche über den gesamten Gästeerfolg. Als ehemaliger Küchenchef der 4-Sterne-Hotellerie im Pillerseetal (Schlosshotel Rosenegg, Fieberbrunn) weiß Hermann Stöger genau, wie Tiroler Saisonbetriebe funktionieren.',
        tourismIntro:
            'Tirol kombiniert hochfrequente Wintersport-Destinationen mit einer immer stärkeren Sommer-, Berg- und Aktivsaison. Viele 4- und 5-Sterne-Häuser betreuen täglich hunderte Halbpensionsgäste parallel zum À-la-carte- und Terrassengeschäft.',
        destinations: [
            { name: 'Kitzbüheler Alpen & Pillerseetal (Fieberbrunn)', seasons: 'Sommer & Winter', detail: 'Traditionsreiche Ferienhotellerie und große Hotelküchen – mit persönlicher Erfahrung vor Ort.' },
            { name: 'Zillertal (Mayrhofen · Tux · Fügen)', seasons: 'Ganzjahr', detail: 'Durchgehender Betrieb durch Gletscher, Wintersport und starken Sommer-Bergtourismus.' },
            { name: 'Ötztal (Sölden · Obergurgl · Längenfeld)', seasons: 'Sommer & Winter', detail: 'Lange Wintersaison, Wellness-Hotellerie und starker Sommer-Radsport- und Wandertourismus.' },
            { name: 'St. Anton am Arlberg & Paznaun (Ischgl)', seasons: 'Fokus Winter', detail: 'Spitzengastronomie und internationale Hotellerie mit extrem hoher Auslastung in den Wintermonaten.' },
            { name: 'Wilder Kaiser, Stubaital & Achensee', seasons: 'Sommer & Winter', detail: 'Familien-, Wander- und Genießerhotels mit hochwertiger österreichischer und alpiner Küche.' },
            { name: 'Seefeld, Serfaus-Fiss-Ladis & Innsbruck', seasons: 'Ganzjahr', detail: 'Tagungs-, Stadt- und Ferienhotellerie zwischen Olympiaregion und Sonnenplateau.' },
        ],
        winterFocusTitle: 'Wintersaison in Tirol',
        winterFocusText:
            'Rund um Weihnachten, Silvester, Semesterferien und Ostern gibt es in Tiroler Küchen keinen Spielraum für Ausfälle. Hermann Stöger stabilisiert das Team bei Krankheit oder Vakanzen – inklusive Einkauf, Dienstplanung und sicherer Menüausgabe auch bei 300+ Gästen.',
        summerFocusTitle: 'Sommersaison in Tirol',
        summerFocusText:
            'Wanderer, Biker und Sommerurlauber sorgen von Juni bis Oktober in Tälern wie dem Zillertal, Achensee oder am Wilden Kaiser für volle Häuser. Hermann Stöger entlastet Betriebe bei Urlaubsvertretungen, Berg-Events oder saisonalen Engpässen.',
        regionalAdvantage:
            'Mit nachweislicher Praxis als Küchenchef im 4-Sterne-Schlosshotel Rosenegg in Fieberbrunn (bis zu 350 Gäste pro Service) bringt Hermann Stöger genau die Belastbarkeit und Ruhe mit, die Tiroler Hoteliers im laufenden Betrieb brauchen.',
        caseStudyIds: ['schlosshotel-rosenegg', 'vital-hotel-rimmele', 'ms-arkona'],
        faqs: [
            {
                q: 'Fährt Hermann Stöger für Einsätze in ganz Tirol (auch Oberland und Außerfern)?',
                a: 'Ja. Einsätze sind in ganz Tirol möglich – vom Unterland und den Kitzbüheler Alpen über Innsbruck und das Zillertal bis ins Ötztal, Paznaun, an den Arlberg und ins Außerfern sowie nach Osttirol.',
            },
            {
                q: 'Wie schnell ist eine Unterstützung bei akutem Personalausfall in Tirol realistisch?',
                a: 'In dringenden Fällen ist ein Einsatz je nach Verfügbarkeit innerhalb weniger Tage möglich. Ein kurzer Anruf klärt Einsatzort, Zeitraum und Postenbedarf sofort.',
            },
            {
                q: 'Hat Hermann Stöger Erfahrung mit großen Halbpensions-Hotelküchen in Tirol?',
                a: 'Ja. Im 4-Sterne-Schlosshotel Rosenegg in Fieberbrunn trug er als Küchenchef die Gesamtverantwortung für Menüs und Buffets für bis zu 350 Personen inklusive Einkauf und Dienstplanung.',
            },
            {
                q: 'Kann man Hermann Stöger auch als temporären Küchenchef für eine ganze Saison buchen?',
                a: 'Ja. Sowohl kurzfristige Überbrückungen von einigen Tagen oder Wochen als auch durchgehende Begleitungen über die Winter- oder Sommersaison sind möglich.',
            },
            {
                q: 'Wie läuft die Vereinbarung von Tagessatz bzw. Honorar ab?',
                a: 'Konditionen, Einsatzumfang und Unterkunft vor Ort werden individuell und transparent laut Vereinbarung festgelegt.',
            },
        ],
    },
    {
        slug: 'vorarlberg',
        path: '/mietkoch-vorarlberg',
        name: 'Vorarlberg',
        adjective: 'Vorarlberger',
        title: 'Mietkoch Vorarlberg',
        metaTitle: 'Koch gesucht in Vorarlberg? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Vorarlberg? Erfahrener Mietkoch & Küchenmeister für Arlberg (Lech/Zürs), Montafon, Bregenzerwald, Kleinwalsertal & Bodensee.',
        keywords:
            'Koch gesucht Vorarlberg, Mietkoch Vorarlberg, Koch Lech Zürs, Koch Montafon, Koch Bregenzerwald, Koch Kleinwalsertal, Bodensee Gastronomie Koch',
        heroBadge: 'Vorarlberg · Arlberg · Montafon · Bregenzerwald · Bodensee',
        h1Main: 'Koch gesucht in Vorarlberg?',
        h1Accent: 'Präzise Küchenunterstützung vom Arlberg bis an den Bodensee.',
        lead: 'Vorarlbergs Hotellerie und Wirtshauskultur genießt im gesamten Alpenraum einen exzellenten Ruf für Qualität und Handwerk. Wenn ein wichtiger Posten ausfällt, unterstützt Küchenmeister Hermann Stöger mit handwerklicher Präzision und ruhiger Souveränität.',
        tourismIntro:
            'Zwischen hochalpiner Spitzenhotellerie am Arlberg, im Montafon und Kleinwalsertal sowie dem Bregenzerwald und der Bodenseeregion treffen hohe kulinarische Ansprüche auf ausgeprägte Saisonspitzen.',
        destinations: [
            { name: 'Arlberg (Lech · Zürs · Warth-Schröcken)', seasons: 'Fokus Winter', detail: 'Internationale Spitzenhotellerie mit sehr hohen Qualitätsmaßstäben im Menü- und À-la-carte-Service.' },
            { name: 'Montafon (Schruns · Gaschurn · Gargellen)', seasons: 'Sommer & Winter', detail: 'Aktive Familien- und Sporthotellerie mit intensiver Winter- wie Sommersaison.' },
            { name: 'Bregenzerwald (Damüls · Mellau · Bezau)', seasons: 'Sommer & Winter', detail: 'Stilvolle Design-, Genuss- und Traditionshäuser mit Fokus auf regionale Qualität.' },
            { name: 'Kleinwalsertal', seasons: 'Sommer & Winter', detail: 'Starke Ferien- und Sporthotellerie mit verlässlicher Ganzjahresnachfrage in der Küche.' },
            { name: 'Alpenregion Bludenz, Brandnertal & Klostertal', seasons: 'Sommer & Winter', detail: 'Berg-, Familien- und Genießerhotels mit kurzen Wegen zwischen Skigebiet und Sommerwanderung.' },
            { name: 'Bodensee-Vorarlberg (Bregenz · Dornbirn · Feldkirch)', seasons: 'Ganzjahr', detail: 'Festspielsommer, Business-Hotellerie, Bankette und anspruchsvolle Stadt- und Seegastronomie.' },
        ],
        winterFocusTitle: 'Wintersaison in Vorarlberg',
        winterFocusText:
            'Am Arlberg, im Montafon, in Damüls und im Kleinwalsertal zählt im Winter jede Hand mit Niveau. Hermann Stöger fügt sich nahtlos in bestehende Brigaden ein und hält die Qualität auch bei hohem Druck stabil.',
        summerFocusTitle: 'Sommersaison & Festspielzeit am Bodensee',
        summerFocusText:
            'Zwischen Bregenzer Festspielen, Bodensee-Terrassen und dem Wander-Sommer im Bregenzerwald und Montafon entstehen häufig personelle Engpässe. Ein erfahrener Profikoch auf Zeit sichert reibungslose Abläufe ohne Qualitätsabstriche.',
        regionalAdvantage:
            'Durch Wettbewerbserfahrung im österreichischen Koch-Nationalteam und eine 13/20-Punkte-Auszeichnung im Gault Millau erfüllt Hermann Stöger genau das kulinarische Qualitätsniveau, das Vorarlberger Gäste erwarten.',
        caseStudyIds: ['restaurant-haller', 'schlosshotel-rosenegg', 'ms-arkona'],
        faqs: [
            {
                q: 'Übernimmt Hermann Stöger auch Einsätze ganz im Westen Österreichs in Vorarlberg?',
                a: 'Ja. Vorarlberg gehört ausdrücklich zu den Schwerpunktregionen – vom Arlberg (Lech, Zürs) über das Montafon, den Bregenzerwald und das Kleinwalsertal bis in die Bodenseeregion.',
            },
            {
                q: 'Passt das Profil auch für gehobene Gourmet- und Boutiquehotels in Vorarlberg?',
                a: 'Ja. Als ehemaliges Mitglied des österreichischen Koch-Nationalteams und ehemaliger Küchenchef eines mit 13/20 Punkten im Gault Millau ausgezeichneten Restaurants arbeitet Hermann Stöger auf hohem handwerklichem Niveau.',
            },
            {
                q: 'Wie schnell kann ein Einsatz in Vorarlberg starten?',
                a: 'Je nach Bedarf und Verfügbarkeit ist der Start oft innerhalb weniger Tage möglich – insbesondere bei mehrtägigen, mehrwöchigen oder saisonalen Einsätzen.',
            },
            {
                q: 'Für welche Zeiträume ist eine Zusammenarbeit in Vorarlberg möglich?',
                a: 'Von kurzfristigen Vertretungen bei Krankenstand oder Urlaub über Events bis zur kompletten Winter- oder Sommersaison.',
            },
            {
                q: 'Wie erfolgt die Abstimmung von Konditionen und Unterkunft?',
                a: 'Einsatzdetails, Unterbringung vor Ort und Honorar werden direkt und unkompliziert laut Vereinbarung geregelt.',
            },
        ],
    },
    {
        slug: 'kaernten',
        path: '/mietkoch-kaernten',
        name: 'Kärnten',
        adjective: 'Kärntner',
        title: 'Mietkoch Kärnten',
        metaTitle: 'Koch gesucht in Kärnten? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Kärnten? Mietkoch Hermann Stöger unterstützt am Wörthersee, Millstätter See, Nassfeld, in Bad Kleinkirchheim & ganz Kärnten.',
        keywords:
            'Koch gesucht Kärnten, Mietkoch Kärnten, Koch Wörthersee, Koch Bad Kleinkirchheim, Koch Nassfeld, Koch Millstätter See, Saisonkoch Kärnten',
        heroBadge: 'Kärnten · Wörthersee · Millstätter See · Nassfeld · Bad Kleinkirchheim',
        h1Main: 'Koch gesucht in Kärnten?',
        h1Accent: 'Verlässliche Küchenverstärkung für Seen- & Bergbetriebe.',
        lead: 'Kärntens Gastronomie lebt von zwei markanten Hochsaisonen: dem intensiven Badesommer an den warmen Seen und der Skisaison in den Kärntner Bergen. Wenn genau dann Personal fehlt, springt Küchenmeister Hermann Stöger als verlässlicher Mietkoch ein.',
        tourismIntro:
            'Kaum ein Bundesland verbindet Seentourismus und Wintersport so stark wie Kärnten. Während von Mai bis September am Wörthersee, Millstätter See oder Weissensee Terrassen und Hotelrestaurants auf Hochtouren laufen, ziehen im Winter Bad Kleinkirchheim, Nassfeld und der Katschberg tausende Gäste an.',
        destinations: [
            { name: 'Wörthersee (Velden · Pörtschach · Maria Wörth)', seasons: 'Fokus Sommer', detail: 'Gehobene Seehotellerie, Terrassenbetriebe, Hochzeiten und anspruchsvolles À-la-carte-Publikum.' },
            { name: 'Millstätter See, Weissensee & Faaker See', seasons: 'Fokus Sommer', detail: 'Qualitätsbewusste Familien-, Natur- und Genießerhotels mit saisonalen Spitzen im Sommer.' },
            { name: 'Klopeiner See & Südkärnten', seasons: 'Fokus Sommer', detail: 'Beliebte Badesee- und Familienhotellerie mit hoher Sommerauslastung und Terrassengastronomie.' },
            { name: 'Bad Kleinkirchheim & Turracher Höhe', seasons: 'Sommer & Winter', detail: 'Ski- und Thermenhotellerie mit starker Winterauslastung und aktivem Bergsommer.' },
            { name: 'Nassfeld – Pressegger See & Katschberg', seasons: 'Sommer & Winter', detail: 'Große Ferien- und Familienhotels mit strukturiertem Buffet-, Halbpensions- und Gruppenbetrieb.' },
            { name: 'Klagenfurt, Villach & Ossiacher See', seasons: 'Ganzjahr', detail: 'Stadt- und Businesshotellerie, Bankette, Seminare und ganzjährige Wirtshausgastronomie.' },
        ],
        winterFocusTitle: 'Wintersaison in Kärnten',
        winterFocusText:
            'In Skigebieten wie Bad Kleinkirchheim, Nassfeld, Katschberg oder auf der Turracher Höhe sind eingespielte Küchenabläufe unverzichtbar. Hermann Stöger entlastet das Team bei Ausfällen sofort und sorgt für ruhigen Service am Pass.',
        summerFocusTitle: 'Sommersaison an den Kärntner Seen',
        summerFocusText:
            'Wenn im Juli und August am Wörthersee, Millstätter See oder Ossiacher See jeder Tisch doppelt belegt ist, bringt ein routinierter Küchenmeister die nötige Stabilität für À-la-carte, Grill und Veranstaltungen.',
        regionalAdvantage:
            'Durch Erfahrung sowohl im präzisen À-la-carte- und Grillbereich (Hotel Norica) als auch in der großen Ferienhotellerie (bis 350 Personen) deckt Hermann Stöger beide Kärntner Welten souverän ab.',
        caseStudyIds: ['schlosshotel-rosenegg', 'hotel-latini', 'hotel-norica'],
        faqs: [
            {
                q: 'Wo in Kärnten kann Hermann Stöger kurzfristig unterstützen?',
                a: 'In ganz Kärnten – rund um Wörthersee, Millstätter See, Ossiacher See, Faaker See und Weissensee ebenso wie in den Skiregionen Bad Kleinkirchheim, Nassfeld, Katschberg, Turracher Höhe sowie in Klagenfurt und Villach.',
            },
            {
                q: 'Hilft Hermann Stöger in Kärnten sowohl in der Sommersaison am See als auch im Winter am Berg?',
                a: 'Ja. Einsätze sind gezielt für die Sommer-Hochsaison, die Wintersaison oder für kurzfristige Vertretungen dazwischen möglich.',
            },
            {
                q: 'Wie schnell ist ein Einsatz bei akutem Personalmangel in Kärnten möglich?',
                a: 'Nach telefonischer Rücksprache und je nach Verfügbarkeit meist innerhalb weniger Tage.',
            },
            {
                q: 'Übernimmt Hermann Stöger auch Bankette, Hochzeiten oder Feiern am See?',
                a: 'Ja. Fachliche Unterstützung für Events, Hochzeiten, Gruppen und mehrgängige Menüs gehört ebenso zum Angebot wie das tägliche À-la-carte-Geschäft.',
            },
            {
                q: 'Wie werden Dauer und Konditionen vereinbart?',
                a: 'Einsatzdauer (einzelne Tage, Wochen oder ganze Saison) sowie das Honorar werden transparent und direkt laut Vereinbarung fixiert.',
            },
        ],
    },
    {
        slug: 'steiermark',
        path: '/mietkoch-steiermark',
        name: 'Steiermark',
        adjective: 'Steirische',
        title: 'Mietkoch Steiermark',
        metaTitle: 'Koch gesucht in der Steiermark? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in der Steiermark? Mietkoch Hermann Stöger für Schladming-Dachstein, Ausseerland, Thermen- & Vulkanland, Südsteiermark & Graz.',
        keywords:
            'Koch gesucht Steiermark, Mietkoch Steiermark, Koch Schladming Dachstein, Koch Ausseerland, Koch Thermenland Steiermark, Koch Südsteiermark, Küchenmeister Steiermark',
        heroBadge: 'Steiermark · Schladming-Dachstein · Ausseerland · Thermen- & Weinland',
        h1Main: 'Koch gesucht in der Steiermark?',
        h1Accent: 'Schnelle Küchenunterstützung vom Ennstal bis ins Thermenland.',
        lead: 'Vom grenznahen Standort in St. Peter in der Au (Mostviertel) aus ist Hermann Stöger besonders schnell in der Steiermark vor Ort – ob in Schladming-Dachstein, im Ausseerland, rund um den Erzberg und Mariazell oder in der Süd- und Oststeiermark.',
        tourismIntro:
            'Die Steiermark bietet eine besondere Vielfalt: ganzjährig gut gebuchte Thermenhotels im Osten, kulinarischen Weintourismus im Süden, klassische Sommerfrische im Ausseerland und starken Wintertourismus rund um Schladming-Dachstein und den Kreischberg.',
        destinations: [
            { name: 'Schladming – Dachstein & Ennstal', seasons: 'Sommer & Winter', detail: 'Große Ski- und Sporthotels im Winter sowie Wander-, Golf- und Genussurlaub im Sommer.' },
            { name: 'Ausseerland – Salzkammergut', seasons: 'Sommer & Winter', detail: 'Traditionsreiche Hotels und Wirtshäuser zwischen Bad Aussee, Altaussee und Grundlsee.' },
            { name: 'Thermen- & Vulkanland Steiermark', seasons: 'Ganzjahr', detail: 'Ganzjährig stark ausgelastete Thermen- und Wellnesshotels mit kontinuierlichem Bedarf an stabiler Küchenleitung.' },
            { name: 'Südsteiermark & Weinstraße', seasons: 'Fokus Sommer', detail: 'Genuss-, Wein- und Ausflugsgastronomie mit Hochbetrieb vom Frühjahr bis in den späten Weinherbst.' },
            { name: 'Murau – Kreischberg & Murtal', seasons: 'Sommer & Winter', detail: 'Familien- und Sporthotels im Winter sowie Wander-, Event- und Motorsport-Gastronomie im Sommer.' },
            { name: 'Hochsteiermark (Mariazell) & Erlebnisregion Graz', seasons: 'Ganzjahr', detail: 'Ausflugs- und Wallfahrtsgastronomie rund um Mariazell sowie Stadt-, Messe- und Bankettküchen in Graz.' },
        ],
        winterFocusTitle: 'Wintersaison & Ganzjahres-Thermen',
        winterFocusText:
            'Während in Schladming-Dachstein, Ramsau und am Kreischberg die Skisaison auf Hochtouren läuft, verzeichnen auch die steirischen Thermenhotels in der kalten Jahreszeit höchste Belegung. Hermann Stöger entlastet Teams rasch und strukturiert.',
        summerFocusTitle: 'Sommersaison, Ausseerland & Weinherbst',
        summerFocusText:
            'Von der Sommerfrische im Ausseerland bis zur Hochsaison entlang der Südsteirischen Weinstraße bis in den November hinein: verlässliche Küchenunterstützung für À-la-carte, Gruppen und saisonale Spitzen.',
        regionalAdvantage:
            'Kurze Anfahrtswege aus dem benachbarten Niederösterreich (St. Peter in der Au) ermöglichen in vielen Regionen der Ober- und Mittelsteiermark besonders flexible, kurzfristige Einsätze – auch für einzelne Tage oder Wochenenden.',
        caseStudyIds: ['schlosshotel-rosenegg', 'restaurant-haller', 'hotel-latini'],
        faqs: [
            {
                q: 'Warum kann Hermann Stöger in der Steiermark oft besonders flexibel einspringen?',
                a: 'Durch die direkte Nähe des Standorts St. Peter in der Au zur steirischen Grenze (z. B. Richtung Ennstal, Eisenwurzen und Hochsteiermark) sind Anfahrten unkompliziert und kurzfristige Einsätze oft innerhalb weniger Tage machbar.',
            },
            {
                q: 'Welche steirischen Regionen deckt das Angebot als Mietkoch ab?',
                a: 'Die gesamte Steiermark: Schladming-Dachstein, Ennstal, Ausseerland, Murau-Kreischberg, Hochsteiermark/Mariazell, Graz sowie das Thermen- und Vulkanland und die Südsteiermark.',
            },
            {
                q: 'Eignet sich das Angebot auch für Thermen- und Wellnesshotels mit Ganzjahresbetrieb?',
                a: 'Ja. Gerade Ganzjahresbetriebe nutzen einen externen Küchenmeister gerne für Urlaubs- oder Krankenstandsvertretungen, Küchenchef-Entlastung oder bei personellen Übergängen.',
            },
            {
                q: 'Kann Hermann Stöger auch in der Südsteiermark bei Events oder im Weinherbst unterstützen?',
                a: 'Ja – sowohl für mehrtägige Veranstaltungen und Banketts als auch für mehrwöchige Saisonspitzen.',
            },
            {
                q: 'Wie laufen Buchung und Bezahlung ab?',
                a: 'Nach einem kurzen Gespräch über Aufgaben, Zeitraum und Einsatzort werden sämtliche Konditionen individuell laut Vereinbarung festgelegt.',
            },
        ],
    },
    {
        slug: 'wien',
        path: '/mietkoch-wien',
        name: 'Wien',
        adjective: 'Wiener',
        title: 'Mietkoch Wien',
        metaTitle: 'Koch gesucht in Wien? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Wien? Geprüfter Küchenmeister Hermann Stöger unterstützt Stadthotels, Restaurants, Bankette & Eventküchen in ganz Wien.',
        keywords:
            'Koch gesucht Wien, Mietkoch Wien, Hotel sucht Koch Wien, Restaurant sucht Koch Wien, Bankettkoch Wien, Eventkoch Wien, Küchenmeister Wien',
        heroBadge: 'Wien · Innere Stadt · Stadthotellerie · Event- & Bankettgastronomie',
        h1Main: 'Koch gesucht in Wien?',
        h1Accent: 'Mietkoch & Küchenmeister für Stadthotellerie, Restaurants & Bankette.',
        lead: 'Ob Innenstadthotel am Ring, traditionsreiches Wiener Wirtshaus, gehobenes À-la-carte-Restaurant oder großes Bankett: Wenn in Wien kurzfristig ein Posten ausfällt oder die Küchenleitung Entlastung braucht, springt Küchenmeister Hermann Stöger routiniert und ohne lange Einarbeitung ein.',
        tourismIntro:
            'Wien ist Österreichs stärkste Ganzjahres-Städte-, Kultur- und Kongressdestination. Neben klassischen Sommer- und Städtereisespitzen sorgen im Herbst und Winter vor allem Kongresse, Advent, Weihnachtsfeiern und die Wiener Ballsaison für volle Auslastung in Hotel- und Eventküchen.',
        destinations: [
            { name: 'Innere Stadt (1. Bezirk) & Ringstraße', seasons: 'Ganzjahr', detail: 'Internationale 4- und 5-Sterne-Stadthotellerie, Palais-Bankette und anspruchsvolle Restaurantküchen.' },
            { name: 'Schönbrunn, Belvedere & Palais', seasons: 'Ganzjahr', detail: 'Kultur- und Ausflugshotellerie sowie festliche Galadinners, Empfänge und gehobene Gruppenverpflegung.' },
            { name: 'Messe Wien, Prater & Donauinsel', seasons: 'Ganzjahr', detail: 'Kongress-, Messe- und Businesshotellerie mit hohen Gästezahlen bei Frühstück, Business-Lunch und Bankett.' },
            { name: 'Mariahilf, Neubau & Josefstadt', seasons: 'Ganzjahr', detail: 'Lebhafte Innenstadt-Gastronomie mit dichtem Abendgeschäft und klarem Fokus auf Effizienz am Pass.' },
            { name: 'Grinzing, Döbling & Wiener Weinberge', seasons: 'Fokus Sommer', detail: 'Traditionelle Ausflugs-, Terrassen- und Genussgastronomie vom Frühjahr bis in den Spätherbst.' },
            { name: 'Flughafen- & Business-Hotellerie Wien', seasons: 'Ganzjahr', detail: 'Frühstücks-, Abend- und Konferenzküchen mit verlässlichen Standards rund um das ganze Jahr.' },
        ],
        winterFocusTitle: 'Advent, Weihnachtsfeiern & Wiener Ballsaison',
        winterFocusText:
            'Von November bis Februar verlangen Firmenfeiern, Adventgäste und die Wiener Ballsaison höchste Zuverlässigkeit in der Vorbereitung und bei der Menüausgabe. Hermann Stöger stabilisiert das Küchenteam bei Krankenständen, Urlauben oder Großveranstaltungen.',
        summerFocusTitle: 'Städtetourismus, Kongresse & Schanigarten-Saison',
        summerFocusText:
            'Zwischen Frühjahr und Herbst treffen internationale Städtereisende, Kongresse und volle Schanigärten auf typische Urlaubslücken im Team. Ein geprüfter Küchenmeister sichert Tempo, Qualität und Ruhe im laufenden Wiener Tagesgeschäft.',
        regionalAdvantage:
            'Über die Westachse (A1 und Westbahn) ab St. Peter in der Au ist Hermann Stöger direkt und planbar in allen Wiener Bezirken vor Ort – auch für mehrtägige Kongress-, Event- oder Vertretungseinsätze.',
        caseStudyIds: ['ms-arkona', 'restaurant-haller', 'schlosshotel-rosenegg'],
        faqs: [
            {
                q: 'In welchen Wiener Bezirken übernimmt Hermann Stöger Einsätze als Mietkoch?',
                a: 'Einsätze sind in ganz Wien möglich – von der Inneren Stadt (1. Bezirk) und den Innenbezirken über Schönbrunn, Prater und Messe Wien bis in alle Außenbezirke und das Wiener Umland.',
            },
            {
                q: 'Wie schnell kann ein Mietkoch bei einem Personalausfall in Wien starten?',
                a: 'Je nach Bedarf und aktueller Verfügbarkeit ist ein Einsatz oft innerhalb weniger Tage möglich. Ein direktes Telefonat unter +43 676 73 44 834 klärt Zeitraum und Einsatzbereich sofort.',
            },
            {
                q: 'Unterstützt Hermann Stöger in Wien auch bei Banketten, Galas, Messen oder Weihnachtsfeiern?',
                a: 'Ja. Durch Erfahrung mit Großveranstaltungen bis 350 Personen (Schlosshotel Rosenegg) sowie Gourmet-Banketten (MS Arkona) unterstützt er souverän bei Menüs, Buffets, Kongressen und Firmenfeiern.',
            },
            {
                q: 'Welche Einsatzdauern sind für Wiener Hotels und Restaurants möglich?',
                a: 'Die Dauer ist flexibel wählbar – von einzelnen Tagen und Veranstaltungswochenenden über mehrwöchige Urlaubs- und Krankenstandsvertretungen bis hin zu längeren Saison- oder Übergangsphasen.',
            },
            {
                q: 'Wie werden Honorar und Konditionen für Einsätze in Wien vereinbart?',
                a: 'Umfang, Position und Honorar werden transparent und individuell laut Vereinbarung festgelegt – ohne Vermittlungsgebühren einer Agentur.',
            },
        ],
    },
    {
        slug: 'oberoesterreich',
        path: '/mietkoch-oberoesterreich',
        name: 'Oberösterreich',
        adjective: 'Oberösterreichische',
        title: 'Mietkoch Oberösterreich',
        metaTitle: 'Koch gesucht in Oberösterreich? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Oberösterreich? Mietkoch Hermann Stöger für Salzkammergut, Pyhrn-Priel, Dachstein, Mühlviertel, Donau/Linz & Innviertel.',
        keywords:
            'Koch gesucht Oberösterreich, Mietkoch Oberösterreich, Koch Salzkammergut, Koch Attersee Traunsee, Koch Pyhrn Priel, Koch Linz, Koch Mühlviertel',
        heroBadge: 'Oberösterreich · Salzkammergut · Pyhrn-Priel · Mühlviertel · Linz',
        h1Main: 'Koch gesucht in Oberösterreich?',
        h1Accent: 'Schnelle Küchenunterstützung vom Salzkammergut bis ins Mühlviertel.',
        lead: 'Vom direkt angrenzenden Standort in St. Peter in der Au (Raum Steyr/Enns) erreicht Hermann Stöger Hotels und Restaurants in Oberösterreich besonders rasch – vom Salzkammergut und Pyhrn-Priel bis nach Linz, ins Mühlviertel und ins Innviertel.',
        tourismIntro:
            'Oberösterreich verbindet starke Sommer-Seenregionen im Salzkammergut mit beliebten Wintersportgebieten wie Hinterstoder, Wurzeralm und Dachstein-West sowie ganzjährig besuchten Thermen- und Businesshotels.',
        destinations: [
            { name: 'Salzkammergut (Attersee · Traunsee · Mondsee · Hallstatt)', seasons: 'Fokus Sommer', detail: 'Traditionsreiche Seehotellerie, Ausflugsgastronomie und gehobene Wirtshäuser mit starker Sommersaison.' },
            { name: 'Pyhrn-Priel (Hinterstoder · Wurzeralm · Windischgarsten)', seasons: 'Sommer & Winter', detail: 'Ski- und Familienhotels im Winter sowie aktive Wander- und Naturhotellerie im Sommer.' },
            { name: 'Dachstein Salzkammergut (Gosau · Bad Goisern · Obertraun)', seasons: 'Sommer & Winter', detail: 'Ferienhotellerie und Gruppengastronomie zwischen Skiregion Dachstein-West und Welterberegion.' },
            { name: 'Mühlviertel & Böhmerwald', seasons: 'Sommer & Winter', detail: 'Genuss-, Seminar- und Wellnesshotels sowie familiäre Landgasthöfe mit hoher Stammgast-Qualität.' },
            { name: 'Donau Oberösterreich & Raum Linz', seasons: 'Ganzjahr', detail: 'Business-, Kongress- und Stadthotellerie sowie Donauradweg-Gastronomie zwischen Linz, Steyr und Wels.' },
            { name: 'Innviertel & Thermenregion (Bad Schallerbach · Geinberg)', seasons: 'Ganzjahr', detail: 'Ganzjährig stark gebuchte Thermen-, Gesundheits- und Familienresorts mit hohem Buffet- und Menüanspruch.' },
        ],
        winterFocusTitle: 'Wintersaison & Thermenbetrieb in Oberösterreich',
        winterFocusText:
            'In den Skigebieten Pyhrn-Priel und Dachstein-West sowie in den oberösterreichischen Thermenhotels sorgt der Winter für volle Häuser. Hermann Stöger übernimmt bei Ausfällen sofort am Posten, am Pass oder als temporäre Küchenleitung.',
        summerFocusTitle: 'Sommersaison an den Seen & entlang der Donau',
        summerFocusText:
            'Zwischen Mai und September verlangen volle Terrassen am Traunsee, Attersee und Mondsee sowie Rad- und Ausflugsgäste im Donauraum ruhige und verlässliche Küchenabläufe – flexibel von einzelnen Tagen bis zur gesamten Saison.',
        regionalAdvantage:
            'Durch die unmittelbare Nähe zur oberösterreichischen Grenze (Steyr–Enns–Linz ist in kürzester Zeit erreichbar) sind auch sehr kurzfristige Einsätze bei akutem Personalausfall oder Veranstaltungen unkompliziert möglich.',
        caseStudyIds: ['hotel-latini', 'schlosshotel-rosenegg', 'restaurant-haller'],
        faqs: [
            {
                q: 'Wie schnell kann Hermann Stöger in Oberösterreich einspringen?',
                a: 'Durch die direkte Nachbarschaft des Standorts St. Peter in der Au zum Raum Steyr/Enns sind Einsätze in ganz Oberösterreich oft besonders kurzfristig innerhalb weniger Tage möglich.',
            },
            {
                q: 'In welchen oberösterreichischen Regionen ist ein Einsatz als Mietkoch möglich?',
                a: 'Im gesamten Bundesland – vom Salzkammergut (Attersee, Traunsee, Mondsee, Gosau) über Pyhrn-Priel und Linz/Wels/Steyr bis ins Mühlviertel und Innviertel.',
            },
            {
                q: 'Unterstützt Hermann Stöger sowohl in Sommer-Seehotels als auch in Thermen- oder Winterbetrieben?',
                a: 'Ja. Durch breite Praxis in Ferienhotellerie, À-la-carte und Bankett deckt er sowohl saisonale Spitzen als auch Ganzjahres-Thermen- und Businessbetriebe ab.',
            },
            {
                q: 'Welche Einsatzdauer kann vereinbart werden?',
                a: 'Von einzelnen Tagen und Bankett-Wochenenden über mehrwöchige Krankenstands- oder Urlaubsvertretungen bis zur gesamten Saison.',
            },
            {
                q: 'Wie erfolgen Beauftragung und Honorarvereinbarung?',
                a: 'Einsatzumfang, Position und Konditionen werden transparent und individuell laut Vereinbarung festgelegt.',
            },
        ],
    },
    {
        slug: 'niederoesterreich',
        path: '/mietkoch-niederoesterreich',
        name: 'Niederösterreich',
        adjective: 'Niederösterreichische',
        title: 'Mietkoch Niederösterreich',
        metaTitle: 'Koch gesucht in Niederösterreich? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch in Niederösterreich? Küchenmeister Hermann Stöger (Standort Mostviertel) für Wachau, Wiener Alpen, Waldviertel, Weinviertel & Wienerwald.',
        keywords:
            'Koch gesucht Niederösterreich, Mietkoch Niederösterreich, Koch Mostviertel, Koch Wachau, Koch Semmering Wiener Alpen, Koch Waldviertel, Küchenmeister Niederösterreich',
        heroBadge: 'Niederösterreich · Heimatstandort Mostviertel · Wachau · Wiener Alpen',
        h1Main: 'Koch gesucht in Niederösterreich?',
        h1Accent: 'Direkt aus dem Mostviertel – rasch in ganz Niederösterreich vor Ort.',
        lead: 'Mit eigenem Standort in St. Peter in der Au (Bezirk Amstetten, Mostviertel) ist Hermann Stöger in Niederösterreich zu Hause. Das bedeutet kürzeste Anfahrtswege für akute Vertretungen, Bankette und Saisonverstärkungen im gesamten Bundesland.',
        tourismIntro:
            'Niederösterreich vereint kulinarische Genussregionen wie Wachau, Weinviertel und Mostviertel mit starken Ganzjahres-Thermen und alpinen Ausflugs- sowie Winterzielen am Semmering, Hochkar, Ötscher und Schneeberg.',
        destinations: [
            { name: 'Mostviertel & Eisenstraße (Amstetten · Hochkar · Ötscher)', seasons: 'Sommer & Winter', detail: 'Heimatregion mit direkter Anfahrt – von Wirtshäusern über Seminarhotels bis zur Winter- und Bergregion.' },
            { name: 'Wachau, Krems & Nibelungengau', seasons: 'Fokus Sommer', detail: 'Weltkulturerbe-Tourismus mit anspruchsvoller Genuss-, Wein- und Ausflugsgastronomie von Frühjahr bis Herbst.' },
            { name: 'Wiener Alpen (Semmering · Rax · Schneeberg)', seasons: 'Sommer & Winter', detail: 'Traditionsreiche Berghotellerie, Sommerfrische und Wintersportbetrieb rund um Semmering und Wechsel.' },
            { name: 'Waldviertel (Thermen-, Gesundheits- & Genussbetriebe)', seasons: 'Ganzjahr', detail: 'Kur-, Gesundheits- und Naturhotels sowie gehobene Regionalküche mit ruhigem Ganzjahresbetrieb.' },
            { name: 'Weinviertel & Therme Laa', seasons: 'Ganzjahr', detail: 'Thermenhotellerie, Event- und Weingastronomie mit hoher Nachfrage rund um Veranstaltungen und Saisonspitzen.' },
            { name: 'Wienerwald, Baden & Zentralraum St. Pölten', seasons: 'Ganzjahr', detail: 'Tagungs-, Kur- und Stadthotellerie sowie Bankette und gehobene Gastronomie vor den Toren Wiens.' },
        ],
        winterFocusTitle: 'Wintersaison, Seminare & Thermen',
        winterFocusText:
            'Ob Skisaison am Hochkar, Ötscher und Semmering oder gut gebuchte Winterwochen in Thermen-, Kur- und Seminarhotels: bei plötzlichem Personalausfall steht Hermann Stöger aus nächster Nähe rasch bereit.',
        summerFocusTitle: 'Wachau, Mostviertel & Ausflugssaison',
        summerFocusText:
            'Zwischen April und November laufen Gastgärten, Ausflugslokale, Hochzeits-Locations und Genussbetriebe von der Wachau bis in den Wienerwald auf Hochtouren – ideal abgesichert durch flexible Unterstützung.',
        regionalAdvantage:
            'Heimvorteil in Niederösterreich: Durch den Standort in St. Peter in der Au (Bezirk Amstetten) entfallen lange Anreisen – perfekt für kurzfristige Vertretungen, Wochenend-Spitzen oder mehrwöchige Einsätze.',
        caseStudyIds: ['schlosshotel-rosenegg', 'restaurant-haller', 'ms-arkona'],
        faqs: [
            {
                q: 'Wo liegt Hermann Stögers Standort in Niederösterreich?',
                a: 'Der Standort liegt in St. Peter in der Au im Mostviertel (Bezirk Amstetten) – mit schneller Erreichbarkeit aller niederösterreichischen Viertel.',
            },
            {
                q: 'Welche Regionen in Niederösterreich werden als Mietkoch betreut?',
                a: 'Ganz Niederösterreich: Mostviertel, Wachau & Krems, Waldviertel, Weinviertel, Wiener Alpen (Semmering/Schneeberg) sowie Wienerwald, Baden und St. Pölten.',
            },
            {
                q: 'Sind auch kurzfristige Einsätze für einzelne Tage, Hochzeiten oder Bankette möglich?',
                a: 'Ja. Durch die kurzen Wege innerhalb Niederösterreichs sind neben mehrwöchigen und saisonalen Einsätzen auch gezielte Tages- oder Event-Einsätze sehr gut umsetzbar.',
            },
            {
                q: 'Unterstützt Hermann Stöger auch Seminar-, Kur- und Gesundheitshotels?',
                a: 'Ja. Strukturierte Küchenführung, konstante Qualität und verlässliche Abläufe passen ideal für Seminar-, Kur- und Thermenbetriebe.',
            },
            {
                q: 'Wie werden Konditionen vereinbart?',
                a: 'Einsatzzeitraum, Aufgabenbereich und Honorar werden transparent und direkt laut Vereinbarung fixiert.',
            },
        ],
    },
    {
        slug: 'burgenland',
        path: '/mietkoch-burgenland',
        name: 'Burgenland',
        adjective: 'Burgenländische',
        title: 'Mietkoch Burgenland',
        metaTitle: 'Koch gesucht im Burgenland? | Mietkoch & Küchenmeister Hermann Stöger',
        metaDescription:
            'Hotel oder Restaurant sucht Koch im Burgenland? Mietkoch Hermann Stöger unterstützt am Neusiedler See, im Seewinkel, in Lutzmannsburg, Stegersbach, Bad Tatzmannsdorf & ganz Burgenland.',
        keywords:
            'Koch gesucht Burgenland, Mietkoch Burgenland, Koch Neusiedler See, Koch Seewinkel, Koch Stegersbach, Koch Bad Tatzmannsdorf, Koch Lutzmannsburg',
        heroBadge: 'Burgenland · Neusiedler See · Seewinkel · Thermen- & Weinregion',
        h1Main: 'Koch gesucht im Burgenland?',
        h1Accent: 'Mietkoch & Küchenmeister für Seen-, Thermen- & Genussbetriebe.',
        lead: 'Vom Neusiedler See und dem Seewinkel bis zu den großen Thermen-, Golf- und Wellnessresorts im Mittel- und Südburgenland: Küchenmeister Hermann Stöger verstärkt burgenländische Hotel- und Restaurantküchen rasch und zuverlässig.',
        tourismIntro:
            'Das Burgenland verbindet eine intensive Frühlings- bis Herbstsaison rund um Neusiedler See, Seefestspiele und Weinregionen mit ganzjährig stark gebuchten Thermen- und Familienhotels in Lutzmannsburg, Stegersbach und Bad Tatzmannsdorf.',
        destinations: [
            { name: 'Neusiedler See (Podersdorf · Rust · Mörbisch)', seasons: 'Fokus Sommer', detail: 'Seehotellerie, Terrassenrestaurants, Seefestspiele und stark frequentierte Wochenend- und Feriengastronomie.' },
            { name: 'Seewinkel & Nationalparkregion (Illmitz · Frauenkirchen)', seasons: 'Ganzjahr', detail: 'Natur-, Wein- und Wellnesshotellerie (u. a. Thermenumfeld) mit Fokus auf regionale Spitzenqualität.' },
            { name: 'Mittelburgenland & Sonnentherme (Lutzmannsburg)', seasons: 'Ganzjahr', detail: 'Große Familien- und Thermenhotels mit hohem Anspruch an strukturierte Buffet- und Menüabläufe.' },
            { name: 'Südburgenland & Thermenregion (Stegersbach · Bad Tatzmannsdorf)', seasons: 'Ganzjahr', detail: 'Wellness-, Golf- und Gesundheitsresorts mit durchgehender Auslastung über alle vier Jahreszeiten.' },
            { name: 'Eisenstadt, Leithaberg & Rosalia', seasons: 'Ganzjahr', detail: 'Stadt-, Schloss- und Eventgastronomie sowie gehobene Wirtshaus- und Bankettküche.' },
            { name: 'Südburgenländische Weinidylle & Geschriebenstein', seasons: 'Fokus Sommer', detail: 'Genuss-, Ausflugs- und Buschenschank-nahe Gastronomie sowie Hochzeiten und kulinarische Veranstaltungen.' },
        ],
        winterFocusTitle: 'Wintersaison & Ganzjahres-Thermen im Burgenland',
        winterFocusText:
            'In den Herbst- und Wintermonaten verzeichnen die Thermen- und Familienresorts in Frauenkirchen, Lutzmannsburg, Bad Tatzmannsdorf und Stegersbach höchste Auslastung. Hermann Stöger stabilisiert Küchenteams bei Krankenstand oder Personalwechsel sofort.',
        summerFocusTitle: 'Sommersaison am Neusiedler See & Festspiele',
        summerFocusText:
            'Zwischen April und Oktober sorgen Bade-, Rad-, Segel- und Festspielgäste rund um Podersdorf, Rust und Mörbisch für volle Häuser. Verlässliche Küchenunterstützung für À-la-carte, Halbpension und Hochzeitsbankette.',
        regionalAdvantage:
            'Ob großes Thermenbuffet, gehobene Halbpension oder À-la-carte am See: Mit über 40 Jahren Erfahrung und Praxis bis zu 350 Gästen pro Service sorgt Hermann Stöger für ruhige, wirtschaftliche Abläufe.',
        caseStudyIds: ['schlosshotel-rosenegg', 'hotel-norica', 'ms-arkona'],
        faqs: [
            {
                q: 'In welchen Regionen des Burgenlands steht Hermann Stöger als Mietkoch zur Verfügung?',
                a: 'Im gesamten Burgenland – vom Neusiedler See (Podersdorf, Rust, Mörbisch) und dem Seewinkel über Eisenstadt und Lutzmannsburg bis nach Bad Tatzmannsdorf, Stegersbach und ins Südburgenland.',
            },
            {
                q: 'Hat Hermann Stöger Erfahrung für große Thermen- und Familienhotels im Burgenland?',
                a: 'Ja. Durch leitende Positionen in großen Ferien- und 4-Sterne-Hotels (bis 350 Personen im täglichen Menü- und Buffetgeschäft) ist die Organisation großer Volumen bestens vertraut.',
            },
            {
                q: 'Wie kurzfristig ist ein Einsatz bei Personalausfall im Burgenland möglich?',
                a: 'Je nach Bedarf und aktueller Verfügbarkeit innerhalb weniger Tage – ein kurzer Anruf genügt zur sofortigen Abstimmung.',
            },
            {
                q: 'Kann Hermann Stöger im Burgenland auch für die Sommersaison am See gebucht werden?',
                a: 'Ja. Die Einsatzdauer reicht flexibel von kurzfristigen Urlaubs- und Krankenstandsvertretungen über Events bis hin zu einer ganzen Saison.',
            },
            {
                q: 'Wie sind Honorar und Unterkunft vor Ort geregelt?',
                a: 'Alle Rahmenbedingungen inklusive Unterkunft und Honorar werden transparent und individuell laut Vereinbarung festgelegt.',
            },
        ],
    },
];

export const getRegionBySlug = (slug: RegionSlug): RegionData => {
    const found = REGIONS.find((r) => r.slug === slug);
    if (!found) {
        throw new Error(`Unknown region slug: ${slug}`);
    }
    return found;
};
