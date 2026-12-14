import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin, Snowflake, Sun, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { QuickInquiryCard } from '../components/QuickInquiryCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImpressionsGallery } from '../components/ImpressionsGallery';
import { getRegionBySlug, REGIONS, type RegionSlug } from '../data/regions';
import { getRegionImpressions } from '../data/impressions';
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
                            className="flex flex-wrap items-center gap-2 text-sm text-primary/65 mb-8"
                        >
                            <Link to="/" className="hover:text-primary-red transition-colors">
                                Startseite
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link to="/koch-gesucht" className="hover:text-primary-red transition-colors">
                                Koch gesucht?
                            </Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-primary font-medium">{region.title}</span>
                        </nav>

                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-7">
                                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-primary mb-8 leading-[1.06] tracking-tight">
                                    {region.h1Main}{' '}
                                    <span className="text-primary-red italic block mt-2 text-3xl sm:text-4xl md:text-5xl">
                                        {region.h1Accent}
                                    </span>
                                </h1>
                                <p className="text-xl text-primary/80 leading-relaxed mb-8 max-w-[62ch]">
                                    {region.lead}
                                </p>

                                <div className="rounded-xl bg-white/75 p-6 mb-10 shadow-[0_8px_24px_rgba(0,48,73,0.04)]">
                                    <p className="text-xs uppercase tracking-[0.12em] text-primary-red font-semibold mb-2">
                                        Regionaler Vorteil für {region.adjective} Betriebe
                                    </p>
                                    <p className="text-primary/80 text-lg leading-relaxed max-w-[60ch]">
                                        {region.regionalAdvantage}
                                    </p>
                                </div>

                                <div className="grid sm:grid-cols-3 gap-8 pt-2">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.12em] text-primary/60 mb-1 font-semibold">
                                            Vorlaufzeit
                                        </p>
                                        <p className="text-base text-primary font-medium">Wenige Tage – nach Bedarf</p>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.12em] text-primary/60 mb-1 font-semibold">
                                            Einsatzdauer
                                        </p>
                                        <p className="text-base text-primary font-medium">Tage, Wochen &amp; Saison</p>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.12em] text-primary/60 mb-1 font-semibold">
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
                                    subtext={`Rufen Sie Hermann Stöger direkt an oder bereiten Sie die Eckdaten für Ihren Einsatz in ${region.name} vor.`}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6 TOURISMUSREGIONEN & SOMMER/WINTER */}
                <section className="py-28 md:py-36 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-16 md:mb-20">
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                                Sechs Tourismusregionen in {region.name} – Sommer &amp; Winter
                            </h2>
                            <p className="text-xl text-background-cream/80 leading-relaxed font-light max-w-[60ch]">
                                {region.tourismIntro}
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 mb-20">
                            {region.destinations.map((dest) => (
                                <div key={dest.name}>
                                    <div className="flex items-center justify-between gap-3 mb-3">
                                        <MapPin className="w-4 h-4 text-primary-red flex-shrink-0" />
                                        <span className="text-xs uppercase tracking-[0.1em] text-background-cream/70">
                                            {dest.seasons}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-serif text-white mb-3">{dest.name}</h3>
                                    <p className="text-background-cream/75 text-base leading-relaxed font-light">
                                        {dest.detail}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="rounded-xl bg-white/[0.06] p-8 md:p-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Snowflake className="w-5 h-5 text-support-blue" />
                                    <h3 className="text-2xl font-serif text-white">{region.winterFocusTitle}</h3>
                                </div>
                                <p className="text-background-cream/80 text-lg leading-relaxed font-light">
                                    {region.winterFocusText}
                                </p>
                            </div>
                            <div className="rounded-xl bg-white/[0.06] p-8 md:p-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Sun className="w-5 h-5 text-primary-red" />
                                    <h3 className="text-2xl font-serif text-white">{region.summerFocusTitle}</h3>
                                </div>
                                <p className="text-background-cream/80 text-lg leading-relaxed font-light">
                                    {region.summerFocusText}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PRAXISBEISPIELE */}
                <section className="py-28 md:py-36 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mb-14">
                            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                                Bewährte Erfahrung für {region.adjective} Hotel- &amp; Restaurantküchen
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {caseStudies.map((cs) => (
                                <div key={cs.id} className="rounded-xl bg-background-cream/55 p-8">
                                    <p className="text-xs uppercase tracking-[0.12em] text-primary-red font-semibold mb-2">
                                        {cs.badge}
                                    </p>
                                    <h3 className="text-2xl font-serif text-primary mb-1">{cs.title}</h3>
                                    <p className="text-xs uppercase tracking-[0.1em] text-primary/55 mb-5">{cs.role}</p>
                                    <p className="text-primary/80 text-base leading-relaxed mb-3">
                                        <strong className="text-primary">Ausgangslage:</strong> {cs.challenge}
                                    </p>
                                    <p className="text-primary/80 text-base leading-relaxed">
                                        <strong className="text-primary">Praxis-Ergebnis:</strong> {cs.result}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* IMPRESSIONEN (ALLE 20 BILDER — GEGENLÄUFIGES KINOBAND) */}
                <ImpressionsGallery
                    id="impressionen"
                    variant="ribbon"
                    photos={getRegionImpressions(region.slug)}
                    heading={`Impressionen für ${region.adjective} Küchen`}
                    intro="Einblicke aus der Praxis – von österreichischen Klassikern über À-la-carte-Teller bis zum Bankettservice."
                    theme="white"
                />

                {/* REGIONALE FAQS */}
                <section className="py-28 md:py-36 bg-background-cream">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="mb-14">
                            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                                Häufige Fragen zu Einsätzen in {region.name}
                            </h2>
                        </div>

                        <FaqAccordion items={region.faqs} />
                    </div>
                </section>

                {/* INTERNAL LINKS TO OTHER REGIONS + MAIN PAGES */}
                <section className="py-28 bg-primary text-background-cream">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-10 items-start">
                            <div className="lg:col-span-7">
                                <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
                                    Weitere Einsatzgebiete in Österreich
                                </h2>
                                <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 text-base">
                                    {otherRegions.map((other) => (
                                        <li key={other.slug}>
                                            <Link
                                                to={other.path}
                                                className="text-background-cream/85 hover:text-white underline underline-offset-4 transition-colors"
                                            >
                                                {other.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="lg:col-span-5 flex flex-col gap-3">
                                <Link
                                    to="/koch-gesucht"
                                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-red text-background-cream px-8 py-4 text-base font-medium hover:bg-secondary-red transition-colors"
                                >
                                    Übersicht „Koch gesucht?“ (Österreichweit)
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/"
                                    className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 text-white px-8 py-4 text-base font-medium hover:bg-white hover:text-primary transition-colors"
                                >
                                    Startseite: Küchenmanagement &amp; HACCP
                                </Link>
                                <a
                                    href={PHONE_HREF}
                                    className="inline-flex items-center justify-center gap-2 text-background-cream/85 hover:text-white text-base font-medium pt-2 transition-colors"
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
