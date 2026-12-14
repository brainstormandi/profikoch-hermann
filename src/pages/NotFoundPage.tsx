import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/site';

export const NotFoundPage = () => {
    return (
        <div className="bg-background-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow pt-40 pb-28">
                <div className="container mx-auto px-6 max-w-3xl">
                    <p className="text-xs uppercase tracking-[0.16em] text-primary-red font-semibold mb-4">
                        Hinweis · 404
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary mb-6 leading-tight">
                        Diese Seite wurde nicht gefunden.
                    </h1>
                    <p className="text-xl text-primary/75 leading-relaxed mb-10 max-w-[56ch]">
                        Möglicherweise wurde die Adresse verschoben oder falsch eingegeben. Über unsere Hauptseiten finden Sie direkt alle Informationen zu Mietkoch-Einsätzen, Bundesländern und Küchenmanagement.
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary text-background-cream px-7 py-4 text-base font-medium hover:bg-primary-red transition-colors"
                        >
                            Zur Startseite
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/koch-gesucht"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-red text-background-cream px-7 py-4 text-base font-medium hover:bg-secondary-red transition-colors"
                        >
                            Koch gesucht? (Österreichweit)
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href={PHONE_HREF}
                            className="inline-flex items-center justify-center gap-2 rounded-md border border-primary/25 px-7 py-4 text-base font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
                        >
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </main>

            <Footer />
            <CookieBanner />
        </div>
    );
};
