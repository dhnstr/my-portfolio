import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import logoBlack from '../assets/logo-black.png';
import logoWhite from '../assets/logo-white.png';

const Footer = ({ theme }) => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--bg2)' }} className='border-t-2'>
            <div className='max-w-6xl mx-auto px-6 py-8 flex items-center justify-between'>
                <div>
                    <img
                        src={theme === 'dark' ? logoWhite : logoBlack}
                        alt='Logo'
                        className='w-10 h-10 object-contain transition-opacity duration-300'
                    />
                    <p style={{ color: 'var(--t3)' }} className='text-xs mt-1.5 font-mono'>
                        Made with too much coffee ☕ • {new Date().getFullYear()}
                    </p>
                </div>

                <button
                    onClick={scrollToTop}
                    style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                    className='doodle-btn p-2.5 rounded-full'
                    aria-label='Scroll to top'
                >
                    <FiArrowUp size={16} />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
