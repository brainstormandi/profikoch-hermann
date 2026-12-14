import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const Impressum = () => {
    return (
        <div className="bg-background-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow pt-44 pb-28">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-5xl md:text-7xl font-serif text-primary mb-12 leading-tight">
                        Impressum
                    </h1>

                    <div className="grid md:grid-cols-2 gap-16 border-t border-primary/15 pt-10">
                        <section className="space-y-8">
                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Medieninhaber &amp; Herausgeber
                                </h2>
                                <div className="text-lg text-primary leading-relaxed">
                                    <p className="font-bold">Hermann Stöger</p>
                                    <p>Küchenmeister, Mietkoch &amp; Berater</p>
                                    <p>Wiesenbach 6</p>
                                    <p>3352 St. Peter in der Au</p>
                                    <p>Österreich</p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Kontakt
                                </h2>
                                <div className="text-lg text-primary leading-relaxed space-y-1">
                                    <p>
                                        Mobil:{' '}
                                        <a href="tel:+436767344834" className="hover:text-primary-red transition-colors">
                                            +43 676 73 44 834
                                        </a>
                                    </p>
                                    <p>
                                        E-Mail:{' '}
                                        <a
                                            href="mailto:stoegerhermann4@gmail.com"
                                            className="text-primary-red hover:underline"
                                        >
                                            stoegerhermann4@gmail.com
                                        </a>
                                    </p>
                                    <p>
                                        Web:{' '}
                                        <a
                                            href="https://hermann-stöger-küchenmeister.at"
                                            className="text-primary-red hover:underline"
                                        >
                                            hermann-stöger-küchenmeister.at
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-8">
                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Unternehmensgegenstand
                                </h2>
                                <p className="text-lg text-primary/75 leading-relaxed">
                                    Küchenmanagement, gastronomische Beratung, HACCP-Konzepte, temporäre Küchenunterstützung (Mietkoch) und Aus- sowie Weiterbildung in der Gastronomie.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Aufsichtsbehörde
                                </h2>
                                <p className="text-lg text-primary/75 leading-relaxed">
                                    Bezirkshauptmannschaft Amstetten
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Berufsbezeichnung
                                </h2>
                                <p className="text-lg text-primary/75 leading-relaxed">
                                    Geprüfter Küchenmeister (verliehen in Österreich)
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xs uppercase tracking-[0.14em] text-primary/60 font-semibold mb-3">
                                    Online-Streitbeilegung
                                </h2>
                                <p className="text-sm text-primary/65 leading-relaxed">
                                    Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{' '}
                                    <a href="http://ec.europa.eu/odr" className="underline hover:text-primary-red">
                                        http://ec.europa.eu/odr
                                    </a>
                                    . Sie können allfällige Beschwerden auch an die oben angegebene E-Mail-Adresse richten.
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};
