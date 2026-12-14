import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin, Snowflake, Sun, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { QuickInquiryCard } from '../components/QuickInquiryCard';
import { getRegionBySlug, REGIONS, type RegionSlug } from '../data/regions';
import { CASE_STUDIES, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

interface RegionPageProps {
    regionSlug: RegionSlug;
}

export const RegionPage = ({ regionSlug }: RegionPageProps) => {
    const region = getRegionBySlug(regionSlug);
    const caseStudies = region.caseStudyIds.map((id) => CASE_STUDIES[id]).filter(Boolean);
    const otherRegions = REGIONS.filter((r) => r.slug !== region.slug);

    return (
        <div className="bg-background-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow pt-36 xl:pt-44">
                {/* HERO / DIRECT INQUIRY */}
                <section className="pb-24">
                    <div className="container mx-auto px-6">
                        <nav
                            aria-label="Brotkrümel-Navigation"
                            className="flex flex-wrap items-center gap-2 text-sm text-primary/60 mb-8 font-mono"
                        >
                            <Link to="/" className="hover:text-primary-red transition-colors">
                                Startseite
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link to="/koch-gesucht" className="hover:text-primary-red transition-colors">
                                Koch gesucht?
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-primary font-semibold">{region.title}</span>
                        </nav>

                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-7">
                                <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-5 block font-bold">
                                    {region.heroBadge}
                                </span>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-primary mb-8 leading-[1.08] tracking-tight">
                                    {region.h1Main}{' '}
                                    <span className="text-primary-red italic block mt-2 text-3xl sm:text-4xl md:text-5xl">
                                        {region.h1Accent}
                                    </span>
                                </h1>
                                <p className="text-xl text-primary/80 leading-relaxed mb-8">{region.lead}</p>

                                <div className="bg-white p-8 rounded-3xl border border-primary/10 mb-8">
                                    <p className="text-xs font-mono uppercase tracking-widest text-primary-red font-bold mb-2">
                                        Regionaler Vorteil für {region.adjective} Betriebe
                                    </p>
                                    <p className="text-primary/80 text-lg leading-relaxed">{region.regionalAdvantage}</p>
                                </div>

                                <div className="grid sm:grid-cols-3 gap-6 border-y border-primary/10 py-6">
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1 font-bold">
                                            Vorlaufzeit
                                        </p>
                                        <p className="text-base text-primary font-medium">Wenige Tage – nach Bedarf</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1 font-bold">
                                            Einsatzdauer
                                        </p>
                                        <p className="text-base text-primary font-medium">Tage, Wochen &amp; ganze Saison</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-primary-red mb-1 font-bold">
                                            Konditionen
                                        </p>
                                        <p className="text-base text-primary font-medium">Laut Vereinbarung</p>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <QuickInquiryCard
                                    defaultRegion={region.name}
                                    heading={`Dringend Koch gesucht in ${region.name}?`}
                                    subtext={`Rufen Sie Hermann Stöger direkt an oder übermitteln Sie Zeitraum und Einsatzort in ${region.name} – für eine rasche Rückmeldung.`}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* TOURISMUSREGIONEN & SOMMER/WINTER */}
                <section className="py-28 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                Sommer- &amp; Wintertourismus in {region.name}
                            </span>
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                Einsatzbereit in allen führenden Urlaubs- &amp; Gastronomieregionen
                            </h2>
                            <p className="text-xl text-white/75 leading-relaxed font-light">{region.tourismIntro}</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                            {region.destinations.map((dest) => (
                                <div
                                    key={dest.name}
                                    className="bg-white/5 border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            <MapPin className="w-5 h-5 text-primary-red flex-shrink-0" />
                                            <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white/85">
                                                {dest.seasons}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-serif text-white mb-3">{dest.name}</h3>
                                        <p className="text-white/70 text-base leading-relaxed font-light">{dest.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Snowflake className="w-6 h-6 text-support-blue" />
                                    <h3 className="text-2xl font-serif text-white">{region.winterFocusTitle}</h3>
                                </div>
                                <p className="text-white/80 text-lg leading-relaxed font-light">{region.winterFocusText}</p>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Sun className="w-6 h-6 text-primary-red" />
                                    <h3 className="text-2xl font-serif text-white">{region.summerFocusTitle}</h3>
                                </div>
                                <p className="text-white/80 text-lg leading-relaxed font-light">{region.summerFocusText}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PRAXISBEISPIELE */}
                <section className="py-28 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                Referenzen &amp; Praxisbeispiele
                            </span>
                            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                                Bewährte Erfahrung für {region.adjective} Hotel- &amp; Restaurantküchen
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {caseStudies.map((cs) => (
                                <div
                                    key={cs.id}
                                    className="p-9 rounded-[2rem] bg-background-cream/35 border border-primary/10 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary-red font-bold mb-3">
                                            {cs.badge}
                                        </span>
                                        <h3 className="text-2xl font-serif text-primary mb-1">{cs.title}</h3>
                                        <p className="text-xs font-mono uppercase tracking-wider text-primary/50 mb-5">
                                            {cs.role}
                                        </p>
                                        <p className="text-primary/75 text-base leading-relaxed mb-3">
                                            <strong className="text-primary">Ausgangslage:</strong> {cs.challenge}
                                        </p>
                                        <p className="text-primary/75 text-base leading-relaxed">
                                            <strong className="text-primary">Praxis-Ergebnis:</strong> {cs.result}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* REGIONALE FAQS */}
                <section className="py-28 bg-background-cream/40">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-14">
                            <span className="text-primary-red font-mono text-sm tracking-widest uppercase mb-4 block font-bold">
                                FAQ · {region.name}
                            </span>
                            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                                Häufige Fragen zu Einsätzen in {region.name}
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {region.faqs.map((faq) => (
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

                {/* INTERNAL LINKS TO OTHER REGIONS + MAIN PAGES */}
                <section className="py-24 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-10 items-center">
                            <div className="lg:col-span-7">
                                <span className="text-primary-red font-mono text-xs tracking-widest uppercase mb-3 block font-bold">
                                    Weitere Regionen &amp; Angebote
                                </span>
                                <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
                                    Mietkoch in ganz Österreich &amp; professionelles Küchenmanagement
                                </h2>
                                <div className="flex flex-wrap gap-3 mb-6">
                                    {otherRegions.map((other) => (
                                        <Link
                                            key={other.slug}
                                            to={other.path}
                                            className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:border-primary-red hover:bg-primary-red transition-colors"
                                        >
                                            {other.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                                <Link
                                    to="/koch-gesucht"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-red text-background-cream px-8 py-4 text-base font-medium hover:bg-secondary-red transition-colors"
                                >
                                    Übersicht „Koch gesucht?“ (Österreich)
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-white px-8 py-4 text-base font-medium hover:bg-white hover:text-primary transition-colors"
                                >
                                    Startseite: Küchenmanagement &amp; HACCP
                                </Link>
                                <a
                                    href={PHONE_HREF}
                                    className="inline-flex items-center justify-center gap-2 text-white/80 hover:text-primary-red text-base font-medium pt-2 transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-primary-red" />
                                    {PHONE_DISPLAY}
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <CookieBanner />
        </div>
    );
};
