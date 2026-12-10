import { motion, useScroll, useTransform } from 'motion/react';
import React, { useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import webBanner from '../assets/web-banner.jpg';
import DoodleField from './DoodleField';
import { DoodleArrow, DoodleSparkle, DoodleTape, DoodleUnderline } from './DoodleSvg';

export const Main = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const cardY = useTransform(scrollYProgress, [0, 1], [0, 48]);
    const cardRotate = useTransform(scrollYProgress, [0, 1], [1.5, -2.5]);

    return (
        <section
            ref={heroRef}
            id='main'
            className='relative px-6 pt-28 pb-16 overflow-hidden'
        >
            <DoodleField containerRef={heroRef} />

            <div className='relative z-10 max-w-6xl mx-auto min-h-[72vh] md:min-h-[78vh] grid lg:grid-cols-2 gap-12 lg:gap-14 items-center'>
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                    className='order-2 lg:order-1'
                >
                    <div className='mb-7 flex flex-wrap items-center gap-3'>
                        <span
                            style={{ color: 'var(--t1)', backgroundColor: 'var(--bg2)' }}
                            className='doodle-pill inline-flex items-center gap-2.5 text-xs sm:text-sm px-4 py-1.5 rounded-full font-mono'
                        >
                            <span
                                style={{ backgroundColor: 'var(--accent)' }}
                                className='w-2.5 h-2.5 rounded-full animate-pulse'
                            />
                            Available for Future Projects
                        </span>
                        <span className='hidden md:inline-flex items-center gap-1.5 font-hand text-xl text-[var(--accent)] -rotate-3'>
                            psst... drag or push the doodles!
                            <DoodleArrow className='w-10 h-6' />
                        </span>
                    </div>

                    <h1
                        style={{ color: 'var(--t1)' }}
                        className='font-display text-5xl sm:text-7xl xl:text-[82px] font-bold leading-[1.06] mb-6 tracking-tight'
                    >
                        Building<br />
                        <span className='relative inline-block'>
                            Solutions
                            <DoodleUnderline className='absolute -bottom-1 left-0' />
                        </span>
                        <span style={{ color: 'var(--accent)' }}>.</span>
                        <br />
                        <span className='block min-h-[2.2em] sm:min-h-[1.2em] mt-2'>
                            <TypeAnimation
                                sequence={[
                                    'Code That Works',
                                    2000,
                                    'Built for Real Impact',
                                    2000,
                                    'Reliable & Maintainable',
                                    2000,
                                    'Engineered With Intent',
                                    2000,
                                    'From Idea to Production',
                                    2000,
                                ]}
                                wrapper='span'
                                cursor
                                repeat={Infinity}
                                style={{
                                    color: 'var(--t7)',
                                    fontWeight: 700,
                                    display: 'inline-block',
                                }}
                            />
                        </span>
                    </h1>

                    <p
                        style={{ color: 'var(--t3)' }}
                        className='text-lg sm:text-xl mb-10 max-w-lg leading-relaxed'
                    >
                        Every line written with intent, every project built for real-world impact.
                    </p>

                    <div className='flex flex-wrap gap-4 mb-10'>
                        <Link
                            to='contact'
                            smooth
                            offset={-80}
                            duration={500}
                            style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                            className='doodle-btn cursor-pointer px-7 py-3.5 rounded-full font-bold text-sm inline-flex items-center justify-center'
                        >
                            Get In Touch ↗
                        </Link>
                        <Link
                            to='project'
                            smooth
                            offset={-80}
                            duration={500}
                            style={{ backgroundColor: 'var(--bg2)', color: 'var(--t1)' }}
                            className='doodle-btn cursor-pointer px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center justify-center'
                        >
                            View Projects
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
                    style={{ y: cardY, rotate: cardRotate }}
                    whileHover={{ rotate: 0, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                    className='order-1 lg:order-2 relative max-w-lg mx-auto w-full'
                >
                    <DoodleTape className='absolute -top-3 left-1/2 -translate-x-1/2 z-20' />
                    <motion.div
                        animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className='absolute -top-5 -right-3 z-20'
                    >
                        <DoodleSparkle size={30} />
                    </motion.div>

                    <div
                        style={{ backgroundColor: 'var(--bg2)' }}
                        className='doodle-card group relative rounded-2xl p-3 pb-5'
                    >
                        <div className='relative rounded-xl overflow-hidden h-[260px] sm:h-[320px] lg:h-[460px] border border-[var(--ink)]'>
                            <img
                                src={webBanner}
                                alt='Creative workspace'
                                className='w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-[filter] duration-700 scale-x-[-1]'
                            />
                            <div className='absolute inset-0 bg-black/25 group-hover:bg-black/0 transition-colors duration-500 pointer-events-none' />
                        </div>
                        <div className='mt-3 px-2 flex items-center justify-between'>
                            <span className='font-hand text-2xl text-[var(--t1)]'>
                                Dhanu&apos;s Sketchbook // 2026
                            </span>
                            <span className='font-mono text-xs px-2.5 py-0.5 rounded-full border border-[var(--ink)] bg-[var(--card)] text-[var(--t2)]'>
                                full-stack
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Main;
