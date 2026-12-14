import { Link } from 'react-router-dom';
import { REGIONS } from '../data/regions';
import { EMAIL, EMAIL_HREF, PHONE_HREF, PHONE_LOCAL } from '../data/site';

export const Footer = () => {
    return (
        <footer className="bg-primary text-background-cream py-20 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
                    <div className="lg:col-span-2">
                        <h3 className="text-3xl font-serif mb-4 italic text-white font-bold">Hermann Stöger</h3>
                        <p className="text-xl text-white/60 font-light max-w-md italic mb-6">
                            &bdquo;Mein Ziel ist es, dass Sie wieder Freude an der Arbeit in der Küche haben – durch Struktur, die wirklich funktioniert.&ldquo;
                        </p>
                        <p className="text-sm text-white/50 max-w-md leading-relaxed">
                            Geprüfter Küchenmeister, Mietkoch &amp; Berater für Hotellerie und Gastronomie in ganz Österreich.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-xs uppercase tracking-widest text-white font-mono mb-4">Mietkoch &amp; Regionen</h4>
                        <div className="space-y-3 text-base text-white/75">
                            <Link to="/koch-gesucht" className="block hover:text-primary-red transition-colors font-medium text-white">
                                Koch gesucht? (Österreichweit)
                            </Link>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                {REGIONS.map((region) => (
                                    <li key={region.slug}>
                                        <Link to={region.path} className="hover:text-primary-red transition-colors">
                                            {region.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs uppercase tracking-widest text-white font-mono mb-4">Kontakt</h4>
                        <div className="space-y-2 text-base text-white/75">
                            <p>St. Peter in der Au, Wiesenbach 6</p>
                            <p>3352 Niederösterreich, Österreich</p>
                            <p>
                                Mobil:{' '}
                                <a href={PHONE_HREF} className="hover:text-primary-red transition-colors text-white font-medium">
                                    {PHONE_LOCAL}
                                </a>
                            </p>
                            <p>
                                <a href={EMAIL_HREF} className="text-white hover:text-primary-red transition-colors break-all">
                                    {EMAIL}
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm tracking-widest uppercase text-white/60">
                    <p>&copy; 2026 Hermann Stöger. Küchenmeister, Mietkoch &amp; Berater.</p>
                    <div className="flex gap-10">
                        <Link to="/impressum" className="hover:text-primary-red transition-all duration-300">
                            Impressum
                        </Link>
                        <Link to="/datenschutz" className="hover:text-primary-red transition-all duration-300">
                            Datenschutz
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
