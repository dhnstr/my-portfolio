import React from 'react';
import { motion } from 'motion/react';

const Workitem = ({ company, role, duration, highlights, logo, isLast }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className='relative pl-16 sm:pl-20 pb-10 sm:pb-12'
        >
            {!isLast && (
                <div
                    style={{ borderColor: 'var(--ink)' }}
                    className='absolute left-[23px] top-12 bottom-0 border-l-2 border-dashed opacity-45'
                />
            )}

            <div
                style={{ backgroundColor: '#f5f5f5', borderColor: 'var(--ink)' }}
                className='doodle-pill absolute left-0 top-0 w-12 h-12 rounded-xl flex items-center justify-center p-2.5'
            >
                <img src={logo} alt={`${company} logo`} loading='lazy' className='w-full h-full object-contain' />
            </div>

            <div
                style={{ backgroundColor: 'var(--bg2)' }}
                className='doodle-card rounded-2xl p-6'
            >
                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4'>
                    <div>
                        <h3 style={{ color: 'var(--t1)' }} className='font-display font-bold text-xl sm:text-2xl leading-tight'>
                            {company}
                        </h3>
                        <p style={{ color: 'var(--t2)' }} className='text-base sm:text-lg font-medium mt-1'>
                            {role}
                        </p>
                    </div>
                    <div className='shrink-0 sm:text-right'>
                        <span
                            style={{ color: 'var(--t1)', backgroundColor: 'var(--card)' }}
                            className='doodle-pill inline-block text-xs sm:text-sm font-mono px-3 py-1 rounded-full'
                        >
                            {duration}
                        </span>
                    </div>
                </div>

                <ul className='mt-5 space-y-2.5'>
                    {highlights.map((item) => (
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

export default Workitem;
