import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { Button } from './ui/Button';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isKochGesuchtActive = pathname === '/koch-gesucht' || pathname.startsWith('/mietkoch-');

    const navLinks = [
        { name: 'Vorteile', href: '/#benefits', highlight: false },
        { name: 'Koch gesucht?', href: '/koch-gesucht', highlight: true },
        { name: 'Über mich', href: '/#about', highlight: false },
        { name: 'Leistungen', href: '/#services', highlight: false },
        { name: 'Referenzen', href: '/#testimonials', highlight: false },
        { name: 'FAQ', href: '/#faq', highlight: false },
    ];

    return (
        <header
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
                isScrolled ? 'py-4' : 'py-6 xl:py-8'
            )}
        >
            <div className="container mx-auto px-6">
                <div
                    className={clsx(
                        'flex items-center justify-between transition-all duration-500 rounded-[2rem] px-6 xl:px-8',
                        isScrolled
                            ? 'xl:glass-white py-3 xl:border xl:border-primary/10 xl:shadow-2xl'
                            : 'bg-transparent py-0 border border-transparent'
                    )}
                >
                    {/* Logo */}
                    <Link
                        to="/"
                        className={clsx(
                            'z-50 relative block hover:scale-105 transition-all duration-500',
                            isScrolled && 'hidden xl:block'
                        )}
                    >
                        <img
                            src="/bilder/logo.webp"
                            alt="Hermann Stöger Küchenmeister Logo"
                            width={180}
                            height={100}
                            className={clsx(
                                'w-auto object-contain transition-all duration-500',
                                isScrolled ? 'h-16 xl:h-20' : 'h-20 xl:h-28'
                            )}
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden xl:flex items-center gap-6 2xl:gap-8" aria-label="Hauptnavigation">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={clsx(
                                    'text-base 2xl:text-lg uppercase tracking-wider font-mono whitespace-nowrap transition-colors',
                                    link.highlight
                                        ? isKochGesuchtActive
                                            ? 'text-primary-red font-bold underline decoration-2 underline-offset-8'
                                            : 'text-primary-red font-semibold hover:text-secondary-red'
                                        : 'text-primary/80 hover:text-primary-red'
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden xl:block">
                        <Button
                            href={EMAIL_HREF}
                            variant="primary"
                            className="text-base 2xl:text-lg uppercase tracking-wider px-7 py-3"
                        >
                            Erstgespräch
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="xl:hidden text-primary z-50 p-2 rounded-full bg-primary/10 ml-auto"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-background-cream z-40 flex flex-col items-center justify-center gap-7 xl:hidden px-6"
                        >
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.06 }}
                                >
                                    <Link
                                        to={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={clsx(
                                            'text-3xl sm:text-4xl font-serif transition-colors',
                                            link.highlight
                                                ? 'text-primary-red hover:text-secondary-red'
                                                : 'text-primary hover:text-primary-red'
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-col items-center gap-4 mt-2"
                            >
                                <Button
                                    href={EMAIL_HREF}
                                    variant="primary"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Erstgespräch anfragen
                                </Button>
                                <a
                                    href={PHONE_HREF}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:text-primary-red transition-colors"
                                >
                                    <Phone className="w-5 h-5 text-primary-red" />
                                    {PHONE_DISPLAY}
                                </a>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};
