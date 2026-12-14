import { HeroSequence } from '../components/HeroSequence';
import { Header } from '../components/Header';
import { Button } from '../components/ui/Button';
import { Phone, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CookieBanner } from '../components/CookieBanner';
import { Footer } from '../components/Footer';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImpressionsGallery } from '../components/ImpressionsGallery';
import { AustriaMap } from '../components/AustriaMap';
import { FAQS } from '../data/faqs';
import { IMPRESSIONS } from '../data/impressions';
import { REGIONS, type RegionSlug } from '../data/regions';
import { EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF, PORTRAIT_WEBP } from '../data/site';

import { motion, useScroll, useTransform } from 'framer-motion';

export const LandingPage = () => {
    const heroRef = useRef<HTMLElement>(null);
    const [hoveredRegion, setHoveredRegion] = useState<RegionSlug | null>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end end'],
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.6, 0.9], [1, 1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.6, 0.9], [1, 1, 0.95]);

    const managementServices = [
        {
            title: 'Küchenmanagement',
            items: ['Stationsaufbau & Team-Organisation', 'Mise-en-place-Strukturen', 'Tages- & Ablaufpläne'],
        },
        {
            title: 'Menüplanung',
            items: ['Konzept-Optimierung', 'Wareneinsatz & Food Waste', 'Standardrezepte'],
        },
        {
            title: 'Consulting',
            items: [
                'Analyse von Betrieb, Abläufen und Wirtschaftlichkeit',
                'Klare, umsetzbare Handlungsempfehlungen',
                'Begleitung bei Veränderungsprozessen',
            ],
        },
        {
            title: 'Küchenkonzepte',
            items: [
                'Entwicklung praxistauglicher Küchenkonzepte',
                'Optimierte Arbeitswege und Abläufe',
                'Anpassung an Betriebsgröße und Angebot',
            ],
        },
        {
            title: 'Arbeitskonzepte',
            items: ['Logische Küchenwege & Layouts', 'Lager- & Produktionsstruktur', 'Effizienz-Standards'],
        },
        {
            title: 'Strategieberatung',
            items: [
                'Langfristige Ausrichtung von Küche und Angebot',
                'Unterstützung bei wichtigen Entscheidungen',
                'Verbindung von Qualität und Wirtschaftlichkeit',
            ],
        },
    ];

    const operativeServices = [
        {
            title: 'Mietkoch',
            items: [
                'Kurzfristige Küchenunterstützung & Vertretung',
                'Saisonspitzen, Banketts & ganze Saison',
                'Temporäre Küchenleitung in ganz Österreich',
            ],
            linkTo: '/koch-gesucht',
        },
        {
            title: 'HACCP & Hygiene',
            items: ['Gefahrenanalyse & CCPs', 'Reinigungs- & Kontrollpläne', 'Mitarbeiterschulung'],
        },
        {
            title: 'Teambildung',
            items: [
                'Aufbau stabiler Küchenteams',
                'Klare Rollen und Verantwortlichkeiten',
                'Unterstützung bei Einarbeitung und Motivation',
            ],
        },
    ];

    const references = [
        {
            title: 'Schlosshotel Rosenegg · Tirol',
            role: 'Küchenchef (4-Sterne)',
            text: 'Gesamtverantwortung für Menüs und Buffets bis 350 Personen sowie Einkauf, Dienst- und Einsatzplanung. Ruhige Führung in anspruchsvollen Situationen.',
        },
        {
            title: 'Restaurant Haller · Maria Alm',
            role: 'Küchenchef · Gault Millau (13/20 Punkte)',
            text: 'Ausgezeichnet mit 13 von 20 Punkten. Kreative, saisonale Küche auf höchstem Niveau mit hoher Akzeptanz.',
        },
        {
            title: 'Hotel Latini · Zell am See',
            role: 'Souschef / Chefkoch',
            text: 'Langjährige Küchenleitung inklusive Einkauf und Lehrlingsausbildung. Zwei Lehrlinge erfolgreich zur Prüfung mit Auszeichnung geführt.',
        },
        {
            title: 'Vital Hotel Rimmele · Südtirol',
            role: 'Küchenchef',
            text: 'Eigenverantwortliche Leitung des gesamten Küchenbereichs. Konstante Qualität, wirtschaftliche Arbeitsweise und motivierende Mitarbeiterführung.',
        },
        {
            title: 'Hotel Norica · Maria Alm',
            role: 'Chef de Partie / Entremetier',
            text: 'Hohe Eigenverantwortung im À-la-carte- und Grillbereich. Geschätzt für Einsatzbereitschaft, Loyalität und präzise Arbeitsweise.',
        },
        {
            title: 'Koch-Nationalteam',
            role: 'Internationale Wettbewerbe',
            text: 'Mehrfache Gold- und Silbermedaillen bei internationalen Kochbewerben sowie Teilnahme an der Koch-Olympiade in Berlin.',
        },
        {
            title: 'Küchenmeister · WIFI Salzburg',
            role: 'Staatlich geprüfter Küchenmeister',
            text: 'Küchenmeisterprüfung mit Schwerpunkt Küchenführung, Organisation, Wirtschaftlichkeit und Mitarbeiterführung.',
        },
    ];

    return (
        <div className="bg-background-cream min-h-screen">
            <Header />

            <main>
                {/* HERO SECTION — Scroll-Animation 1:1 erhalten */}
                <section ref={heroRef} className="relative h-[250vh] bg-primary">
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        <HeroSequence containerRef={heroRef} />

                        <motion.div
                            style={{ opacity: heroOpacity, scale: heroScale }}
                            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, ease: 'easeOut' }}
                                className="pointer-events-auto max-w-4xl"
                            >
                                <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-serif text-white mb-6 leading-[1.05] tracking-tight drop-shadow-2xl">
                                    Küchenmanagement <br />
                                    <span className="text-primary-red italic">das wirkt.</span>
                                </h1>
                                <p className="text-lg sm:text-xl md:text-2xl text-white/95 mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow">
                                    Strukturierte Abläufe, HACCP-Sicherheit und schnelle Küchenunterstützung als Mietkoch – für Hotels und Restaurants in ganz Österreich.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <Button
                                        href={EMAIL_HREF}
                                        className="text-base md:text-lg px-8 py-4"
                                        aria-label="Anfrage für Erstgespräch senden"
                                    >
                                        Erstgespräch anfragen
                                    </Button>
                                    <Link
                                        to="/koch-gesucht"
                                        className="inline-flex items-center justify-center gap-2 rounded-md border border-background-cream/85 text-background-cream hover:bg-background-cream hover:text-primary-dark text-base md:text-lg font-medium px-8 py-4 bg-primary/45 transition-colors duration-200"
                                    >
                                        Koch gesucht? Direkt anfragen
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* DREI SCHWERPUNKTE */}
                <section className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">
                                Drei Schwerpunkte, die im Service zählen.
                            </h2>
                            <p className="text-sm font-medium tracking-[0.06em] text-primary/65 mt-5">
                                40+ Jahre Praxis · Staatlich geprüfter Küchenmeister · Österreichweit
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
                            {[
                                {
                                    title: 'Abläufe & Team entlasten',
                                    text: 'Klare Stationen, saubere Übergaben, weniger Hektik – damit Küche und Service ruhig zusammenarbeiten.',
                                },
                                {
                                    title: 'Menüplanung mit System',
                                    text: 'Kalkulation, Wareneinsatz, Portionierung und Einkauf – nachvollziehbar, praxistauglich und wirtschaftlich.',
                                },
                                {
                                    title: 'HACCP: rechtssicher im Alltag',
                                    text: 'Von der Risikoanalyse bis zur Dokumentation – so aufgebaut, dass Ihr Team es im täglichen Betrieb wirklich lebt.',
                                },
                            ].map((item, index) => (
                                <div key={item.title}>
                                    <p className="text-xs font-semibold tracking-[0.18em] text-primary-red mb-4">
                                        0{index + 1}
                                    </p>
                                    <span className="block w-7 h-0.5 bg-primary-red/60 mb-5" aria-hidden="true" />
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4">
                                        {item.title}
                                    </h3>
                                    <p className="text-primary/75 leading-relaxed text-lg max-w-[42ch]">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* BENEFITS */}
                <section id="benefits" className="py-28 md:py-36 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-16 items-start">
                            <div className="lg:col-span-6">
                                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-6 leading-tight">
                                    Ruhige Abläufe.<br />
                                    <span className="text-primary-red">Verlässliche Küche.</span>
                                </h2>
                                <p className="text-xl text-primary/75 mb-10 leading-relaxed max-w-[55ch]">
                                    Sie erhalten ein Küchen- und Hygienesystem, das zu Ihrem Betrieb passt – nicht umgekehrt. Praxisnah und sofort wirksam.
                                </p>

                                <ul className="space-y-4">
                                    {[
                                        'Ruhigere Abläufe im Küchenalltag',
                                        'Nachvollziehbare Standards für Ihr Team',
                                        'Rechtssichere HACCP-Dokumentation',
                                        'Verbesserter Wareneinsatz & weniger Food Waste',
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-4 text-lg text-primary/85">
                                            <span className="mt-2.5 w-2 h-2 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="lg:col-span-6 space-y-6">
                                {[
                                    { title: 'Praxisnah', desc: 'Lösungen aus 40 Jahren eigener Küchenpraxis – direkt im laufenden Service umsetzbar.' },
                                    { title: 'Individuell', desc: 'Abgestimmt auf Betriebsgröße, Gästeprofil und die tatsächliche Teamstärke Ihres Hauses.' },
                                    { title: 'Nachhaltig', desc: 'Klare Strukturen und einfache Checklisten, die auch nach dem Projekt Bestand haben.' },
                                ].map((value) => (
                                    <div key={value.title} className="rounded-xl bg-background-cream/55 p-7 md:p-8">
                                        <h3 className="text-2xl font-serif text-primary mb-2">{value.title}</h3>
                                        <p className="text-primary/75 text-lg leading-relaxed max-w-[55ch]">{value.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* COMPACT KOCH GESUCHT TEASER — Niedriger Cognitive Load */}
                <section id="koch-gesucht" className="py-28 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mb-10">
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                Koch gesucht?{' '}
                                <span className="text-primary-red italic">Schnelle Hilfe</span> für Hotel und Restaurant.
                            </h2>
                            <p className="text-xl text-background-cream/85 leading-relaxed font-light max-w-[66ch]">
                                Ob unerwarteter Personalausfall, Krankenstand, Hochsaison, Bankett oder temporäre Küchenleitung: Hermann Stöger unterstützt Betriebe österreichweit in allen neun Bundesländern – als erfahrener Profikoch und geprüfter Küchenmeister.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-14">
                            {[
                                { label: 'Vorlaufzeit', value: 'In wenigen Tagen' },
                                { label: 'Einsatzdauer', value: 'Tage, Wochen & Saison' },
                                { label: 'Einsatzgebiet', value: 'Österreichweit (9 Bundesländer)' },
                                { label: 'Konditionen', value: 'Laut Vereinbarung' },
                            ].map((fact) => (
                                <div key={fact.label}>
                                    <p className="text-xs uppercase tracking-[0.12em] text-background-cream/65 mb-1">
                                        {fact.label}
                                    </p>
                                    <p className="text-base text-white font-medium">{fact.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
                            <AustriaMap
                                variant="dark"
                                regions={REGIONS}
                                activeSlug={hoveredRegion}
                                onHoverSlug={setHoveredRegion}
                                className="h-full"
                            />

                            <div className="bg-background-cream text-primary p-8 md:p-10 rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.18)] flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-3 leading-tight">
                                        Verlässlicher Profikoch ohne lange Einarbeitung.
                                    </h3>
                                    <p className="text-primary/75 text-base leading-relaxed mb-6">
                                        Als staatlich geprüfter Küchenmeister mit über 40 Jahren Praxis übernimmt Hermann Stöger am Pass und am Posten vom ersten Service an – ruhig, sauber und routiniert.
                                    </p>
                                    <ul className="space-y-3 text-primary/80 text-base mb-6">
                                        <li className="flex items-start gap-3">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Notfall-Einsätze bei Krankenstand, Urlaub oder plötzlichem Personalausfall</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Winter- &amp; Sommersaison, Halbpension, Buffet und À-la-carte</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Events, Banketts, Feiern und stark frequentierte Wochenenden</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Temporäre Küchenleitung, Postenorganisation und Qualitätssicherung</span>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <p className="border-t border-primary/10 pt-5 mb-6 text-sm text-primary/75 leading-relaxed">
                                        <strong className="text-primary font-semibold">Direkte Abstimmung:</strong> Nennen Sie kurz Zeitraum, Ort und gesuchten Posten – Sie erhalten rasch eine verlässliche Rückmeldung zur Verfügbarkeit.
                                    </p>

                                    <div className="space-y-3">
                                        <Link
                                            to="/koch-gesucht"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary-red px-6 py-4 text-base font-medium text-background-cream hover:bg-secondary-red transition-colors"
                                        >
                                            Alle Details zu „Koch gesucht?“
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                        <a
                                            href={PHONE_HREF}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary/25 px-6 py-3.5 text-base font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
                                        >
                                            <Phone className="w-4 h-4 flex-shrink-0" />
                                            Direkt anrufen: {PHONE_DISPLAY}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ABOUT / ÜBER MICH */}
                <section id="about" className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
                            <figure className="lg:col-span-5 order-2 lg:order-1">
                                <div className="relative max-w-sm mx-auto lg:mx-0 pb-8">
                                    <div className="overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,48,73,0.12)]">
                                        <img
                                            src={PORTRAIT_WEBP}
                                            alt="Hermann Stöger – Geprüfter Küchenmeister, Mietkoch und Berater für Hotellerie und Gastronomie in Österreich"
                                            width={425}
                                            height={600}
                                            loading="lazy"
                                            className="w-full aspect-[3/4] object-cover object-top"
                                        />
                                    </div>
                                    <figcaption className="relative z-10 -mt-12 mx-4 sm:mx-0 sm:ml-6 sm:-mr-4 rounded-xl bg-primary text-background-cream p-6 shadow-[0_16px_40px_rgba(0,48,73,0.22)]">
                                        <span className="block w-8 h-0.5 bg-primary-red mb-3" aria-hidden="true" />
                                        <p className="font-serif text-xl text-white leading-snug">
                                            Hermann Stöger
                                        </p>
                                        <p className="text-sm text-background-cream/80 mt-1">
                                            Staatlich geprüfter Küchenmeister · 40+ Jahre Praxis
                                        </p>
                                    </figcaption>
                                </div>
                            </figure>

                            <div className="lg:col-span-7 order-1 lg:order-2">
                                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-8 leading-tight">
                                    Profikoch mit Erfahrung,{' '}
                                    <span className="italic">Verantwortung und Überblick.</span>
                                </h2>
                                <p className="text-xl text-primary/80 mb-8 leading-relaxed max-w-[62ch]">
                                    Ich begleite Gastronomie- und Hotelbetriebe dabei, ihre Küche so aufzustellen, dass Qualität, Wirtschaftlichkeit und Sicherheit dauerhaft zusammenpassen. Mein Fokus liegt auf praxistauglichen Lösungen, die im laufenden Betrieb funktionieren und vom Team getragen werden.
                                </p>

                                <div className="mb-10">
                                    <h3 className="text-xl font-serif text-primary mb-4">
                                        Erfahrung und Qualifikation auf einen Blick
                                    </h3>
                                    <ul className="space-y-3">
                                        {[
                                            'Über 40 Jahre Erfahrung in Küche, Organisation und Führung',
                                            'Sicherheits- und Vertrauensperson mit Blick auf Verantwortung, Abläufe und Teamstabilität',
                                            'Ehemaliges Mitglied der österreichischen Koch-Nationalmannschaft mit internationaler Wettbewerbserfahrung',
                                        ].map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-primary/80 text-lg">
                                                <span className="mt-2.5 w-1.5 h-1.5 bg-primary-red rounded-full flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="rounded-xl bg-white/80 p-7 md:p-8 shadow-[0_10px_30px_rgba(0,48,73,0.05)]">
                                    <h3 className="font-serif text-xl text-primary mb-2">
                                        Mein Arbeitsansatz ist klar strukturiert:
                                    </h3>
                                    <p className="text-lg text-primary/80 leading-relaxed max-w-[60ch]">
                                        Analyse, Planung, Umsetzung, Schulung und nachhaltige Stabilisierung. So entstehen Küchen- und Hygienesysteme, die nicht nur heute funktionieren, sondern langfristig Bestand haben.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SERVICES — Zweigeteiltes Editorial-Verzeichnis */}
                <section id="services" className="py-28 md:py-36 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">
                                Leistungsspektrum für Ihre Küche.
                            </h2>
                        </div>

                        <div className="space-y-20 mb-16">
                            <div>
                                <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-primary-red mb-10">
                                    Küchenführung, Organisation &amp; Wirtschaftlichkeit
                                </h3>
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-12">
                                    {managementServices.map((service) => (
                                        <div key={service.title}>
                                            <h4 className="text-2xl font-serif text-primary mb-4">{service.title}</h4>
                                            <ul className="space-y-2.5">
                                                {service.items.map((item) => (
                                                    <li key={item} className="flex items-start gap-3 text-primary/75 text-base">
                                                        <span className="mt-2 w-1.5 h-1.5 bg-primary-red rounded-full flex-shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-primary-red mb-10">
                                    Team, Hygiene &amp; operative Verstärkung
                                </h3>
                                <div className="grid md:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-12">
                                    {operativeServices.map((service) => (
                                        <div key={service.title} className="flex flex-col justify-between">
                                            <div>
                                                <h4 className="text-2xl font-serif text-primary mb-4">{service.title}</h4>
                                                <ul className="space-y-2.5">
                                                    {service.items.map((item) => (
                                                        <li key={item} className="flex items-start gap-3 text-primary/75 text-base">
                                                            <span className="mt-2 w-1.5 h-1.5 bg-primary-red rounded-full flex-shrink-0" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            {service.linkTo && (
                                                <Link
                                                    to={service.linkTo}
                                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-red hover:text-secondary-red transition-colors"
                                                >
                                                    Zur Seite „Koch gesucht?“
                                                    <ArrowRight className="w-4 h-4" />
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <Button href={EMAIL_HREF} variant="primary" className="text-base md:text-lg px-9 py-4">
                                Leistungspaket besprechen
                            </Button>
                        </div>
                    </div>
                </section>

                {/* REFERENZEN — Ruhige, gut lesbare Stationen-Tafel ohne Marquee */}
                <section id="testimonials" className="py-28 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-7xl font-serif leading-tight text-white">
                                Stationen aus über 40 Jahren <span className="text-primary-red italic">Praxis.</span>
                            </h2>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
                            {/* LEFT COLUMN: Witzigmann-Zitat + MS Arkona */}
                            <div className="lg:col-span-5 space-y-12">
                                <blockquote className="border-l-2 border-primary-red pl-6 py-2">
                                    <p className="text-white font-serif text-2xl md:text-3xl italic leading-snug mb-4">
                                        &bdquo;Ich sehe Hermann Stöger als den jüngsten Kardinal unter den deutschsprachigen Köchen.&ldquo;
                                    </p>
                                    <footer className="text-sm text-background-cream/70">
                                        — Eckart Witzigmann
                                    </footer>
                                </blockquote>

                                <div>
                                    <h3 className="text-2xl md:text-3xl font-serif mb-2 text-white">
                                        MS Arkona · Internationale Gourmetreise
                                    </h3>
                                    <p className="text-background-cream/75 text-sm mb-5">
                                        Mitglied des österreichischen Koch-Nationalteams
                                    </p>
                                    <div className="space-y-4 text-background-cream/80 text-base md:text-lg leading-relaxed font-light">
                                        <p>
                                            Im Rahmen einer internationalen Gourmetreise auf der MS Arkona arbeitete Hermann Stöger gemeinsam mit führenden Spitzenköchen an Bord eines Luxusliners mit 360 Feinschmeckern. Nach wenigen Tagen prägte das Team maßgeblich die kulinarische Ausrichtung und begeisterte Gäste mit hochwertiger, bodenständiger österreichischer Küche.
                                        </p>
                                        <p>
                                            Besonders hervorgehoben wurden seine fachliche Reife, seine Kreativität sowie seine souveräne Leistung unter anspruchsvollen Bedingungen.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: Ruhige Stationen-Liste */}
                            <div className="lg:col-span-7 space-y-4">
                                {references.map((ref) => (
                                    <div key={ref.title} className="rounded-xl bg-white/[0.06] p-6 sm:p-7 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                                        <div className="sm:col-span-5">
                                            <h3 className="text-xl font-serif text-white">{ref.title}</h3>
                                            <p className="text-sm text-background-cream/65 mt-1">{ref.role}</p>
                                        </div>
                                        <p className="sm:col-span-7 text-background-cream/80 text-base leading-relaxed font-light">
                                            {ref.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* IMPRESSIONEN */}
                <ImpressionsGallery
                    id="impressionen"
                    variant="mosaic"
                    photos={IMPRESSIONS}
                    initialVisibleCount={12}
                    heading="Einblicke aus Küche und Service"
                    intro="Echte Teller, Bankette und Eindrücke aus über 40 Jahren Küchenpraxis."
                    theme="white"
                />

                {/* FAQ — Natives Akkordeon */}
                <section id="faq" className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="mb-14">
                            <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">
                                Häufige Fragen
                            </h2>
                        </div>

                        <FaqAccordion items={FAQS} />
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-32 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6 max-w-4xl text-center">
                        <h2 className="text-4xl md:text-7xl font-serif text-white mb-6 leading-tight">
                            Sprechen wir über <span className="text-primary-red italic">Ihre Küche.</span>
                        </h2>
                        <p className="text-xl mb-10 text-background-cream/80 font-light leading-relaxed max-w-2xl mx-auto">
                            Starten Sie mit einem unverbindlichen Erstgespräch oder fragen Sie direkt Unterstützung als Mietkoch an.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                href={EMAIL_HREF}
                                className="text-lg px-9 py-4"
                                aria-label="Jetzt Erstgespräch anfragen"
                            >
                                Erstgespräch anfragen
                            </Button>
                            <Button
                                href={PHONE_HREF}
                                variant="secondary"
                                className="text-lg px-9 py-4 gap-3"
                                aria-label={`Direkt anrufen unter ${PHONE_DISPLAY}`}
                            >
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                {PHONE_DISPLAY}
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <CookieBanner />
        </div>
    );
};
