import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import { clsx } from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';
import type { ImpressionPhoto } from '../data/impressions';

interface ImpressionsGalleryProps {
    photos: ImpressionPhoto[];
    heading: string;
    intro?: string;
    variant?: 'mosaic' | 'ribbon';
    initialVisibleCount?: number;
    theme?: 'cream' | 'white' | 'dark';
    id?: string;
}

const getMosaicSpanClass = (index: number): string => {
    const blockIndex = Math.floor(index / 4);
    const posInBlock = index % 4;
    const isEvenBlock = blockIndex % 2 === 0;

    if (isEvenBlock) {
        if (posInBlock === 0) return 'col-span-2 row-span-2';
        if (posInBlock === 1) return 'col-span-1 row-span-2';
        return 'col-span-1 row-span-1';
    }

    if (posInBlock === 1) return 'col-span-1 row-span-2';
    if (posInBlock === 2) return 'col-span-2 row-span-2';
    return 'col-span-1 row-span-1';
};

export const ImpressionsGallery = ({
    photos,
    heading,
    intro,
    variant = 'mosaic',
    initialVisibleCount,
    theme = 'white',
    id,
}: ImpressionsGalleryProps) => {
    const [showAll, setShowAll] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [hoveredRow, setHoveredRow] = useState<0 | 1 | null>(null);
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [isRibbonPaused, setIsRibbonPaused] = useState(false);
    const [prevPhotos, setPrevPhotos] = useState(photos);

    if (photos !== prevPhotos) {
        setPrevPhotos(photos);
        setHoveredRow(null);
        setHoveredId(null);
        setLightboxIndex(null);
    }

    const trackRefs = useRef<[HTMLDivElement | null, HTMLDivElement | null]>([null, null]);
    const halfWidthsRef = useRef<[number, number]>([0, 0]);
    const offsetsRef = useRef<[number, number]>([0, 0]);
    const speedsRef = useRef<[number, number]>([-48, 42]);
    const initializedRef = useRef<[boolean, boolean]>([false, false]);
    const hoveredRowRef = useRef<0 | 1 | null>(null);
    const isPausedRef = useRef(false);
    const isLightboxOpenRef = useRef(false);

    const visiblePhotos =
        variant === 'mosaic' && initialVisibleCount && !showAll
            ? photos.slice(0, initialVisibleCount)
            : photos;
    const hasMore = Boolean(
        variant === 'mosaic' && initialVisibleCount && photos.length > initialVisibleCount && !showAll
    );

    const ribbonRows = [
        { rowIdx: 0 as const, items: photos.filter((_, idx) => idx % 2 === 0) },
        { rowIdx: 1 as const, items: photos.filter((_, idx) => idx % 2 === 1) },
    ].filter((r) => r.items.length > 0);

    useEffect(() => {
        hoveredRowRef.current = hoveredRow;
    }, [hoveredRow]);

    useEffect(() => {
        isPausedRef.current = isRibbonPaused;
    }, [isRibbonPaused]);

    useEffect(() => {
        isLightboxOpenRef.current = lightboxIndex !== null;
    }, [lightboxIndex]);

    useEffect(() => {
        if (variant !== 'ribbon') return;

        const BASE_SPEEDS: [number, number] = [-48, 42];
        initializedRef.current = [false, false];
        offsetsRef.current = [0, 0];
        speedsRef.current = [...BASE_SPEEDS];
        halfWidthsRef.current = [0, 0];

        const measureHalfWidths = () => {
            ([0, 1] as const).forEach((rowIdx) => {
                const track = trackRefs.current[rowIdx];
                if (track && track.scrollWidth > 0) {
                    halfWidthsRef.current[rowIdx] = track.scrollWidth / 2;
                }
            });
        };

        measureHalfWidths();

        const resizeObserver =
            typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(() => {
                      measureHalfWidths();
                  })
                : null;

        ([0, 1] as const).forEach((rowIdx) => {
            const track = trackRefs.current[rowIdx];
            if (track && resizeObserver) {
                resizeObserver.observe(track);
            }
        });

        let rafId = 0;
        let lastTime: number | null = null;
        let cancelled = false;

        const tick = (now: number) => {
            if (cancelled) return;

            const dt = lastTime === null ? 0.016 : Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            ([0, 1] as const).forEach((rowIdx) => {
                const track = trackRefs.current[rowIdx];
                if (!track) return;

                let halfWidth = halfWidthsRef.current[rowIdx];
                if (halfWidth <= 0) {
                    halfWidth = track.scrollWidth / 2;
                    if (halfWidth <= 0) return;
                    halfWidthsRef.current[rowIdx] = halfWidth;
                }

                if (!initializedRef.current[rowIdx]) {
                    offsetsRef.current[rowIdx] = rowIdx === 0 ? 0 : -halfWidth;
                    initializedRef.current[rowIdx] = true;
                }

                const isRowPaused =
                    isPausedRef.current ||
                    isLightboxOpenRef.current ||
                    hoveredRowRef.current === rowIdx;
                const targetSpeed = isRowPaused ? 0 : BASE_SPEEDS[rowIdx];

                speedsRef.current[rowIdx] +=
                    (targetSpeed - speedsRef.current[rowIdx]) * Math.min(1, dt * 8);

                if (Math.abs(speedsRef.current[rowIdx]) < 0.05 && targetSpeed === 0) {
                    speedsRef.current[rowIdx] = 0;
                }

                let nextOffset = offsetsRef.current[rowIdx] + speedsRef.current[rowIdx] * dt;
                while (nextOffset <= -halfWidth) nextOffset += halfWidth;
                while (nextOffset > 0) nextOffset -= halfWidth;

                offsetsRef.current[rowIdx] = nextOffset;
                track.style.transform = `translate3d(${nextOffset.toFixed(2)}px, 0, 0)`;
            });

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelled = true;
            cancelAnimationFrame(rafId);
            resizeObserver?.disconnect();
        };
    }, [variant, photos]);

    useEffect(() => {
        if (lightboxIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setLightboxIndex(null);
            } else if (e.key === 'ArrowRight') {
                setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
            } else if (e.key === 'ArrowLeft') {
                setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + photos.length) % photos.length
                );
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxIndex, photos.length]);

    const bgClass =
        theme === 'dark'
            ? 'bg-primary text-background-cream'
            : theme === 'cream'
              ? 'bg-background-cream text-primary'
              : 'bg-white text-primary';

    const lightboxPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;
    const photoIndexMap = new Map(photos.map((p, idx) => [p.id, idx]));

    return (
        <section id={id} className={clsx('py-24 md:py-28 overflow-hidden', bgClass)}>
            <div className="container mx-auto px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                    <div className="max-w-3xl">
                        <h2
                            className={clsx(
                                'text-4xl md:text-5xl font-serif leading-tight mb-4',
                                theme === 'dark' ? 'text-white' : 'text-primary'
                            )}
                        >
                            {heading}
                        </h2>
                        {intro && (
                            <p
                                className={clsx(
                                    'text-lg md:text-xl leading-relaxed max-w-[60ch]',
                                    theme === 'dark' ? 'text-background-cream/80 font-light' : 'text-primary/75'
                                )}
                            >
                                {intro}
                            </p>
                        )}
                    </div>

                    {variant === 'ribbon' && (
                        <button
                            type="button"
                            onClick={() => setIsRibbonPaused((prev) => !prev)}
                            aria-label={isRibbonPaused ? 'Fotobänder fortsetzen' : 'Fotobänder anhalten'}
                            className={clsx(
                                'self-start sm:self-end inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors flex-shrink-0',
                                theme === 'dark'
                                    ? 'border-white/25 text-white hover:border-primary-red'
                                    : 'border-primary/20 text-primary hover:border-primary-red hover:text-primary-red'
                            )}
                        >
                            {isRibbonPaused ? (
                                <>
                                    <Play className="w-4 h-4" />
                                    Abspielen
                                </>
                            ) : (
                                <>
                                    <Pause className="w-4 h-4" />
                                    Anhalten
                                </>
                            )}
                        </button>
                    )}
                </div>

                {/* VARIANT 1: ASYMMETRISCHES 4-SPALTEN-MAGAZIN-MOSAIK */}
                {variant === 'mosaic' && (
                    <>
                        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[170px] sm:auto-rows-[210px] lg:auto-rows-[225px] grid-flow-dense gap-3 md:gap-4">
                            {visiblePhotos.map((photo, index) => (
                                <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => setLightboxIndex(index)}
                                    aria-label={`Impression vergrößern: ${photo.caption}`}
                                    className={clsx(
                                        getMosaicSpanClass(index),
                                        'group relative w-full h-full overflow-hidden rounded-sm text-left focus-visible:ring-2 focus-visible:ring-primary-red',
                                        theme === 'dark' ? 'bg-primary-dark' : 'bg-primary/5'
                                    )}
                                >
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={photo.width}
                                        height={photo.height}
                                        loading="lazy"
                                        decoding="async"
                                        className={clsx(
                                            'w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]',
                                            photo.objectPosition === 'top' ? 'object-top' : 'object-center'
                                        )}
                                    />

                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent flex items-end justify-between gap-3 p-4 md:p-5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                                    >
                                        <span className="text-sm md:text-base text-white font-medium leading-snug max-w-[34ch]">
                                            {photo.caption}
                                        </span>
                                        <Maximize2 className="w-4 h-4 text-background-cream/90 flex-shrink-0 mb-0.5" />
                                    </div>
                                </button>
                            ))}
                        </div>

                        {hasMore && (
                            <div
                                className={clsx(
                                    'mt-10 pt-8 border-t flex items-center justify-between flex-wrap gap-4',
                                    theme === 'dark' ? 'border-white/15' : 'border-primary/15'
                                )}
                            >
                                <p
                                    className={clsx(
                                        'text-sm',
                                        theme === 'dark' ? 'text-background-cream/70' : 'text-primary/65'
                                    )}
                                >
                                    {visiblePhotos.length} von {photos.length} Impressionen sichtbar
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setShowAll(true)}
                                    className={clsx(
                                        'inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-medium transition-colors',
                                        theme === 'dark'
                                            ? 'border-white/25 text-white hover:border-primary-red hover:bg-primary-red'
                                            : 'border-primary/25 text-primary hover:border-primary-red hover:text-primary-red'
                                    )}
                                >
                                    Alle {photos.length} Impressionen entdecken
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* VARIANT 3: GEGENLÄUFIGES KINOBAND MIT HOVER-FOKUS */}
            {variant === 'ribbon' && (
                <div
                    className="space-y-4 md:space-y-5"
                    onMouseLeave={() => {
                        setHoveredRow(null);
                        setHoveredId(null);
                    }}
                >
                    {ribbonRows.map(({ rowIdx, items }) => {
                        const repeatIndices =
                            items.length <= 3 ? [0, 1, 2] : items.length <= 5 ? [0, 1] : [0];
                        return (
                            <div
                                key={rowIdx}
                                className="w-full overflow-hidden py-3"
                                onMouseLeave={() => {
                                    if (hoveredRow === rowIdx) {
                                        setHoveredRow(null);
                                        setHoveredId(null);
                                    }
                                }}
                            >
                                <div
                                    ref={(el) => {
                                        trackRefs.current[rowIdx] = el;
                                    }}
                                    className="flex w-max will-change-transform"
                                >
                                    {[0, 1].map((halfIdx) => (
                                        <div
                                            key={halfIdx}
                                            aria-hidden={halfIdx === 1 ? true : undefined}
                                            className="flex items-stretch gap-4 md:gap-5 pr-4 md:pr-5"
                                        >
                                            {repeatIndices.map((repeatIdx) =>
                                                items.map((photo) => {
                                                    const isTall = photo.height > photo.width * 1.15;
                                                    const isFocused = hoveredId === photo.id;
                                                    const isDimmed = hoveredId !== null && !isFocused;
                                                    const isPrimaryInstance = halfIdx === 0 && repeatIdx === 0;
                                                    const targetLightboxIndex = photoIndexMap.get(photo.id) ?? 0;

                                                    return (
                                                        <button
                                                            key={`${halfIdx}-${repeatIdx}-${photo.id}`}
                                                            type="button"
                                                            tabIndex={isPrimaryInstance ? undefined : -1}
                                                            aria-hidden={isPrimaryInstance ? undefined : true}
                                                            onMouseEnter={() => {
                                                                setHoveredRow(rowIdx);
                                                                setHoveredId(photo.id);
                                                            }}
                                                            onFocus={() => {
                                                                setHoveredRow(rowIdx);
                                                                setHoveredId(photo.id);
                                                            }}
                                                            onBlur={() => {
                                                                setHoveredRow(null);
                                                                setHoveredId(null);
                                                            }}
                                                            onClick={() => setLightboxIndex(targetLightboxIndex)}
                                                            aria-label={
                                                                isPrimaryInstance
                                                                    ? `Impression vergrößern: ${photo.caption}`
                                                                    : undefined
                                                            }
                                                            className={clsx(
                                                                'relative flex-shrink-0 h-[210px] sm:h-[250px] lg:h-[265px] overflow-hidden rounded-sm text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary-red',
                                                                isTall
                                                                    ? 'w-[190px] sm:w-[230px]'
                                                                    : 'w-[300px] sm:w-[390px]',
                                                                isFocused && 'scale-[1.03] z-10 shadow-2xl',
                                                                isDimmed && 'opacity-45 scale-[0.98]'
                                                            )}
                                                        >
                                                            <img
                                                                src={photo.src}
                                                                alt={isPrimaryInstance ? photo.alt : ''}
                                                                width={photo.width}
                                                                height={photo.height}
                                                                loading="lazy"
                                                                decoding="async"
                                                                className={clsx(
                                                                    'w-full h-full object-cover',
                                                                    photo.objectPosition === 'top'
                                                                        ? 'object-top'
                                                                        : 'object-center'
                                                                )}
                                                            />

                                                            {/* Spotlight-Textplakette direkt im fokussierten Bild */}
                                                            <div
                                                                aria-hidden="true"
                                                                className={clsx(
                                                                    'absolute inset-x-3 bottom-3 rounded-sm bg-primary/90 text-background-cream px-4 py-2.5 flex items-center justify-between gap-3 transition-all duration-300 border border-white/15',
                                                                    isFocused
                                                                        ? 'opacity-100 translate-y-0'
                                                                        : 'opacity-0 translate-y-2'
                                                                )}
                                                            >
                                                                <span className="text-xs sm:text-sm font-medium leading-snug">
                                                                    {photo.caption}
                                                                </span>
                                                                <Maximize2 className="w-3.5 h-3.5 text-primary-red flex-shrink-0" />
                                                            </div>
                                                        </button>
                                                    );
                                                })
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ANIMATED FULLSCREEN LIGHTBOX */}
            <AnimatePresence initial={false}>
                {lightboxPhoto && lightboxIndex !== null && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={lightboxPhoto.caption}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => setLightboxIndex(null)}
                        className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full flex flex-col items-center"
                        >
                            <div className="w-full flex items-center justify-between mb-3 text-xs uppercase tracking-[0.14em] text-background-cream/70 tabular-nums">
                                <span>
                                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                                    {String(photos.length).padStart(2, '0')}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setLightboxIndex(null)}
                                    aria-label="Vorschau schließen"
                                    className="p-2.5 rounded-md bg-white/10 text-white hover:bg-primary-red transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="relative w-full flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex(
                                            (lightboxIndex - 1 + photos.length) % photos.length
                                        )
                                    }
                                    aria-label="Vorheriges Bild"
                                    className="hidden sm:inline-flex p-3 rounded-md bg-white/10 text-white hover:bg-primary-red transition-colors mr-3"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>

                                <AnimatePresence initial={false} mode="wait">
                                    <motion.img
                                        key={lightboxPhoto.id}
                                        src={lightboxPhoto.src}
                                        alt={lightboxPhoto.alt}
                                        width={lightboxPhoto.width}
                                        height={lightboxPhoto.height}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.2 }}
                                        className="max-h-[72vh] w-auto max-w-full rounded-sm object-contain bg-black/20"
                                    />
                                </AnimatePresence>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex((lightboxIndex + 1) % photos.length)
                                    }
                                    aria-label="Nächstes Bild"
                                    className="hidden sm:inline-flex p-3 rounded-md bg-white/10 text-white hover:bg-primary-red transition-colors ml-3"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>

                            <p className="mt-4 text-center text-base md:text-lg font-serif text-background-cream max-w-2xl">
                                {lightboxPhoto.caption}
                            </p>

                            <div className="sm:hidden flex items-center gap-4 mt-4">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex(
                                            (lightboxIndex - 1 + photos.length) % photos.length
                                        )
                                    }
                                    aria-label="Vorheriges Bild"
                                    className="px-4 py-2 rounded-md bg-white/10 text-white text-sm"
                                >
                                    Zurück
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightboxIndex((lightboxIndex + 1) % photos.length)
                                    }
                                    aria-label="Nächstes Bild"
                                    className="px-4 py-2 rounded-md bg-white/10 text-white text-sm"
                                >
                                    Weiter
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};
