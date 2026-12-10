import { motion } from 'motion/react';
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import profileImage from '../assets/profile.png';
import { DoodleTape, DoodleUnderline } from './DoodleSvg';

function About() {
    return (
        <div id='about' className='py-28 px-6'>
            <div className='max-w-6xl mx-auto'>
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    className='grid md:grid-cols-2 gap-16 items-center'
                >
                    <div>
                        <div
                            style={{ color: 'var(--t1)', backgroundColor: 'var(--bg2)' }}
                            className='doodle-pill inline-flex items-center gap-2 text-xs font-mono px-4 py-1.5 rounded-full mb-7 uppercase tracking-widest'
                        >
                            About
                        </div>

                        <h2
                            style={{ color: 'var(--t1)' }}
                            className='font-display text-4xl sm:text-5xl font-bold mb-6 leading-tight'
                        >
                            Hey there 👋 I&apos;m <span className='relative inline-block'>Dhanu<DoodleUnderline className='absolute -bottom-1 left-0' /></span>, your go-to{' '}
                            <span className='block min-h-[1.3em] mt-1'>
                                <TypeAnimation
                                    sequence={[
                                        'Web Developer', 1200,
                                        'Programmer', 1200,
                                        'Software Engineer', 1200,
                                        'Tech Enthusiast', 1200,
                                        'Code Composer', 1200,
                                        'Code Ninja', 1200,
                                        'Part-time Gamer', 1200,
                                    ]}
                                    wrapper='span'
                                    cursor={true}
                                    repeat={Infinity}
                                    style={{ color: 'var(--t7)', fontWeight: 700, display: 'inline-block' }}
                                />
                            </span>
                        </h2>

                        <p style={{ color: 'var(--t3)' }} className='text-base leading-relaxed mb-4'>
                            I&apos;m a Web Developer with a strong background in both backend and frontend development,
                            graduating with a Bachelor&apos;s degree in Informatics from Telkom University (GPA 3.94).
                            During my studies, I served as a Practicum Assistant and Assistant Lecturer for Operating
                            Systems and Discrete Mathematics—sharpening my problem-solving and communication skills.
                        </p>
                        <p style={{ color: 'var(--t3)' }} className='text-base leading-relaxed mb-4'>
                            Currently, I work at PT. Fajar Mas Murni, developing and maintaining internal web
                            applications with PHP (CodeIgniter), SQL Server, HTML, CSS, and JavaScript. I focus on
                            writing clean, maintainable code, optimizing database queries, and delivering reliable
                            business solutions.
                        </p>
                        <p style={{ color: 'var(--t3)' }} className='text-base leading-relaxed mb-10'>
                            ✨ Always open to collaboration, knowledge sharing, and new challenges in web development.
                        </p>

                        <div className='grid grid-cols-3 gap-4 pt-4'>
                            {[
                                { value: '3.94', label: 'GPA', rotate: '-rotate-2' },
                                { value: 'Tel-U', label: 'Alumni', rotate: 'rotate-1' },
                                { value: 'BKS', label: 'Location', rotate: '-rotate-1' },
                            ].map(({ value, label, rotate }) => (
                                <div
                                    key={label}
                                    style={{ backgroundColor: 'var(--bg2)' }}
                                    className={`doodle-card rounded-xl p-4 text-center ${rotate}`}
                                >
                                    <p style={{ color: 'var(--t1)' }} className='font-display text-2xl sm:text-3xl font-bold'>{value}</p>
                                    <p style={{ color: 'var(--t4)' }} className='font-mono text-[11px] mt-1 uppercase tracking-wider'>{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='relative group max-w-md mx-auto w-full'>
                        <DoodleTape className='absolute -top-3 left-1/2 -translate-x-1/2 z-20' />
                        <div
                            style={{ backgroundColor: 'var(--bg2)' }}
                            className='doodle-card relative rounded-2xl p-3 pb-5 rotate-1 group-hover:rotate-0'
                        >
                            <div className='relative rounded-xl overflow-hidden border border-[var(--ink)]'>
                                <img
                                    src={profileImage}
                                    alt='Dhanu Satrio Darjanto'
                                    loading='lazy'
                                    className='w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500'
                                />
                            </div>
                            <p className='font-hand text-2xl text-[var(--t1)] text-center mt-3'>
                                always learning &amp; shipping ✨
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default About;
