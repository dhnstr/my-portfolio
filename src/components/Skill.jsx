import { motion } from 'motion/react';
import React from 'react';
import skills from './data/skills.json';

const Skill = () => {
    return (
        <div id='skill' className='py-20 px-6'>
            <div className='max-w-6xl mx-auto'>
                <div className='mb-12'>
                    <div
                        style={{ color: 'var(--t1)', backgroundColor: 'var(--bg2)' }}
                        className='doodle-pill inline-flex items-center gap-2 text-xs font-mono px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest'
                    >
                        Stack
                    </div>
                    <h2 style={{ color: 'var(--t1)' }} className='font-display text-4xl sm:text-5xl font-bold mb-3 tracking-tight'>
                        What I Bring to the Table
                    </h2>
                    <p style={{ color: 'var(--t4)' }} className='text-sm'>Technologies and tools I work with daily</p>
                </div>

                <motion.div
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.04 }
                        }
                    }}
                    className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 24 },
                                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 180, damping: 18 } }
                            }}
                            style={{ backgroundColor: 'var(--bg2)' }}
                            className='doodle-card rounded-2xl px-6 py-5 relative overflow-hidden group'
                        >
                            <p style={{ color: 'var(--t1)' }} className='font-display font-bold mb-4 text-base tracking-wide flex items-center justify-between'>
                                <span>{skill.category}</span>
                                <span style={{ color: 'var(--accent)' }} className='text-sm font-normal'>✦</span>
                            </p>
                            <div className='flex flex-wrap gap-2'>
                                {skill.skills.map((s, i) => (
                                    <motion.span
                                        key={i}
                                        whileHover={{ scale: 1.08, rotate: i % 2 === 0 ? -2 : 2 }}
                                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                                        style={{ color: 'var(--t1)', backgroundColor: 'var(--card)' }}
                                        className='doodle-pill text-xs font-mono px-3 py-1 rounded-full cursor-default inline-block'
                                    >
                                        {s}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Skill;
