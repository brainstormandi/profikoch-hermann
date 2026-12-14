import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone } from 'lucide-react';
import { clsx } from 'clsx';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { QuickInquiryCard } from '../components/QuickInquiryCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImpressionsGallery } from '../components/ImpressionsGallery';
import { AustriaMap } from '../components/AustriaMap';
import {
    DEPLOYMENT_SCENARIOS,
    HANDOVER_CHECKLIST,
    KOCH_GESUCHT_FAQS,
    KOCH_GESUCHT_QUICK_FACTS,
    MASTER_ADVANTAGES,
    PROCESS_STEPS,
} from '../data/kochGesuchtContent';
import { getImpressionsByIds, KOCH_GESUCHT_GALLERY_IDS } from '../data/impressions';
import { REGIONS, type RegionSlug } from '../data/regions';
import { CASE_STUDIES, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

const FEATURED_CASE_IDS = ['schlosshotel-rosenegg', 'restaurant-haller', 'hotel-latini', 'ms-arkona'];

export const KochGesuchtPage = () => {
    const [hoveredRegion, setHoveredRegion] = useState<RegionSlug | null>(null);
    const featuredCases = FEATURED_CASE_IDS.map((id) => CASE_STUDIES[id]).filter(Boolean);

    return (
        <div className="bg-background-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow pt-36 xl:pt-44">
                {/* HERO / INTRO + DIRECT INQUIRY */}
                <section className="pb-24">
                    <div className="container mx-auto px-6">
                        <nav
                            aria-label="Brotkrümel-Navigation"
                            className="flex items-center gap-2 text-sm text-primary/65 mb-8"
                        >
                            <Link to="/" className="hover:text-primary-red transition-colors">
                                Startseite
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-primary font-medium">Koch gesucht?</span>
                        </nav>

                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-7">
                                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-primary mb-8 leading-[1.06] tracking-tight">
                                    Koch gesucht?{' '}
                                    <span className="text-primary-red italic">Schnelle &amp; verlässliche</span>{' '}
                                    Küchenunterstützung für Hotels &amp; Restaurants.
                                </h1>
                                <p className="text-xl text-primary/80 leading-relaxed mb-10 max-w-[62ch]">
                                    Wenn ein Hotelier dringend einen Koch sucht oder ein Restaurant kurzfristig Verstärkung in der Küche braucht, zählt jede Stunde. Ob unerwarteter Personalausfall, Krankenstand, Urlaubszeit, Hochsaison oder ein großes Bankett: Hermann Stöger unterstützt Betriebe{' '}
                                    <strong className="text-primary font-semibold">
                                        österreichweit in allen 9 Bundesländern
                                    </strong>{' '}
                                    – als erfahrener Profikoch und geprüfter Küchenmeister. Routiniert im Ablauf und ohne lange Einarbeitungszeit.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 pt-2">
                                    {KOCH_GESUCHT_QUICK_FACTS.map((fact) => (
                                        <div key={fact.label}>
                                            <p className="text-xs uppercase tracking-[0.12em] text-primary/60 mb-1 font-semibold">
                                                {fact.label}
                                            </p>
                                            <p className="text-base md:text-lg text-primary font-medium leading-snug">
                                                {fact.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <QuickInquiryCard />
                            </div>
                        </div>
                    </div>
                </section>

                {/* EINSATZANLÄSSE & VORTEILE */}
                <section className="py-28 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                                Wann Hotels &amp; Restaurants auf Hermann Stöger setzen
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-x-14 gap-y-12 mb-24">
                            {DEPLOYMENT_SCENARIOS.map((item, idx) => (
                                <div key={item.title}>
                                    <p className="text-xs font-semibold tracking-[0.18em] text-primary-red mb-3">
                                        0{idx + 1}
                                    </p>
                                    <h3 className="text-2xl font-serif text-white mb-3">{item.title}</h3>
                                    <p className="text-background-cream/80 text-lg leading-relaxed font-light max-w-[52ch]">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif text-white mb-10">
                                Warum ein geprüfter Küchenmeister den Unterschied macht
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                {MASTER_ADVANTAGES.map((adv) => (
                                    <div key={adv.title} className="flex items-start gap-4 text-lg text-background-cream/85">
                                        <span className="mt-2.5 w-2 h-2 rounded-full bg-primary-red flex-shrink-0" />
                                        <p className="leading-relaxed">
                                            <strong className="text-white font-semibold">{adv.title}</strong> {adv.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ABLAUF IN 3 SCHRITTEN & ÜBERGABE-CHECKLISTE */}
                <section className="py-28 md:py-36 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-14 items-start">
                            <div className="lg:col-span-7">
                                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-12 leading-tight">
                                    In 3 klaren Schritten zur Verstärkung in Ihrer Küche
                                </h2>
                                <div className="space-y-10">
                                    {PROCESS_STEPS.map((s) => (
                                        <div key={s.step}>
                                            <span className="text-xs uppercase tracking-[0.12em] text-primary-red font-semibold block mb-2">
                                                {s.step}
                                            </span>
                                            <h3 className="text-2xl font-serif text-primary mb-3">{s.title}</h3>
                                            <p className="text-primary/75 text-lg leading-relaxed max-w-[58ch]">{s.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="p-8 md:p-10 rounded-xl bg-background-cream/65">
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4 leading-tight">
                                        Übergabe-Checkliste für Tag 1
                                    </h3>
                                    <p className="text-primary/75 text-base leading-relaxed mb-6">
                                        Damit Hermann Stöger vom ersten Service an voll entlasten kann, genügen vorab oder bei Ankunft wenige Unterlagen:
                                    </p>
                                    <ul className="space-y-4">
                                        {HANDOVER_CHECKLIST.map((point) => (
                                            <li key={point} className="flex items-start gap-3 text-primary/85 text-base">
                                                <CheckCircle2 className="w-5 h-5 text-primary-red flex-shrink-0 mt-0.5" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ALLE 9 BUNDESLÄNDER — Interaktive Österreichkarte links + Fokus-Karten */}
                <section id="bundeslaender" className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-primary mb-6 leading-tight">
                                Österreichweit nach Bundesland – Sommer- &amp; Wintersaison
                            </h2>
                            <p className="text-xl text-primary/75 leading-relaxed max-w-[60ch]">
                                Ob Skiregion im Winter, Seentourismus im Sommer oder ganzjährige Stadt- und Thermenhotellerie: Wählen Sie Ihr Bundesland direkt auf der Karte oder in der Übersicht.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-10 xl:gap-12 items-start">
                            <div className="lg:col-span-5 lg:sticky lg:top-32">
                                <AustriaMap
                                    regions={REGIONS}
                                    activeSlug={hoveredRegion}
                                    onHoverSlug={setHoveredRegion}
                                />
                            </div>

                            <div className="lg:col-span-7 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                {REGIONS.map((region) => {
                                    const isHighlighted = hoveredRegion === region.slug;
                                    return (
                                        <Link
                                            key={region.slug}
                                            to={region.path}
                                            onMouseEnter={() => setHoveredRegion(region.slug)}
                                            onMouseLeave={() => setHoveredRegion(null)}
                                            onFocus={() => setHoveredRegion(region.slug)}
                                            onBlur={() => setHoveredRegion(null)}
                                            className={clsx(
                                                'group rounded-xl bg-white p-5 transition-all duration-200 flex flex-col justify-between shadow-[0_6px_24px_rgba(0,48,73,0.05)]',
                                                isHighlighted
                                                    ? 'ring-2 ring-primary-red/70 -translate-y-0.5 shadow-[0_14px_34px_rgba(0,48,73,0.1)]'
                                                    : 'hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,48,73,0.09)]'
                                            )}
                                        >
                                            <div>
                                                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-primary/60 mb-2 font-semibold">
                                                    <MapPin className="w-3.5 h-3.5 text-primary-red flex-shrink-0" />
                                                    {region.name}
                                                </div>
                                                <h3
                                                    className={clsx(
                                                        'text-xl font-serif mb-2.5 transition-colors leading-snug',
                                                        isHighlighted
                                                            ? 'text-primary-red'
                                                            : 'text-primary group-hover:text-primary-red'
                                                    )}
                                                >
                                                    {region.title}
                                                </h3>
                                                <p className="text-primary/70 text-sm leading-relaxed mb-4">
                                                    {region.destinations.slice(0, 3).map((d) => d.name).join(' · ')}
                                                </p>
                                            </div>
                                            <span
                                                className={clsx(
                                                    'inline-flex items-center gap-1.5 text-sm font-medium transition-colors',
                                                    isHighlighted
                                                        ? 'text-primary-red'
                                                        : 'text-primary group-hover:text-primary-red'
                                                )}
                                            >
                                                Region &amp; Details
                                                <ArrowRight className="w-4 h-4" />
                                            </span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* KONKRETE PRAXISBEISPIELE AUS DEN REFERENZEN */}
                <section className="py-28 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                Konkrete Praxisbeispiele aus Hotellerie &amp; Gastronomie
                            </h2>
                            <p className="text-xl text-background-cream/80 leading-relaxed font-light max-w-[60ch]">
                                Ausgewählte Stationen aus über 40 Jahren Küchenpraxis zeigen, in welchen Betriebsgrößen und Qualitätsstufen Hermann Stöger sofort sicher arbeitet.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                            {featuredCases.map((cs) => (
                                <div
                                    key={cs.id}
                                    className="rounded-xl bg-white/[0.06] p-8 md:p-9"
                                >
                                    <p className="text-xs uppercase tracking-[0.12em] text-primary-red font-semibold mb-2">
                                        {cs.badge}
                                    </p>
                                    <h3 className="text-2xl font-serif text-white mb-1">{cs.title}</h3>
                                    <p className="text-sm text-background-cream/65 mb-5">{cs.role}</p>
                                    <p className="text-background-cream/80 text-base leading-relaxed mb-3">
                                        <strong className="text-white">Anforderung:</strong> {cs.challenge}
                                    </p>
                                    <p className="text-background-cream/80 text-base leading-relaxed">
                                        <strong className="text-white">Wirkung:</strong> {cs.result}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* IMPRESSIONEN */}
                <ImpressionsGallery
                    id="impressionen"
                    variant="mosaic"
                    photos={getImpressionsByIds(KOCH_GESUCHT_GALLERY_IDS)}
                    initialVisibleCount={12}
                    heading="Einblicke aus Küche, Pass und Bankett"
                    intro="So sehen Vorbereitung, Anrichten und Teamarbeit in der täglichen Praxis aus."
                    theme="white"
                />

                {/* DEDIZIERTE FAQS */}
                <section className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="mb-14">
                            <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">
                                Häufige Fragen zum Mietkoch-Einsatz
                            </h2>
                        </div>

                        <FaqAccordion items={KOCH_GESUCHT_FAQS} />
                    </div>
                </section>

                {/* CROSS-LINK TO CONSULTING / STARTSEITE */}
                <section className="py-28 bg-white">
                    <div className="container mx-auto px-6 text-center max-w-3xl">
                        <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">
                            Sie benötigen zusätzlich Struktur im Küchenmanagement oder HACCP-Unterstützung?
                        </h2>
                        <p className="text-lg text-primary/75 leading-relaxed mb-10">
                            Auf der Startseite finden Sie alle Leistungen zu Küchenmanagement, Menüplanung, Kalkulation und rechtssicherer HACCP-Dokumentation.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary text-background-cream px-8 py-4 text-base font-medium hover:bg-primary-red transition-colors"
                            >
                                Zur Startseite: Küchenmanagement &amp; HACCP
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={PHONE_HREF}
                                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary/25 px-8 py-4 text-base font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <CookieBanner />
        </div>
    );
};
