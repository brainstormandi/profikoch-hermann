import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { Button } from './ui/Button';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

const HOME_SECTION_IDS = ['benefits', 'about', 'services', 'testimonials', 'impressionen', 'faq'] as const;

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>('');
    const { pathname } = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            if (pathname !== '/') {
                setActiveSection('');
                return;
            }

            const marker = 160;
            let current = '';
            for (const id of HOME_SECTION_IDS) {
                const el = document.getElementById(id);
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= marker && rect.bottom > marker) {
                    current = id;
                    break;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname]);

    const isOverDarkHero = pathname === '/' && !isScrolled;
    const isKochGesuchtActive = pathname === '/koch-gesucht' || pathname.startsWith('/mietkoch-');

    const navLinks = [
        { name: 'Vorteile', href: '/#benefits', sectionId: 'benefits', highlight: false },
        { name: 'Koch gesucht?', href: '/koch-gesucht', sectionId: '', highlight: true },
        { name: 'Über mich', href: '/#about', sectionId: 'about', highlight: false },
        { name: 'Leistungen', href: '/#services', sectionId: 'services', highlight: false },
        { name: 'Referenzen', href: '/#testimonials', sectionId: 'testimonials', highlight: false },
        { name: 'Einblicke', href: '/#impressionen', sectionId: 'impressionen', highlight: false },
        { name: 'FAQ', href: '/#faq', sectionId: 'faq', highlight: false },
    ];

    return (
        <header
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isOverDarkHero
                    ? 'bg-gradient-to-b from-primary/85 via-primary/45 to-transparent py-6 xl:py-7'
                    : 'bg-background-cream/95 backdrop-blur-sm border-b border-primary/10 py-4 xl:py-5'
            )}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between gap-6 xl:gap-8">
                    {/* Logo */}
                    <Link to="/" className="z-50 relative block flex-shrink-0">
                        <img
                            src="/bilder/logo.webp"
                            alt="Hermann Stöger Küchenmeister Logo"
                            width={180}
                            height={100}
                            className={clsx(
                                'w-auto object-contain transition-all duration-300',
                                isOverDarkHero ? 'h-20 sm:h-24 xl:h-28' : 'h-16 xl:h-20'
                            )}
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden xl:flex items-center gap-5 2xl:gap-8" aria-label="Hauptnavigation">
                        {navLinks.map((link) => {
                            const isActive =
                                (link.highlight && isKochGesuchtActive) ||
                                (pathname === '/' && Boolean(link.sectionId) && activeSection === link.sectionId);

                            return (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={clsx(
                                        'font-sans text-lg xl:text-[19px] 2xl:text-[20px] font-medium tracking-wide whitespace-nowrap transition-colors',
                                        isOverDarkHero
                                            ? link.highlight
                                                ? 'text-background-cream font-semibold underline decoration-primary-red decoration-2 underline-offset-8 hover:text-white'
                                                : 'text-background-cream/90 hover:text-white'
                                            : link.highlight
                                              ? isActive
                                                  ? 'text-primary-red font-semibold underline decoration-primary-red decoration-2 underline-offset-8'
                                                  : 'text-primary-red font-semibold hover:text-secondary-red'
                                              : isActive
                                                ? 'text-primary font-semibold underline decoration-primary-red decoration-2 underline-offset-8'
                                                : 'text-primary/85 hover:text-primary-red'
                                    )}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden xl:block flex-shrink-0">
                        <Button
                            href={PHONE_HREF}
                            variant="primary"
                            className="text-lg xl:text-[19px] px-7 py-3.5 gap-2.5 whitespace-nowrap"
                            aria-label={`Jetzt anrufen unter ${PHONE_DISPLAY}`}
                        >
                            <Phone className="w-5 h-5 flex-shrink-0" />
                            Jetzt anrufen
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className={clsx(
                            'xl:hidden z-50 p-3 rounded-md transition-colors ml-auto',
                            isMobileMenuOpen
                                ? 'text-primary border border-primary/15 bg-white'
                                : isOverDarkHero
                                  ? 'text-background-cream border border-white/25 bg-primary/40'
                                  : 'text-primary border border-primary/15 bg-white'
                        )}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 bg-background-cream z-40 flex flex-col items-center justify-center gap-7 xl:hidden px-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={clsx(
                                    'text-3xl font-serif transition-colors',
                                    link.highlight
                                        ? 'text-primary-red font-semibold hover:text-secondary-red'
                                        : 'text-primary hover:text-primary-red'
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex flex-col items-center gap-4 mt-4 pt-6 border-t border-primary/15 w-full max-w-xs">
                            <Button
                                href={PHONE_HREF}
                                variant="primary"
                                fullWidth
                                className="gap-2 text-base py-3.5"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                Jetzt anrufen: {PHONE_DISPLAY}
                            </Button>
                            <a
                                href={EMAIL_HREF}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="inline-flex items-center gap-2 text-base font-medium text-primary hover:text-primary-red transition-colors"
                            >
                                <Mail className="w-4 h-4 text-primary-red" />
                                Erstgespräch per E-Mail
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};
