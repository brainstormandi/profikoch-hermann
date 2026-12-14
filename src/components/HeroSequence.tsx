import type React from 'react';
import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';

const FRAME_COUNT = 92;

interface HeroSequenceProps {
    containerRef?: React.RefObject<HTMLElement | null>;
}

const getFrameSrc = (index: number): string => {
    const padded = String(index + 1).padStart(2, '0');
    return `/hero/frame-${padded}.webp`;
};

export const HeroSequence: React.FC<HeroSequenceProps> = ({ containerRef: externalRef }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const internalRef = useRef<HTMLDivElement>(null);
    const framesRef = useRef<(HTMLImageElement | null)[]>(Array.from({ length: FRAME_COUNT }, () => null));

    const { scrollYProgress } = useScroll({
        target: externalRef || internalRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 45,
        damping: 35,
        restDelta: 0.0001,
    });

    useEffect(() => {
        if (typeof window === 'undefined') return;

        let cancelled = false;
        const canvas = canvasRef.current;
        const ctx = canvas ? canvas.getContext('2d') : null;

        const findNearestLoadedFrame = (targetIndex: number): HTMLImageElement | null => {
            const frames = framesRef.current;
            if (frames[targetIndex]) return frames[targetIndex];
            for (let offset = 1; offset < FRAME_COUNT; offset++) {
                if (targetIndex - offset >= 0 && frames[targetIndex - offset]) {
                    return frames[targetIndex - offset];
                }
                if (targetIndex + offset < FRAME_COUNT && frames[targetIndex + offset]) {
                    return frames[targetIndex + offset];
                }
            }
            return null;
        };

        const render = (progress: number) => {
            if (!canvas || !ctx) return;
            const clamped = Math.max(0, Math.min(1, progress));
            const targetIndex = Math.min(FRAME_COUNT - 1, Math.floor(clamped * (FRAME_COUNT - 1)));
            const image = findNearestLoadedFrame(targetIndex);
            if (!image || image.naturalWidth === 0) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const hRatio = canvas.width / image.width;
            const vRatio = canvas.height / image.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShiftX = (canvas.width - image.width * ratio) / 2;
            const centerShiftY = (canvas.height - image.height * ratio) / 2;

            ctx.drawImage(
                image,
                0,
                0,
                image.width,
                image.height,
                centerShiftX,
                centerShiftY,
                image.width * ratio,
                image.height * ratio
            );
        };

        const handleResize = () => {
            if (!canvas) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            render(smoothProgress.get());
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);

        const unsubscribe = smoothProgress.on('change', (latest) => {
            requestAnimationFrame(() => render(latest));
        });

        // Progressive non-blocking background preloading of frames
        const loadFrame = (index: number) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = getFrameSrc(index);
            img.onload = () => {
                if (cancelled) return;
                framesRef.current[index] = img;
                if (index === 0) {
                    render(smoothProgress.get());
                }
            };
        };

        loadFrame(0);
        let nextIndex = 1;
        const scheduleBatch = () => {
            if (cancelled) return;
            const batchEnd = Math.min(FRAME_COUNT, nextIndex + 6);
            while (nextIndex < batchEnd) {
                loadFrame(nextIndex);
                nextIndex++;
            }
            if (nextIndex < FRAME_COUNT) {
                window.setTimeout(scheduleBatch, 60);
            }
        };
        const startTimer = window.setTimeout(scheduleBatch, 120);

        return () => {
            cancelled = true;
            window.clearTimeout(startTimer);
            unsubscribe();
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('orientationchange', handleResize);
        };
    }, [smoothProgress]);

    return (
        <div ref={internalRef} className="absolute inset-0 overflow-hidden bg-primary-dark">
            <img
                src="/hero/frame-01.webp"
                alt=""
                width={1600}
                height={895}
                fetchPriority="high"
                decoding="async"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="w-full h-full object-cover relative z-[1]"
            />
            <div className="absolute inset-0 bg-primary-dark/25 pointer-events-none z-10" />
        </div>
    );
};
