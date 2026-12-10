import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import logoBlack from '../assets/logo-black.png';
import logoWhite from '../assets/logo-white.png';

const getStatusMessage = (progress) => {
    if (progress <= 30) return 'Sketching layout...';
    if (progress <= 65) return 'Loading projects...';
    if (progress <= 95) return 'Warming up physics...';
    return 'Ready to explore! ✨';
};

const IntroSplash = ({ theme }) => {
    const [visible, setVisible] = useState(() => {
        if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return false;
        }
        return true;
    });
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!visible) return undefined;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const duration = 1800;
        const start = performance.now();
        let rafId = 0;
        let doneTimer = 0;

        const step = (now) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            // Smooth ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            const pct = Math.min(100, Math.round(eased * 100));
            setProgress(pct);

            if (t < 1) {
                rafId = requestAnimationFrame(step);
            } else {
                doneTimer = setTimeout(() => setVisible(false), 260);
            }
        };

        rafId = requestAnimationFrame(step);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(doneTimer);
            document.body.style.overflow = prev;
        };
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ y: 0 }}
                    exit={{
                        y: '-100%',
                        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
                    }}
                    onClick={() => setVisible(false)}
                    style={{
                        backgroundColor: 'var(--bg)',
                        backgroundImage: 'radial-gradient(var(--dot) 1.25px, transparent 1.25px)',
                        backgroundSize: '24px 24px',
                        borderColor: 'var(--ink)',
                    }}
                    className='fixed inset-0 z-[300] flex flex-col items-center justify-center border-b-2 cursor-pointer select-none px-6'
                    aria-label='Loading portfolio, click to skip'
                >
                    <div className='relative flex flex-col items-center text-center max-w-md w-full py-10 px-6'>
                        {/* Hand-drawn SVG frame */}
                        <svg
                            viewBox='0 0 380 260'
                            fill='none'
                            className='absolute inset-0 w-full h-full pointer-events-none overflow-visible'
                            aria-hidden='true'
                        >
                            <motion.path
                                d='M 18 16 Q 190 6, 362 18 Q 372 130, 360 242 Q 190 252, 16 240 Q 8 130, 18 16 Z'
                                stroke='var(--ink)'
                                strokeWidth='2.5'
                                strokeLinecap='round'
                                strokeDasharray='8 6'
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.45 }}
                                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </svg>

                        {/* Popping doodle badges */}
                        <motion.span
                            initial={{ scale: 0, rotate: -25 }}
                            animate={{ scale: 1, rotate: -12 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 14, delay: 0.15 }}
                            style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                            className='doodle-pill absolute -top-3 left-6 px-2.5 py-0.5 rounded-lg font-mono text-xs font-bold'
                        >
                            &lt;/&gt;
                        </motion.span>

                        <motion.span
                            initial={{ scale: 0, rotate: 25 }}
                            animate={{ scale: 1, rotate: 12 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 14, delay: 0.25 }}
                            style={{ backgroundColor: 'var(--accent-2)', color: '#111111' }}
                            className='doodle-pill absolute -top-3 right-8 px-2.5 py-0.5 rounded-lg font-mono text-xs font-bold'
                        >
                            ⚡
                        </motion.span>

                        <motion.span
                            initial={{ scale: 0, rotate: -15 }}
                            animate={{ scale: 1, rotate: 8 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 14, delay: 0.35 }}
                            style={{ backgroundColor: 'var(--accent-3)', color: '#111111' }}
                            className='doodle-pill absolute -bottom-3 right-10 px-2.5 py-0.5 rounded-lg font-mono text-xs font-bold'
                        >
                            ★
                        </motion.span>

                        {/* Logo */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                            style={{ backgroundColor: 'var(--bg2)' }}
                            className='doodle-card w-16 h-16 rounded-2xl flex items-center justify-center p-2.5 mb-4'
                        >
                            <img
                                src={theme === 'dark' ? logoWhite : logoBlack}
                                alt='Logo'
                                className='w-full h-full object-contain'
                            />
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            style={{ color: 'var(--accent)' }}
                            className='font-hand text-3xl leading-none mb-1'
                        >
                            Dhanu Satrio Darjanto
                        </motion.p>

                        {/* Live 0-100% Counter */}
                        <div
                            style={{ color: 'var(--t1)' }}
                            className='font-display text-5xl sm:text-6xl font-bold tracking-tight tabular-nums my-2'
                        >
                            {progress}%
                        </div>

                        {/* Chunky doodle loading bar */}
                        <div
                            style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--bg2)' }}
                            className='doodle-pill w-64 h-4 rounded-full overflow-hidden p-0.5 mt-2'
                        >
                            <div
                                style={{
                                    width: `${progress}%`,
                                    backgroundColor: 'var(--accent)',
                                }}
                                className='h-full rounded-full transition-[width] duration-75 ease-out'
                            />
                        </div>

                        {/* Cycling status text */}
                        <p
                            style={{ color: 'var(--t3)' }}
                            className='font-mono text-xs mt-3.5 tracking-wider uppercase'
                        >
                            {getStatusMessage(progress)}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default IntroSplash;
