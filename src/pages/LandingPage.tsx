import { HeroSequence } from '../components/HeroSequence';
import { Header } from '../components/Header';
import { Button } from '../components/ui/Button';
import { CheckCircle2, TrendingUp, ShieldCheck, Phone, ArrowRight, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CookieBanner } from '../components/CookieBanner';
import { Footer } from '../components/Footer';
import { FAQS } from '../data/faqs';
import { REGIONS } from '../data/regions';
import { EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF, PORTRAIT_WEBP } from '../data/site';

import { motion, useScroll, useTransform } from 'framer-motion';

export const LandingPage = () => {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end end'],
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.6, 0.9], [1, 1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.6, 0.9], [1, 1, 0.95]);

    const references = [
        {
            title: 'Hotel Norica · Maria Alm',
            role: 'Chef de Partie / Entremetier',
            text: 'Zuverlässiger Profikoch mit hoher Eigenverantwortung im À-la-carte- und Grillbereich. Besonders geschätzt für Einsatzbereitschaft, Loyalität und präzise Arbeitsweise.',
        },
        {
            title: 'Koch-Nationalteam',
            role: 'Internationale Wettbewerbe',
            text: 'Mehrfache Gold- und Silbermedaillen bei internationalen Kochbewerben sowie Teilnahme an der Koch-Olympiade in Berlin. Teamarbeit auf Spitzenniveau.',
        },
        {
            title: 'Küchenmeister · WIFI Salzburg',
            role: 'Geprüfter Küchenmeister',
            text: 'Erfolgreich absolvierte Küchenmeisterprüfung mit Schwerpunkt Küchenführung, Organisation, Wirtschaftlichkeit und Mitarbeiterführung.',
        },
        {
            title: 'Vital Hotel Rimmele · Südtirol',
            role: 'Küchenchef',
            text: 'Eigenverantwortliche Leitung des gesamten Küchenbereichs. Konstante Qualität, wirtschaftliche Arbeitsweise und motivierende Mitarbeiterführung.',
        },
        {
            title: 'Schlosshotel Rosenegg · Tirol',
            role: 'Küchenchef (4-Sterne)',
            text: 'Gesamtverantwortung für Menüs/Buffets für bis zu 350 Personen sowie Einkauf, Dienst- und Einsatzplanung. Ruhige Führung in anspruchsvollen Situationen.',
        },
        {
            title: 'Restaurant Haller · Maria Alm',
            role: 'Küchenchef · Gault Millau',
            text: 'Ausgezeichnet mit 13 von 20 Punkten. Kreative, saisonale Küche auf höchstem Niveau mit hoher Akzeptanz.',
        },
        {
            title: 'Hotel Latini · Zell am See',
            role: 'Souschef / Chefkoch',
            text: 'Langjährige Küchenleitung inklusive Einkauf und Lehrlingsausbildung. Zwei Lehrlinge erfolgreich zur Prüfung mit Auszeichnung geführt.',
        },
    ];

    return (
        <div className="bg-background-cream min-h-screen">
            <Header />

            <main>
                {/* HERO SECTION */}
                <section ref={heroRef} className="relative h-[250vh] bg-primary">
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        <HeroSequence containerRef={heroRef} />

                        <motion.div
                            style={{ opacity: heroOpacity, scale: heroScale }}
                            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                                className="pointer-events-auto max-w-5xl"
                            >
                                <span className="inline-block text-background-cream/90 font-mono text-xs md:text-sm uppercase tracking-[0.28em] mb-6 px-4 py-1.5 rounded-full bg-primary/60 backdrop-blur-sm border border-white/15">
                                    Küchenmeister · Mietkoch · Österreich
                                </span>
                                <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-serif text-white mb-8 leading-[1.08] xl:leading-[0.95] tracking-tighter drop-shadow-2xl">
                                    Küchenmanagement <br />
                                    <span className="text-primary-red italic">das wirkt.</span>
                                </h1>
                                <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-3xl mx-auto font-light leading-relaxed drop-shadow">
                                    Strukturierte Abläufe, HACCP-Sicherheit und schnelle Küchenunterstützung als Mietkoch – für Hotels und Restaurants in ganz Österreich.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <Button
                                        href={EMAIL_HREF}
                                        className="button-glow text-lg px-10 py-4"
                                        aria-label="Anfrage für Erstgespräch senden"
                                    >
                                        Erstgespräch anfragen
                                    </Button>
                                    <Link
                                        to="/koch-gesucht"
                                        className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-background-cream text-background-cream hover:bg-background-cream hover:text-primary-dark text-lg font-medium px-8 py-4 bg-primary/50 backdrop-blur-sm transition-all duration-300"
                                    >
                                        Koch gesucht? Direkt anfragen
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* HIGHLIGHTS SECTION */}
                <section className="py-24 relative z-30 bg-background-cream border-t border-primary/5">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-20">
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-primary-red uppercase tracking-[0.3em] text-sm font-bold block mb-4"
                            >
                                Expertise &amp; Schwerpunkte
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-6xl font-serif text-primary leading-tight"
                            >
                                Küchenmanagement <br className="hidden md:block" />
                                <span className="italic">neu gedacht.</span>
                            </motion.h2>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-10">
                            {[
                                {
                                    title: 'Abläufe & Team entlasten',
                                    text: 'Klare Stationen, saubere Übergaben, weniger Stress – mehr Servicequalität.',
                                    icon: <TrendingUp className="w-8 h-8 text-primary-red" />,
                                },
                                {
                                    title: 'Menüplanung mit System',
                                    text: 'Kalkulation, Wareneinsatz, Portionierung & Planung – nachvollziehbar und praxisnah.',
                                    icon: <CheckCircle2 className="w-8 h-8 text-primary-red" />,
                                },
                                {
                                    title: 'HACCP: rechtssicher',
                                    text: 'Von Risikoanalyse bis Doku – so, dass es im Alltag wirklich gelebt wird.',
                                    icon: <ShieldCheck className="w-8 h-8 text-primary-red" />,
                                },
                            ].map((card, i) => (
                                <motion.div
                                    key={card.title}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: i * 0.2 }}
                                    className="glass-white p-12 rounded-[2.5rem] group hover:bg-white transition-all duration-700 hover:shadow-[0_32px_64px_-16px_rgba(0,48,73,0.1)] hover:-translate-y-3"
                                >
                                    <div className="mb-8 p-5 bg-background-cream rounded-2xl w-fit group-hover:bg-primary-red/10 transition-colors duration-500">
                                        {card.icon}
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-6 group-hover:text-primary-red transition-colors duration-500">
                                        {card.title}
                                    </h3>
                                    <p className="text-primary/70 leading-relaxed text-lg">{card.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* BENEFITS */}
                <section id="benefits" className="py-32 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-20 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-6 block">
                                    Warum Hermann Stöger
                                </span>
                                <h2 className="text-5xl md:text-7xl font-serif text-primary mb-8 leading-tight">
                                    Weniger Chaos.<br />
                                    <span className="text-primary-red">Mehr Kontrolle.</span>
                                </h2>
                                <p className="text-xl text-primary/70 mb-12 leading-relaxed">
                                    Sie erhalten ein Küchen- und Hygienesystem, das zu Ihrem Betrieb passt – nicht umgekehrt. Praxisnah und sofort wirksam.
                                </p>

                                <div className="space-y-6">
                                    {[
                                        'Ruhigere Abläufe im Küchenalltag',
                                        'Nachvollziehbare Standards für Ihr Team',
                                        'Rechtssichere HACCP-Dokumentation',
                                        'Verbesserter Wareneinsatz & weniger Food Waste',
                                    ].map((item, i) => (
                                        <motion.div
                                            key={item}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + i * 0.1 }}
                                            className="flex items-center gap-4 text-lg text-primary/80"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-primary-red/10 flex items-center justify-center flex-shrink-0">
                                                <div className="w-2 h-2 rounded-full bg-primary-red" />
                                            </div>
                                            <span>{item}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <div className="grid gap-6">
                                {[
                                    { title: 'Praxisnah', desc: 'sofort umsetzbare Lösungen' },
                                    { title: 'Individuell', desc: 'abgestimmt auf Größe & Konzept' },
                                    { title: 'Nachhaltig', desc: 'dauerhaft wirksame Strukturen' },
                                ].map((value, i) => (
                                    <motion.div
                                        key={value.title}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.2 }}
                                        className="bg-background-cream/30 p-10 rounded-3xl border border-primary/5 hover:border-primary-red/20 transition-colors group"
                                    >
                                        <h3 className="text-2xl font-serif text-primary mb-2 group-hover:text-primary-red transition-colors">
                                            {value.title}
                                        </h3>
                                        <p className="text-primary/60 text-lg">{value.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* COMPACT KOCH GESUCHT TEASER */}
                <section id="koch-gesucht" className="py-28 bg-primary text-background-cream relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary-red/10 to-transparent pointer-events-none" />
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-7">
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-5 block font-bold">
                                    Mietkoch &amp; Küchenunterstützung
                                </span>
                                <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                    Koch gesucht?{' '}
                                    <span className="text-primary-red italic">Schnelle Hilfe</span> für Hotel &amp; Restaurant.
                                </h2>
                                <p className="text-xl text-white/80 leading-relaxed font-light mb-8">
                                    Ob unerwarteter Personalausfall, Krankenstand, Hochsaison, Bankett oder temporäre Küchenleitung: Hermann Stöger unterstützt Betriebe{' '}
                                    <strong className="text-white font-medium">
                                        österreichweit in allen 9 Bundesländern
                                    </strong>{' '}
                                    – als erfahrener Profikoch und geprüfter Küchenmeister.
                                </p>

                                <div className="grid sm:grid-cols-3 gap-4 border-y border-white/10 py-6 mb-8">
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1">Vorlaufzeit</p>
                                        <p className="text-white font-medium">In wenigen Tagen</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1">Einsatzdauer</p>
                                        <p className="text-white font-medium">Tage, Wochen &amp; Saison</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1">Konditionen</p>
                                        <p className="text-white font-medium">Laut Vereinbarung</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2.5 items-center">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/60 mr-1">
                                        <MapPin className="w-3.5 h-3.5 text-primary-red" />
                                        Regionen:
                                    </span>
                                    {REGIONS.map((region) => (
                                        <Link
                                            key={region.slug}
                                            to={region.path}
                                            className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/90 hover:border-primary-red hover:bg-primary-red hover:text-white transition-colors"
                                        >
                                            Mietkoch {region.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="bg-background-cream text-primary p-9 md:p-11 rounded-[2.5rem] shadow-2xl">
                                    <span className="text-primary-red font-mono text-xs tracking-widest uppercase mb-3 block font-bold">
                                        Sofortige Unterstützung anfragen
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4 leading-tight">
                                        Verlässlicher Profikoch ohne lange Einarbeitung.
                                    </h3>
                                    <ul className="space-y-2.5 text-primary/80 text-base mb-8">
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Notfall-Einsätze bei Krankenstand &amp; Personalausfall</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Winter- &amp; Sommersaison, Halbpension &amp; À-la-carte</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-red flex-shrink-0" />
                                            <span>Events, Banketts &amp; temporäre Küchenleitung</span>
                                        </li>
                                    </ul>

                                    <div className="space-y-3">
                                        <Link
                                            to="/koch-gesucht"
                                            className="button-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-red px-8 py-4 text-base md:text-lg font-medium text-background-cream shadow-lg hover:bg-secondary-red transition-all"
                                        >
                                            Alle Details zu „Koch gesucht?“
                                            <ArrowRight className="w-5 h-5" />
                                        </Link>
                                        <a
                                            href={PHONE_HREF}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary/20 px-8 py-3.5 text-base font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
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
                <section id="about" className="py-32 bg-background-cream/50 relative overflow-hidden">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="grid md:grid-cols-2 gap-20 items-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="order-2 md:order-1 relative"
                            >
                                <div className="absolute -inset-4 border border-primary-red/20 rounded-3xl -z-10 translate-x-8 translate-y-8" />
                                <img
                                    src={PORTRAIT_WEBP}
                                    alt="Hermann Stöger – Geprüfter Küchenmeister, Mietkoch und Berater für Hotellerie und Gastronomie in Österreich"
                                    width={425}
                                    height={600}
                                    loading="lazy"
                                    className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
                                />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="order-1 md:order-2"
                            >
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-6 block">
                                    Über mich
                                </span>
                                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-8 leading-tight">
                                    Profikoch mit Erfahrung, <br className="hidden xl:block" />
                                    <span className="italic">Verantwortung und Überblick.</span>
                                </h2>
                                <p className="text-xl text-primary/70 mb-8 leading-relaxed">
                                    Ich begleite Gastronomie- und Hotelbetriebe dabei, ihre Küche so aufzustellen, dass Qualität, Wirtschaftlichkeit und Sicherheit dauerhaft zusammenpassen. Mein Fokus liegt auf praxistauglichen Lösungen, die im laufenden Betrieb funktionieren und vom Team getragen werden.
                                </p>

                                <div className="mb-10 space-y-4">
                                    <h3 className="text-xl font-serif text-primary mb-4">
                                        Meine Erfahrung und Qualifikation auf einen Blick:
                                    </h3>
                                    <ul className="space-y-3">
                                        {[
                                            'Über 40 Jahre Erfahrung in Küche, Organisation und Führung',
                                            'Sicherheits- und Vertrauensperson, mit Blick auf Verantwortung, Abläufe und Teamstabilität',
                                            'Ehemaliges Mitglied der österreichischen Koch-Nationalmannschaft mit internationaler Wettbewerbserfahrung',
                                        ].map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-primary/70 text-lg">
                                                <span className="mt-2.5 w-1.5 h-1.5 bg-primary-red rounded-full flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5">
                                    <p className="text-lg text-primary/80 leading-relaxed">
                                        <span className="font-serif text-xl text-primary block mb-2">
                                            Mein Arbeitsansatz ist klar strukturiert:
                                        </span>
                                        Analyse, Planung, Umsetzung, Schulung und nachhaltige Stabilisierung. So entstehen Küchen- und Hygienesysteme, die nicht nur heute funktionieren, sondern langfristig Bestand haben.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* SERVICES */}
                <section id="services" className="py-32 bg-white relative overflow-hidden">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-20 text-balance">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-6 block">
                                Leistungsspektrum
                            </span>
                            <h2 className="text-5xl md:text-7xl font-serif text-primary leading-tight">
                                Expertise für eine rentable Küche
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                            {[
                                {
                                    title: 'Consulting',
                                    items: [
                                        'Analyse von Betrieb, Abläufen und Wirtschaftlichkeit',
                                        'Klare, umsetzbare Handlungsempfehlungen',
                                        'Begleitung bei Veränderungsprozessen',
                                    ],
                                    color: 'bg-primary',
                                },
                                {
                                    title: 'Küchenkonzepte',
                                    items: [
                                        'Entwicklung praxistauglicher Küchenkonzepte',
                                        'Optimierte Arbeitswege und Abläufe',
                                        'Anpassung an Betriebsgröße und Angebot',
                                    ],
                                    color: 'bg-primary-red',
                                },
                                {
                                    title: 'Teambildung',
                                    items: [
                                        'Aufbau stabiler Küchenteams',
                                        'Klare Rollen und Verantwortlichkeiten',
                                        'Unterstützung bei Einarbeitung und Motivation',
                                    ],
                                    color: 'bg-support-blue',
                                },
                                {
                                    title: 'Strategieberatung',
                                    items: [
                                        'Langfristige Ausrichtung von Küche und Angebot',
                                        'Unterstützung bei wichtigen Entscheidungen',
                                        'Verbindung von Qualität und Wirtschaftlichkeit',
                                    ],
                                    color: 'bg-secondary-red',
                                },
                                {
                                    title: 'Küchenmanagement',
                                    items: [
                                        'Stationsaufbau & Team-Organisation',
                                        'Mise-en-place-Strukturen',
                                        'Tages- & Ablaufpläne',
                                    ],
                                    color: 'bg-primary-red',
                                },
                                {
                                    title: 'Arbeitskonzepte',
                                    items: ['Logische Küchenwege & Layouts', 'Lager- & Produktionsstruktur', 'Effizienz-Standards'],
                                    color: 'bg-primary',
                                },
                                {
                                    title: 'Menüplanung',
                                    items: ['Konzept-Optimierung', 'Wareneinsatz & Food Waste', 'Standardrezepte'],
                                    color: 'bg-secondary-red',
                                },
                                {
                                    title: 'HACCP & Hygiene',
                                    items: ['Gefahrenanalyse & CCPs', 'Reinigungs- & Kontrollpläne', 'Mitarbeiterschulung'],
                                    color: 'bg-primary-red',
                                },
                                {
                                    title: 'Mietkoch',
                                    items: [
                                        'Kurzfristige Küchenunterstützung & Vertretung',
                                        'Saisonspitzen, Banketts & ganze Saison',
                                        'Temporäre Küchenleitung in ganz Österreich',
                                    ],
                                    color: 'bg-support-blue',
                                    linkTo: '/koch-gesucht',
                                },
                            ].map((service, i) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="group p-10 rounded-3xl border border-primary/5 bg-background-cream/10 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className={`w-12 h-1 mb-8 ${service.color}`} />
                                        <h3 className="text-2xl font-serif text-primary mb-6">{service.title}</h3>
                                        <ul className="space-y-4">
                                            {service.items.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3 text-primary/70 group-hover:text-primary transition-colors"
                                                >
                                                    <span className="mt-2 w-1 h-1 bg-primary-red rounded-full flex-shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    {service.linkTo && (
                                        <Link
                                            to={service.linkTo}
                                            className="mt-8 inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-primary-red hover:text-secondary-red font-semibold"
                                        >
                                            Zur Seite „Koch gesucht?“
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <Button
                                href={EMAIL_HREF}
                                variant="primary"
                                className="button-glow inline-flex items-center gap-2 text-lg px-12 py-5"
                            >
                                Leistungspaket besprechen
                            </Button>
                        </div>
                    </div>
                </section>

                {/* REFERENZEN */}
                <section id="testimonials" className="py-32 bg-primary text-background-cream relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-red/5 to-transparent pointer-events-none" />
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="mb-20">
                            <span className="text-white/50 font-mono text-sm tracking-widest uppercase mb-6 block font-bold">
                                Referenzen
                            </span>
                            <h2 className="text-5xl md:text-8xl font-serif leading-none tracking-tighter text-white">
                                Erfahrung <br />
                                aus der <span className="text-primary-red italic whitespace-nowrap">Praxis.</span>
                            </h2>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-16 items-stretch">
                            {/* LEFT COLUMN */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="lg:col-span-7 flex"
                            >
                                <div className="glass-dark p-10 md:p-16 rounded-[3rem] border-white/10 relative overflow-hidden group flex flex-col w-full h-fit">
                                    <div className="mb-12">
                                        <span className="text-white/40 font-mono text-xs tracking-[0.3em] uppercase mb-8 block font-bold">
                                            Highlight der Karriere
                                        </span>
                                        <h3 className="text-3xl md:text-5xl font-serif mb-4 leading-tight text-white">
                                            MS Arkona · <br className="hidden md:block" />
                                            Internationale Gourmetreise
                                        </h3>
                                        <p className="text-white font-bold text-lg mb-10 decoration-primary-red underline underline-offset-8 italic">
                                            Mitglied des österreichischen Koch-Nationalteams
                                        </p>

                                        <div className="space-y-6 text-white/70 text-lg md:text-xl leading-relaxed font-light">
                                            <p>
                                                Im Rahmen einer internationalen Gourmetreise auf der MS Arkona arbeitete Hermann Stöger gemeinsam mit führenden Spitzenköchen an Bord eines Luxusliners mit 360 Feinschmeckern. Nach wenigen Tagen prägte das Team maßgeblich die kulinarische Ausrichtung und begeisterte Gäste mit hochwertiger, bodenständiger österreichischer Küche auf höchstem Niveau.
                                            </p>
                                            <p>
                                                Hermann Stöger wurde dabei ausdrücklich als den internationalen Spitzenköchen ebenbürtig wahrgenommen. Besonders hervorgehoben wurden seine fachliche Reife, seine Kreativität sowie seine souveräne Leistung unter anspruchsvollen Bedingungen.
                                            </p>
                                        </div>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 }}
                                        className="mt-16 pt-16 border-t border-white/10"
                                    >
                                        <p className="text-white font-serif text-3xl md:text-4xl italic leading-tight mb-6">
                                            &bdquo;Ich sehe Hermann Stöger als den jüngsten Kardinal unter den deutschsprachigen Köchen.&ldquo;
                                        </p>
                                        <p className="font-mono text-xs uppercase tracking-widest text-white/40">— Eckart Witzigmann</p>
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* RIGHT COLUMN: Vertical Scroller */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="lg:col-span-5 relative overflow-hidden h-[600px] lg:h-0 lg:min-h-full rounded-[3rem]"
                            >
                                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary via-primary/80 to-transparent z-10 pointer-events-none" />
                                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10 pointer-events-none" />

                                <div className="h-full overflow-hidden">
                                    <div className="animate-marquee-vertical space-y-6 py-12">
                                        {[0, 1].map((loop) => (
                                            <div
                                                key={loop}
                                                aria-hidden={loop === 1 ? true : undefined}
                                                className="space-y-6"
                                            >
                                                {references.map((ref) => (
                                                    <div
                                                        key={`${loop}-${ref.title}`}
                                                        className="bg-white/5 border border-white/10 p-10 rounded-[2rem] hover:bg-white/10 transition-all duration-300"
                                                    >
                                                        {loop === 0 ? (
                                                            <h4 className="text-2xl font-serif mb-2 text-white">{ref.title}</h4>
                                                        ) : (
                                                            <p className="text-2xl font-serif mb-2 text-white">{ref.title}</p>
                                                        )}
                                                        <p className="text-white/60 font-bold text-xs uppercase tracking-widest mb-4 font-mono">
                                                            {ref.role}
                                                        </p>
                                                        <p className="text-white/50 leading-relaxed italic text-sm">{ref.text}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="py-32 bg-background-cream/30">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-20">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-6 block">
                                FAQ
                            </span>
                            <h2 className="text-5xl md:text-7xl font-serif text-primary leading-tight">
                                Antworten für Ihren Erfolg
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {FAQS.map((faq, i) => (
                                <motion.div
                                    key={faq.q}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.04 }}
                                    className="bg-white p-10 rounded-3xl border border-primary/5 hover:border-primary-red/20 transition-all duration-300"
                                >
                                    <h3 className="text-2xl font-serif text-primary mb-4">{faq.q}</h3>
                                    <p className="text-primary/70 text-lg leading-relaxed">{faq.a}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-40 bg-primary relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-red/20 via-transparent to-transparent opacity-50" />
                    <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl md:text-8xl font-serif text-white mb-10 leading-[0.9] tracking-tighter">
                                Bringen Sie Struktur in <br />
                                <span className="text-primary-red italic">Ihre Küche.</span>
                            </h2>
                            <p className="text-2xl mb-12 text-white/75 font-light leading-relaxed">
                                Starten Sie mit einem kostenlosen Erstgespräch oder fragen Sie direkt Unterstützung als Mietkoch an.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button
                                    href={EMAIL_HREF}
                                    className="button-glow text-xl px-10 py-5"
                                    aria-label="Jetzt Erstgespräch anfragen"
                                >
                                    Jetzt Erstgespräch anfragen
                                </Button>
                                <Button
                                    href={PHONE_HREF}
                                    variant="secondary"
                                    className="text-xl px-10 py-5 gap-3"
                                    aria-label={`Direkt anrufen unter ${PHONE_DISPLAY}`}
                                >
                                    <Phone className="w-5 h-5 flex-shrink-0" />
                                    {PHONE_DISPLAY}
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />
            <CookieBanner />
        </div>
    );
};
