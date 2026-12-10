import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

const cardVariants = {
    offscreen: { opacity: 0, y: 24 },
    onscreen: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: [0.25, 0.1, 0.25, 1],
            delay: Math.min(i * 0.05, 0.3),
        },
    }),
};

const Projectitem = ({
    img,
    title,
    tech,
    type,
    year,
    duration,
    category,
    liveUrl,
    description,
    highlights = [],
    index = 0,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const techList = tech ? tech.split(',').map((t) => t.trim()).filter(Boolean) : [];

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') close();
        };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [isOpen, close]);

    const modal = createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className='fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm'
                    onClick={close}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.86, y: 28, rotate: -1.5 }}
                        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, rotate: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                        className='doodle-card relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl'
                        style={{ backgroundColor: 'var(--bg2)' }}
                        role='dialog'
                        aria-modal='true'
                        aria-labelledby='project-detail-title'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='relative h-56 sm:h-64 overflow-hidden rounded-t-2xl'>
                            {img ? (
                                <>
                                    <motion.img
                                        src={img}
                                        alt={title}
                                        initial={{ scale: 1.08 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                        className='w-full h-full object-cover'
                                    />
                                    <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />
                                </>
                            ) : (
                                <div
                                    style={{
                                        backgroundColor: 'var(--card)',
                                        backgroundImage: 'radial-gradient(var(--bd) 1px, transparent 1px)',
                                        backgroundSize: '18px 18px',
                                    }}
                                    className='w-full h-full flex flex-col items-center justify-center px-6 text-center'
                                >
                                    <span
                                        style={{ color: 'var(--accent)' }}
                                        className='text-xs font-mono uppercase tracking-widest mb-2'
                                    >
                                        {category || type}
                                    </span>
                                    <p
                                        style={{ color: 'var(--t1)' }}
                                        className='text-xl sm:text-2xl font-bold tracking-tight max-w-md'
                                    >
                                        {title}
                                    </p>
                                </div>
                            )}

                            <motion.button
                                type='button'
                                onClick={close}
                                whileHover={{ rotate: 90, scale: 1.08 }}
                                whileTap={{ scale: 0.92 }}
                                transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                                style={{ backgroundColor: 'var(--nav-bg)', color: 'var(--t1)', borderColor: 'var(--ink)' }}
                                className='doodle-pill absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-xl leading-none backdrop-blur-md'
                                aria-label='Close project details'
                            >
                                ×
                            </motion.button>

                            <motion.div
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12, duration: 0.25 }}
                                className='absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2'
                            >
                                {category && (
                                    <span
                                        style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                                        className='doodle-pill text-xs font-mono font-bold px-2.5 py-1 rounded-full'
                                    >
                                        {category}
                                    </span>
                                )}
                                <span
                                    style={{ backgroundColor: 'var(--nav-bg)', color: 'var(--t1)' }}
                                    className='doodle-pill text-xs font-mono backdrop-blur-md px-2.5 py-1 rounded-full'
                                >
                                    {year}
                                </span>
                            </motion.div>
                        </div>

                        <div className='p-6 sm:p-8'>
                            <motion.h3
                                id='project-detail-title'
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08, duration: 0.25 }}
                                style={{ color: 'var(--t1)' }}
                                className='font-display text-2xl font-bold mb-2 tracking-tight'
                            >
                                {title}
                            </motion.h3>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.12, duration: 0.25 }}
                                className='flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono mb-5'
                                style={{ color: 'var(--t3)' }}
                            >
                                <span>{type}</span>
                                <span aria-hidden>•</span>
                                <span>Duration: {duration}</span>
                            </motion.div>

                            {description && (
                                <motion.p
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15, duration: 0.28 }}
                                    style={{ color: 'var(--t2)' }}
                                    className='text-sm sm:text-base leading-relaxed mb-6'
                                >
                                    {description}
                                </motion.p>
                            )}

                            {highlights.length > 0 && (
                                <div className='mb-6'>
                                    <h4
                                        style={{ color: 'var(--t4)' }}
                                        className='text-xs font-mono uppercase tracking-wider mb-3'
                                    >
                                        Key Highlights
                                    </h4>
                                    <ul className='space-y-2.5'>
                                        {highlights.map((item, idx) => (
                                            <motion.li
                                                key={item}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.18 + idx * 0.05, duration: 0.25 }}
                                                className='flex items-start gap-3'
                                            >
                                                <span
                                                    className='mt-2 w-1.5 h-1.5 rounded-full shrink-0'
                                                    style={{ backgroundColor: 'var(--accent)' }}
                                                />
                                                <span style={{ color: 'var(--t2)' }} className='text-sm leading-relaxed'>
                                                    {item}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {techList.length > 0 && (
                                <div className='mb-7'>
                                    <h4
                                        style={{ color: 'var(--t4)' }}
                                        className='text-xs font-mono uppercase tracking-wider mb-3'
                                    >
                                        Tech Stack
                                    </h4>
                                    <div className='flex flex-wrap gap-2'>
                                        {techList.map((item, idx) => (
                                            <motion.span
                                                key={item}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 320,
                                                    damping: 18,
                                                    delay: 0.22 + idx * 0.03,
                                                }}
                                                whileHover={{ scale: 1.07, rotate: idx % 2 === 0 ? -2 : 2 }}
                                                style={{ color: 'var(--t1)', backgroundColor: 'var(--card)' }}
                                                className='doodle-pill text-xs font-mono px-3 py-1 rounded-full cursor-default'
                                            >
                                                {item}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div style={{ borderColor: 'var(--bd-dim)' }} className='flex flex-wrap items-center justify-end gap-3 pt-5 border-t'>
                                <button
                                    type='button'
                                    onClick={close}
                                    style={{ backgroundColor: 'var(--card)', color: 'var(--t1)' }}
                                    className='doodle-btn text-xs font-semibold px-5 py-2.5 rounded-full'
                                >
                                    Close
                                </button>
                                {liveUrl && (
                                    <a
                                        href={liveUrl}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                                        className='doodle-btn text-xs font-bold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5'
                                    >
                                        Live Demo ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );

    return (
        <>
            <motion.div
                layout
                initial='offscreen'
                whileInView='onscreen'
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: '-50px' }}
                variants={cardVariants}
                custom={index}
                style={{ backgroundColor: 'var(--bg2)' }}
                className='doodle-card group relative overflow-hidden rounded-2xl flex flex-col'
            >
                <div style={{ backgroundColor: 'var(--card)' }} className='relative overflow-hidden h-52'>
                    {img ? (
                        <>
                            <img
                                src={img}
                                alt={title}
                                decoding='async'
                                className='w-full h-full object-cover group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0'
                            />
                            <div className='absolute inset-0 bg-black/40 group-hover:bg-black/0 transition-colors duration-500' />
                        </>
                    ) : (
                        <div
                            style={{
                                backgroundColor: 'var(--card)',
                                backgroundImage: 'radial-gradient(var(--bd) 1px, transparent 1px)',
                                backgroundSize: '16px 16px',
                            }}
                            className='w-full h-full flex flex-col items-center justify-center px-6 text-center group-hover:scale-105 transition-transform duration-500'
                        >
                            <span
                                style={{ color: 'var(--accent)' }}
                                className='text-[11px] font-mono uppercase tracking-widest mb-1.5'
                            >
                                {category || type}
                            </span>
                            <span
                                style={{ color: 'var(--t1)' }}
                                className='text-lg font-bold tracking-tight line-clamp-2'
                            >
                                {title}
                            </span>
                        </div>
                    )}
                    <div className='absolute top-4 right-4'>
                        <span
                            style={{ color: 'var(--t2)', borderColor: 'var(--bd2)', backgroundColor: 'var(--nav-bg)' }}
                            className='text-xs font-mono border backdrop-blur-sm px-2.5 py-1 rounded-full'
                        >
                            {year}
                        </span>
                    </div>
                </div>

                <div className='p-6 flex-1 flex flex-col'>
                    <h3 style={{ color: 'var(--t1)' }} className='font-bold text-xl mb-1'>{title}</h3>
                    <p style={{ color: 'var(--t3)' }} className='text-sm mb-5 line-clamp-2'>{tech}</p>

                    <div style={{ borderColor: 'var(--bd-dim)' }} className='grid grid-cols-2 gap-4 pt-4 border-t mt-auto'>
                        <div>
                            <p style={{ color: 'var(--t4)' }} className='text-xs font-mono mb-1 uppercase tracking-wider'>Type</p>
                            <p style={{ color: 'var(--t2)' }} className='text-sm'>{type}</p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--t4)' }} className='text-xs font-mono mb-1 uppercase tracking-wider'>Duration</p>
                            <p style={{ color: 'var(--t2)' }} className='text-sm'>{duration}</p>
                        </div>
                    </div>

                    <div className='mt-5 flex items-center gap-2.5'>
                        <button
                            type='button'
                            onClick={open}
                            style={{ backgroundColor: 'var(--card)', color: 'var(--t1)' }}
                            className='doodle-btn text-xs font-semibold px-4 py-2 rounded-full'
                        >
                            See Details →
                        </button>
                        {liveUrl && (
                            <a
                                href={liveUrl}
                                target='_blank'
                                rel='noopener noreferrer'
                                style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                                className='doodle-btn text-xs font-bold px-4 py-2 rounded-full inline-flex items-center gap-1.5'
                            >
                                Live Demo ↗
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
            {modal}
        </>
    );
};

export default Projectitem;
