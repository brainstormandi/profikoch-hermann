import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';

export const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-6 md:right-6 z-[100] flex justify-center pointer-events-none"
                >
                    <div className="relative bg-white p-6 md:p-8 rounded-md shadow-xl border border-primary/15 max-w-4xl w-full pointer-events-auto flex flex-col md:flex-row items-center gap-6">
                        <div className="bg-background-cream p-3.5 rounded-md flex-shrink-0">
                            <ShieldCheck className="w-7 h-7 text-primary" />
                        </div>

                        <div className="flex-grow">
                            <h4 className="text-xl font-serif text-primary mb-2">Ihre Privatsphäre ist uns wichtig</h4>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                Wir nutzen Cookies, um die Nutzererfahrung auf unserer Website zu verbessern.
                                Einige sind essenziell, während andere uns helfen, diese Website und Ihre Erfahrung zu optimieren.
                                Details finden Sie in unserer <Link to="/datenschutz" className="underline hover:text-primary-red transition-colors">Datenschutzerklärung</Link>.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0 w-full md:w-auto">
                            <button
                                onClick={handleDecline}
                                className="text-primary/70 hover:text-primary text-sm font-medium px-5 py-2 transition-colors order-2 sm:order-1"
                            >
                                Nur essenzielle
                            </button>
                            <Button
                                onClick={handleAccept}
                                variant="primary"
                                className="w-full sm:w-auto order-1 sm:order-2"
                            >
                                Alle akzeptieren
                            </Button>
                        </div>

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 text-primary/45 hover:text-primary transition-colors"
                            aria-label="Schließen"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
