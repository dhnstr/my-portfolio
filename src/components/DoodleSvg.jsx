import React from 'react';
import { motion } from 'motion/react';

export const DoodleUnderline = ({ className = '', color = 'var(--accent)', delay = 0.2 }) => (
    <motion.svg
        viewBox='0 0 260 18'
        fill='none'
        className={`w-full h-3.5 overflow-visible ${className}`}
        aria-hidden='true'
    >
        <motion.path
            d='M 3 12 Q 68 3, 130 10 T 257 8'
            stroke={color}
            strokeWidth='4'
            strokeLinecap='round'
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
        />
    </motion.svg>
);

export const DoodleArrow = ({ className = '', color = 'var(--accent)' }) => (
    <motion.svg
        viewBox='0 0 72 48'
        fill='none'
        className={className}
        aria-hidden='true'
    >
        <motion.path
            d='M 6 8 C 24 6, 44 14, 54 36'
            stroke={color}
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeDasharray='4 3'
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        />
        <motion.path
            d='M 44 34 L 55 38 L 60 26'
            stroke={color}
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 1.0, ease: 'easeOut' }}
        />
    </motion.svg>
);

export const DoodleSparkle = ({ className = '', color = 'var(--accent-2)', size = 24 }) => (
    <motion.svg
        width={size}
        height={size}
        viewBox='0 0 32 32'
        fill='none'
        className={className}
        aria-hidden='true'
    >
        <motion.path
            d='M16 2 L18.8 13.2 L30 16 L18.8 18.8 L16 30 L13.2 18.8 L2 16 L13.2 13.2 Z'
            stroke={color}
            strokeWidth='2'
            strokeLinejoin='round'
            fill={color}
            fillOpacity='0.2'
            initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        />
    </motion.svg>
);

export const DoodleTape = ({ className = '' }) => (
    <div
        className={`w-24 h-6 rounded-sm rotate-[-4deg] border border-[var(--ink)]/30 bg-[var(--accent-2)]/70 backdrop-blur-[1px] shadow-sm pointer-events-none ${className}`}
        aria-hidden='true'
    />
);
