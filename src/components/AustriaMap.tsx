import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { clsx } from 'clsx';
import { AUSTRIA_MAP_VIEWBOX, AUSTRIA_STATE_PATHS } from '../data/austriaMapPaths';
import type { RegionData, RegionSlug } from '../data/regions';

interface AustriaMapProps {
    regions: RegionData[];
    activeSlug: RegionSlug | null;
    onHoverSlug: (slug: RegionSlug | null) => void;
    variant?: 'light' | 'dark';
    className?: string;
}

export const AustriaMap = ({
    regions,
    activeSlug,
    onHoverSlug,
    variant = 'light',
    className,
}: AustriaMapProps) => {
    const navigate = useNavigate();
    const isDark = variant === 'dark';
    const regionMap = new Map(regions.map((region) => [region.slug, region]));
    const activeRegion = activeSlug ? regionMap.get(activeSlug) ?? null : null;

    return (
        <div
            className={clsx(
                'rounded-2xl p-6 md:p-8 flex flex-col justify-between',
                isDark
                    ? 'bg-white/[0.06]'
                    : 'bg-white shadow-[0_14px_40px_rgba(0,48,73,0.07)]',
                className
            )}
        >
            <p
                className={clsx(
                    'text-xs uppercase tracking-[0.14em] font-semibold mb-4',
                    isDark ? 'text-background-cream/65' : 'text-primary/55'
                )}
            >
                Interaktive Einsatzkarte · Bundesland anklicken
            </p>

            <svg
                viewBox={AUSTRIA_MAP_VIEWBOX}
                className="w-full h-auto block select-none overflow-visible"
                role="img"
                aria-label="Interaktive Karte von Österreich mit allen 9 Bundesländern"
            >
                <g strokeLinecap="round" strokeLinejoin="round">
                    {AUSTRIA_STATE_PATHS.map((state) => {
                        const region = regionMap.get(state.slug);
                        if (!region) return null;
                        const isActive = activeSlug === state.slug;

                        return (
                            <a
                                key={state.slug}
                                href={region.path}
                                aria-label={`${region.title} öffnen`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate(region.path);
                                }}
                                onMouseEnter={() => onHoverSlug(state.slug)}
                                onMouseLeave={() => onHoverSlug(null)}
                                onFocus={() => onHoverSlug(state.slug)}
                                onBlur={() => onHoverSlug(null)}
                                className="cursor-pointer outline-none"
                            >
                                <path
                                    d={state.d}
                                    fill={isActive ? '#C1121F' : isDark ? '#215572' : '#E5EDF2'}
                                    stroke={isDark ? '#0D384F' : '#FFFFFF'}
                                    strokeWidth={2}
                                    className="transition-colors duration-200"
                                />

                                {state.isPin ? (
                                    <g>
                                        <circle
                                            cx={state.labelX}
                                            cy={state.labelY}
                                            r={18}
                                            fill="transparent"
                                        />
                                        <circle
                                            cx={state.labelX}
                                            cy={state.labelY}
                                            r={13}
                                            fill={isActive ? '#C1121F' : isDark ? '#FDF0D5' : '#003049'}
                                            stroke={isDark ? (isActive ? '#FFFFFF' : '#0D384F') : '#FFFFFF'}
                                            strokeWidth={2}
                                            className="transition-colors duration-200"
                                        />
                                        <text
                                            x={state.labelX}
                                            y={state.labelY}
                                            dy="0.35em"
                                            textAnchor="middle"
                                            fontSize={13}
                                            fontWeight={700}
                                            fill={isActive ? '#FFFFFF' : isDark ? '#003049' : '#FFFFFF'}
                                            className="pointer-events-none select-none font-sans"
                                        >
                                            {state.abbr}
                                        </text>
                                    </g>
                                ) : (
                                    <text
                                        x={state.labelX}
                                        y={state.labelY}
                                        dy="0.35em"
                                        textAnchor="middle"
                                        fontSize={19}
                                        fontWeight={700}
                                        fill={isActive ? '#FFFFFF' : isDark ? '#FDF0D5' : '#003049'}
                                        className="pointer-events-none select-none font-sans transition-colors duration-200"
                                    >
                                        {state.abbr}
                                    </text>
                                )}
                            </a>
                        );
                    })}
                </g>
            </svg>

            <div
                className={clsx(
                    'mt-5 pt-5 border-t h-[118px] overflow-hidden flex flex-col justify-center',
                    isDark ? 'border-white/15' : 'border-primary/10'
                )}
            >
                {activeRegion ? (
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <p
                                className={clsx(
                                    'font-serif text-xl leading-snug truncate',
                                    isDark ? 'text-white' : 'text-primary'
                                )}
                            >
                                {activeRegion.title}
                            </p>
                            <p
                                className={clsx(
                                    'text-sm mt-1 leading-relaxed line-clamp-2',
                                    isDark ? 'text-background-cream/75' : 'text-primary/70'
                                )}
                            >
                                {activeRegion.destinations
                                    .slice(0, 4)
                                    .map((d) => d.name)
                                    .join(' · ')}
                            </p>
                        </div>
                        <span
                            className={clsx(
                                'inline-flex items-center gap-1.5 text-sm font-semibold flex-shrink-0 pt-0.5',
                                isDark ? 'text-background-cream' : 'text-primary-red'
                            )}
                        >
                            Zur Region
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    </div>
                ) : (
                    <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary-red flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                            <p
                                className={clsx(
                                    'font-serif text-xl leading-snug',
                                    isDark ? 'text-white' : 'text-primary'
                                )}
                            >
                                Österreichweit in allen 9 Bundesländern
                            </p>
                            <p
                                className={clsx(
                                    'text-sm mt-1 leading-relaxed line-clamp-2',
                                    isDark ? 'text-background-cream/70' : 'text-primary/65'
                                )}
                            >
                                Fahren Sie über ein Bundesland oder klicken Sie direkt für regionale Details.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
