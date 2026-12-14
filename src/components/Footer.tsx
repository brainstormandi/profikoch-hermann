import { Link } from 'react-router-dom';
import { REGIONS } from '../data/regions';
import { EMAIL, EMAIL_HREF, PHONE_HREF, PHONE_LOCAL } from '../data/site';

export const Footer = () => {
    return (
        <footer className="bg-primary text-background-cream pt-20 pb-24 md:pb-20 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
                    <div className="lg:col-span-2">
                        <p className="text-3xl font-serif mb-4 italic text-white font-bold">Hermann Stöger</p>
                        <p className="text-lg text-background-cream/75 font-light max-w-md italic mb-6 leading-relaxed">
                            &bdquo;Mein Ziel ist es, dass Sie wieder Freude an der Arbeit in der Küche haben – durch Struktur, die wirklich funktioniert.&ldquo;
                        </p>
                        <p className="text-sm text-background-cream/65 max-w-md leading-relaxed">
                            Geprüfter Küchenmeister, Mietkoch &amp; Berater für Hotellerie und Gastronomie in ganz Österreich.
                        </p>
                    </div>

                    <div>
                        <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-background-cream/70 mb-4">
                            Mietkoch &amp; Regionen
                        </p>
                        <div className="space-y-3 text-base text-background-cream/85">
                            <Link
                                to="/koch-gesucht"
                                className="block hover:text-white transition-colors font-medium text-white"
                            >
                                Koch gesucht? (Österreichweit)
                            </Link>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                {REGIONS.map((region) => (
                                    <li key={region.slug}>
                                        <Link
                                            to={region.path}
                                            className="hover:text-white transition-colors underline-offset-4 hover:underline"
                                        >
                                            {region.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-background-cream/70 mb-4">
                            Kontakt
                        </p>
                        <div className="space-y-2 text-base text-background-cream/85">
                            <p>St. Peter in der Au, Wiesenbach 6</p>
                            <p>3352 Niederösterreich, Österreich</p>
                            <p>
                                Mobil:{' '}
                                <a
                                    href={PHONE_HREF}
                                    className="hover:text-white transition-colors text-white font-medium underline-offset-4 hover:underline"
                                >
                                    {PHONE_LOCAL}
                                </a>
                            </p>
                            <p>
                                <a
                                    href={EMAIL_HREF}
                                    className="text-white hover:text-background-cream transition-colors break-all underline-offset-4 hover:underline"
                                >
                                    {EMAIL}
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs tracking-[0.12em] uppercase text-background-cream/65">
                    <p>&copy; 2026 Hermann Stöger. Küchenmeister, Mietkoch &amp; Berater.</p>
                    <div className="flex gap-10">
                        <Link to="/impressum" className="hover:text-white transition-colors">
                            Impressum
                        </Link>
                        <Link to="/datenschutz" className="hover:text-white transition-colors">
                            Datenschutz
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
