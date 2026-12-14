import { useState } from 'react';
import { Phone, Mail, Check, Copy } from 'lucide-react';
import { Button } from './ui/Button';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../data/site';

interface QuickInquiryCardProps {
    defaultRegion?: string;
    heading?: string;
    subtext?: string;
}

const REGION_OPTIONS = [
    'Wien',
    'Niederösterreich',
    'Oberösterreich',
    'Salzburg',
    'Tirol',
    'Vorarlberg',
    'Kärnten',
    'Steiermark',
    'Burgenland',
];

export const QuickInquiryCard = ({
    defaultRegion = 'Salzburg',
    heading = 'Sie suchen aktuell dringend einen Koch für Ihr Hotel oder Restaurant?',
    subtext = 'Rufen Sie Hermann Stöger direkt an oder senden Sie die Eckdaten für Ihren Einsatz – für eine rasche und unkomplizierte Rückmeldung.',
}: QuickInquiryCardProps) => {
    const [business, setBusiness] = useState('');
    const [region, setRegion] = useState(defaultRegion);
    const [timeframe, setTimeframe] = useState('');
    const [contactInfo, setContactInfo] = useState('');
    const [copied, setCopied] = useState(false);

    const buildMessageBody = () => {
        const lines = [
            'Guten Tag Herr Stöger,',
            '',
            'wir suchen aktuell Unterstützung für unsere Küche:',
            `- Betrieb / Ort: ${business || '[Bitte ausfüllen]'}`,
            `- Bundesland: ${region}`,
            `- Gewünschter Zeitraum: ${timeframe || '[z. B. ab sofort / nächste Woche / Saison]'}`,
            `- Rückrufnummer / Details: ${contactInfo || '[Bitte ausfüllen]'}`,
            '',
            'Bitte um kurze Rückmeldung zur Verfügbarkeit.',
        ];
        return lines.join('\n');
    };

    const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
        `Anfrage Koch gesucht / Mietkoch (${region})`
    )}&body=${encodeURIComponent(buildMessageBody())}`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(buildMessageBody());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback: trigger mailto if clipboard is unavailable
            window.location.href = mailtoHref;
        }
    };

    return (
        <div className="bg-background-cream text-primary p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-primary/10">
            <span className="text-primary-red font-mono text-xs tracking-widest uppercase mb-3 block font-bold">
                Direkter Kontakt im Akutfall
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-primary mb-3 leading-tight">
                {heading}
            </h3>
            <p className="text-primary/75 text-base leading-relaxed mb-6">
                {subtext}
            </p>

            <Button
                href={PHONE_HREF}
                variant="primary"
                fullWidth
                className="button-glow text-base md:text-lg py-4 gap-3"
                aria-label={`Hermann Stöger direkt anrufen unter ${PHONE_DISPLAY}`}
            >
                <Phone className="w-5 h-5 flex-shrink-0" />
                Jetzt anrufen: {PHONE_DISPLAY}
            </Button>

            <div className="mt-6 pt-6 border-t border-primary/10">
                <p className="text-xs font-mono uppercase tracking-wider text-primary/60 mb-4 font-semibold">
                    Oder 30-Sekunden-Schnellanfrage vorbereiten:
                </p>
                <div className="space-y-3">
                    <input
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="Hotel / Restaurant & Ort (z. B. Maria Alm)"
                        aria-label="Hotel, Restaurant und Ort"
                        className="w-full rounded-xl bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/40 border border-primary/15 focus:outline-none focus:border-primary-red"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            aria-label="Bundesland auswählen"
                            className="w-full rounded-xl bg-white px-4 py-3 text-sm text-primary border border-primary/15 focus:outline-none focus:border-primary-red"
                        >
                            {REGION_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                        <input
                            type="text"
                            value={timeframe}
                            onChange={(e) => setTimeframe(e.target.value)}
                            placeholder="Zeitraum (z. B. 2 Wochen)"
                            aria-label="Gewünschter Zeitraum"
                            className="w-full rounded-xl bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/40 border border-primary/15 focus:outline-none focus:border-primary-red"
                        />
                    </div>
                    <input
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="Ihre Telefonnummer & Anliegen (z. B. Posten / Küchenchef)"
                        aria-label="Telefonnummer und Anliegen"
                        className="w-full rounded-xl bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/40 border border-primary/15 focus:outline-none focus:border-primary-red"
                    />
                </div>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <a
                        href={mailtoHref}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-primary/20 bg-white px-6 py-3 text-sm font-medium text-primary hover:border-primary-red hover:text-primary-red transition-colors"
                    >
                        <Mail className="w-4 h-4 flex-shrink-0" />
                        Per E-Mail senden
                    </a>
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/15 px-5 py-3 text-sm font-medium text-primary/75 hover:text-primary hover:border-primary/40 transition-colors"
                    >
                        {copied ? <Check className="w-4 h-4 text-primary-red" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Kopiert!' : 'Text kopieren'}
                    </button>
                </div>
            </div>

            <p className="mt-5 text-center text-xs font-mono uppercase tracking-wider text-primary/50">
                Einsatz in ganz Österreich · Konditionen laut Vereinbarung
            </p>
        </div>
    );
};
