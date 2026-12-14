import { Phone, Mail, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL_HREF, PHONE_HREF } from '../data/site';

export const MobileCallBar = () => {
    const { pathname } = useLocation();
    const isOnKochGesucht = pathname === '/koch-gesucht';

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-primary border-t border-white/15 px-4 py-2.5 shadow-lg">
            <div className="flex items-center gap-2.5">
                <a
                    href={PHONE_HREF}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-primary-red text-background-cream font-medium text-sm min-h-[44px] px-3 hover:bg-secondary-red transition-colors"
                    aria-label="Hermann Stöger direkt anrufen"
                >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    Jetzt anrufen
                </a>
                {isOnKochGesucht ? (
                    <a
                        href={EMAIL_HREF}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-background-cream/50 text-background-cream font-medium text-sm min-h-[44px] px-3 hover:bg-white/10 transition-colors"
                    >
                        <Mail className="w-4 h-4 flex-shrink-0" />
                        E-Mail senden
                    </a>
                ) : (
                    <Link
                        to="/koch-gesucht"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-background-cream/50 text-background-cream font-medium text-sm min-h-[44px] px-3 hover:bg-white/10 transition-colors"
                    >
                        Koch gesucht?
                        <ArrowRight className="w-4 h-4 flex-shrink-0" />
                    </Link>
                )}
            </div>
        </div>
    );
};
