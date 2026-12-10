import React from 'react';
import { motion } from 'motion/react';

const Educationitem = ({ school, degree, fieldOfStudy, year, highlights, isLast }) => {
    const items = highlights?.length
        ? highlights
        : [`${degree} — ${fieldOfStudy}`];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className='relative pl-16 sm:pl-20 pb-10 sm:pb-12'
        >
            {!isLast && (
                <div
                    style={{ borderColor: 'var(--ink)' }}
                    className='absolute left-[23px] top-12 bottom-0 border-l-2 border-dashed opacity-45'
                />
            )}

            <div className='absolute left-0 top-0 w-12 h-12 flex items-center justify-center pointer-events-none'>
                <span
                    className='w-4 h-4 rounded-full border-2 border-[var(--ink)] shrink-0'
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden
                />
            </div>

            <div
                style={{ backgroundColor: 'var(--bg2)' }}
                className='doodle-card rounded-2xl p-6'
            >
                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4'>
                    <div>
                        <h3 style={{ color: 'var(--t1)' }} className='font-display font-bold text-xl sm:text-2xl leading-tight'>
                            {school}
                        </h3>
                        <p style={{ color: 'var(--t2)' }} className='text-base sm:text-lg font-medium mt-1'>
                            {degree} · {fieldOfStudy}
                        </p>
                    </div>
                    <div className='shrink-0 sm:text-right'>
                        <span
                            style={{ color: 'var(--t1)', backgroundColor: 'var(--card)' }}
                            className='doodle-pill inline-block text-xs sm:text-sm font-mono px-3 py-1 rounded-full'
                        >
                            {year}
                        </span>
                    </div>
                </div>

                <ul className='mt-5 space-y-2.5'>
                    {items.map((item) => (
                        <li key={item} className='flex items-start gap-3'>
                            <span
                                className='mt-[9px] w-1.5 h-1.5 rounded-full shrink-0'
                                style={{ backgroundColor: 'var(--accent)' }}
                            />
                            <p style={{ color: 'var(--t3)' }} className='text-sm sm:text-base leading-relaxed'>
                                {item}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default Educationitem;
