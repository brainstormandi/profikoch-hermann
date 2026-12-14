import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { QuickInquiryCard } from '../components/QuickInquiryCard';
import {
    DEPLOYMENT_SCENARIOS,
    HANDOVER_CHECKLIST,
    KOCH_GESUCHT_FAQS,
    KOCH_GESUCHT_QUICK_FACTS,
    MASTER_ADVANTAGES,
    PROCESS_STEPS,
} from '../data/kochGesuchtContent';
import { REGIONS } from '../data/regions';
import { CASE_STUDIES, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

const FEATURED_CASE_IDS = ['schlosshotel-rosenegg', 'restaurant-haller', 'hotel-latini', 'ms-arkona'];

export const KochGesuchtPage = () => {
    const featuredCases = FEATURED_CASE_IDS.map((id) => CASE_STUDIES[id]).filter(Boolean);

    return (
        <div className="bg-background-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow pt-36 xl:pt-44">
                {/* HERO / INTRO + DIRECT INQUIRY */}
                <section className="pb-24">
                    <div className="container mx-auto px-6">
                        <nav aria-label="Brotkrümel-Navigation" className="flex items-center gap-2 text-sm text-primary/60 mb-8 font-mono">
                            <Link to="/" className="hover:text-primary-red transition-colors">
                                Startseite
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-primary font-semibold">Koch gesucht?</span>
                        </nav>

                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-7">
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-5 block font-bold">
                                    Mietkoch &amp; Küchenmeister · Österreich
                                </span>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-primary mb-8 leading-[1.08] tracking-tight">
                                    Koch gesucht?{' '}
                                    <span className="text-primary-red italic">Schnelle &amp; verlässliche</span>{' '}
                                    Küchenunterstützung für Hotels &amp; Restaurants.
                                </h1>
                                <p className="text-xl text-primary/80 leading-relaxed mb-8">
                                    Wenn ein Hotelier dringend einen Koch sucht oder ein Restaurant kurzfristig Verstärkung in der Küche braucht, zählt jede Stunde. Ob unerwarteter Personalausfall, Krankenstand, Urlaubszeit, Hochsaison oder ein großes Bankett: Hermann Stöger unterstützt Betriebe{' '}
                                    <strong className="text-primary font-semibold">
                                        österreichweit in allen 9 Bundesländern
                                    </strong>{' '}
                                    – als erfahrener Profikoch und geprüfter Küchenmeister. Routiniert im Ablauf und ohne lange Einarbeitungszeit.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-6 border-y border-primary/10 py-8 mb-8">
                                    {KOCH_GESUCHT_QUICK_FACTS.map((fact) => (
                                        <div key={fact.label}>
                                            <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1.5 font-bold">
                                                {fact.label}
                                            </p>
                                            <p className="text-base md:text-lg text-primary font-medium leading-snug">
                                                {fact.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="text-xs font-mono uppercase tracking-wider text-primary/60">
                                        Direkt zu den Bundesländern:
                                    </span>
                                    {REGIONS.map((region) => (
                                        <Link
                                            key={region.slug}
                                            to={region.path}
                                            className="rounded-full bg-white border border-primary/10 px-4 py-1.5 text-sm font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
                                        >
                                            {region.name}
                                        </Link>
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
                <section className="py-28 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                Einsatzbereiche
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                                Wann Hotels &amp; Restaurants auf Hermann Stöger setzen
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-20">
                            {DEPLOYMENT_SCENARIOS.map((item) => (
                                <div
                                    key={item.num}
                                    className="bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-10 hover:bg-white/10 transition-colors"
                                >
                                    <span className="font-mono text-sm tracking-widest text-primary-red block mb-4">
                                        {item.num}
                                    </span>
                                    <h3 className="text-2xl font-serif text-white mb-4">{item.title}</h3>
                                    <p className="text-white/75 text-lg leading-relaxed font-light">{item.text}</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-16">
                            <h2 className="text-3xl md:text-5xl font-serif text-white mb-10">
                                Warum ein geprüfter Küchenmeister den Unterschied macht
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                {MASTER_ADVANTAGES.map((adv) => (
                                    <div key={adv.title} className="flex items-start gap-4 text-lg text-white/80">
                                        <span className="mt-2.5 w-2.5 h-2.5 rounded-full bg-primary-red flex-shrink-0" />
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
                <section className="py-28 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-14 items-start">
                            <div className="lg:col-span-7">
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                    Ablauf eines Einsatzes
                                </span>
                                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-10 leading-tight">
                                    In 3 klaren Schritten zur Verstärkung in Ihrer Küche
                                </h2>
                                <div className="space-y-6">
                                    {PROCESS_STEPS.map((s) => (
                                        <div
                                            key={s.step}
                                            className="p-8 rounded-3xl bg-background-cream/35 border border-primary/5"
                                        >
                                            <span className="text-xs font-mono uppercase tracking-widest text-primary-red font-bold block mb-2">
                                                {s.step}
                                            </span>
                                            <h3 className="text-2xl font-serif text-primary mb-3">{s.title}</h3>
                                            <p className="text-primary/75 text-lg leading-relaxed">{s.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="p-10 rounded-[2.5rem] bg-background-cream border border-primary/10">
                                    <span className="text-primary-red font-mono text-xs tracking-widest uppercase mb-3 block font-bold">
                                        Praxis-Checkliste für Tag 1
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4">
                                        Was einen reibungslosen Start ohne Zeitverlust ermöglicht
                                    </h3>
                                    <p className="text-primary/70 text-base leading-relaxed mb-6">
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

                {/* REGIONALE LANDINGPAGES */}
                <section className="py-28 bg-background-cream/60">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                Einsatzgebiete in Österreich
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif text-primary mb-6 leading-tight">
                                Regional fokussiert – Sommer- &amp; Wintersaison
                            </h2>
                            <p className="text-xl text-primary/75 leading-relaxed">
                                Ob Skiregion im Winter oder Seentourismus, Wanderhotellerie und Weinherbst im Sommer: Wählen Sie Ihr Bundesland für regionale Tourismusschwerpunkte, passende Praxisbeispiele und häufige Fragen.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {REGIONS.map((region) => (
                                <Link
                                    key={region.slug}
                                    to={region.path}
                                    className="group bg-white p-9 rounded-[2rem] border border-primary/10 hover:border-primary-red/40 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary-red mb-3 font-bold">
                                            <MapPin className="w-4 h-4" />
                                            {region.name}
                                        </div>
                                        <h3 className="text-2xl font-serif text-primary mb-4 group-hover:text-primary-red transition-colors">
                                            {region.title}
                                        </h3>
                                        <p className="text-primary/70 text-base leading-relaxed mb-5">
                                            {region.destinations.slice(0, 4).map((d) => d.name).join(' · ')}
                                        </p>
                                    </div>
                                    <span className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-primary group-hover:text-primary-red font-semibold">
                                        Region &amp; Details ansehen
                                        <ArrowRight className="w-4 h-4" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* KONKRETE PRAXISBEISPIELE AUS DEN REFERENZEN */}
                <section className="py-28 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                Bewährte Praxis
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                Konkrete Praxisbeispiele aus Hotellerie &amp; Gastronomie
                            </h2>
                            <p className="text-xl text-white/75 leading-relaxed font-light">
                                Ausgewählte Stationen aus über 40 Jahren Küchenpraxis zeigen, in welchen Betriebsgrößen und Qualitätsstufen Hermann Stöger sofort sicher arbeitet.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {featuredCases.map((cs) => (
                                <div
                                    key={cs.id}
                                    className="bg-white/5 border border-white/10 rounded-[2rem] p-9 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary-red mb-3">
                                            {cs.badge}
                                        </span>
                                        <h3 className="text-2xl font-serif text-white mb-1">{cs.title}</h3>
                                        <p className="text-sm font-mono uppercase tracking-wider text-white/50 mb-5">
                                            {cs.role}
                                        </p>
                                        <p className="text-white/75 text-base leading-relaxed mb-3">
                                            <strong className="text-white">Anforderung:</strong> {cs.challenge}
                                        </p>
                                        <p className="text-white/75 text-base leading-relaxed">
                                            <strong className="text-white">Wirkung:</strong> {cs.result}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* DEDIZIERTE FAQS */}
                <section className="py-28 bg-background-cream/30">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-16">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                FAQ · Koch gesucht?
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">
                                Häufige Fragen zum Mietkoch-Einsatz
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {KOCH_GESUCHT_FAQS.map((faq) => (
                                <div
                                    key={faq.q}
                                    className="bg-white p-9 rounded-3xl border border-primary/5 hover:border-primary-red/20 transition-colors"
                                >
                                    <h3 className="text-2xl font-serif text-primary mb-3">{faq.q}</h3>
                                    <p className="text-primary/75 text-lg leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CROSS-LINK TO CONSULTING / STARTSEITE */}
                <section className="py-24 bg-white border-t border-primary/10">
                    <div className="container mx-auto px-6 text-center max-w-3xl">
                        <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">
                            Sie benötigen zusätzlich Struktur im Küchenmanagement oder HACCP-Unterstützung?
                        </h2>
                        <p className="text-lg text-primary/70 leading-relaxed mb-10">
                            Auf der Startseite finden Sie alle Leistungen zu Küchenmanagement, Menüplanung, Kalkulation und rechtssicherer HACCP-Dokumentation.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-background-cream px-9 py-4 text-base font-medium hover:bg-primary-red transition-colors"
                            >
                                Zur Startseite: Küchenmanagement &amp; HACCP
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={PHONE_HREF}
                                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary/20 px-8 py-4 text-base font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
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
