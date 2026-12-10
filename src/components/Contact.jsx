import React, { useState } from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';

const marqueeItems = Array(12).fill(null).flatMap(() => [
    "✦ Let's Build Something Great",
    "✦ Open for Collaboration",
    "✦ Available for Projects",
    "✦ Turning Ideas Into Reality",
    "✦ Let's Create Impact",
    "✦ Ready to Collaborate",
]);

const socialLinks = [
    { href: 'mailto:satriodhanu12@gmail.com', label: 'Email Dhanu', icon: <BiLogoGmail size={18} />, hoverColor: '#EA4335', external: false },
    { href: 'https://www.facebook.com/dhanu.satriod', label: 'Facebook profile', icon: <FaFacebookF size={16} />, hoverColor: '#1877F2', external: true },
    { href: 'https://www.instagram.com/dhnstr_/', label: 'Instagram profile', icon: <FaInstagram size={16} />, hoverColor: '#E04A83', external: true },
    { href: 'https://www.linkedin.com/in/dhnstr/', label: 'LinkedIn profile', icon: <FaLinkedin size={16} />, hoverColor: '#0A66C2', external: true },
    { href: 'https://github.com/dhnstr', label: 'GitHub profile', icon: <FaGithub size={16} />, hoverColor: '#A371F7', external: true },
];

const inputClass =
    'w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors';

const FORM_ENDPOINT = 'https://getform.io/f/2e6ac70e-d6d0-47f1-8581-0ab3516f9174';

const Contact = () => {
    const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' },
            });

            if (response.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
                setErrorMessage('Failed to send message. Please try again or email directly.');
            }
        } catch {
            setStatus('error');
            setErrorMessage('Network error. Please check your connection or email directly.');
        }
    };

    return (
        <div id='contact'>
            <div
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--bg2)' }}
                className='overflow-hidden border-y-2 py-4'
            >
                <div className='flex whitespace-nowrap animate-marquee'>
                    {marqueeItems.map((text, i) => (
                        <span
                            key={i}
                            style={{ color: 'var(--t1)' }}
                            className='font-display text-xl sm:text-2xl font-bold mx-10 tracking-tight'
                        >
                            {text}
                        </span>
                    ))}
                </div>
            </div>

            <div className='py-28 px-6'>
                <div className='max-w-6xl mx-auto'>
                    <div className='grid md:grid-cols-2 gap-14 items-start'>
                        <div>
                            <div
                                style={{ color: 'var(--t1)', backgroundColor: 'var(--bg2)' }}
                                className='doodle-pill inline-flex items-center gap-2 text-xs font-mono px-4 py-1.5 rounded-full mb-7 uppercase tracking-widest'
                            >
                                Contact
                            </div>
                            <h2
                                style={{ color: 'var(--t1)' }}
                                className='font-display text-4xl sm:text-5xl font-bold mb-5 tracking-tight leading-tight'
                            >
                                Start Working<br />Together
                            </h2>
                            <p style={{ color: 'var(--t5)' }} className='text-base mb-3'>Just email me at</p>
                            <a
                                href='mailto:satriodhanu12@gmail.com'
                                style={{ color: 'var(--t1)' }}
                                className='text-lg font-medium hover:text-[var(--t3)] transition-colors underline underline-offset-4'
                            >
                                satriodhanu12@gmail.com
                            </a>

                            <div className='flex items-center gap-3 mt-10'>
                                {socialLinks.map(({ href, label, icon, hoverColor, external }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        aria-label={label}
                                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        style={{
                                            color: 'var(--t5)',
                                            borderColor: 'var(--bd)',
                                            '--social-hover-color': hoverColor,
                                        }}
                                        className='social-glow p-3 border rounded-full transition-all duration-300'
                                    >
                                        {icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <form
                            action={FORM_ENDPOINT}
                            method='POST'
                            encType='multipart/form-data'
                            onSubmit={handleSubmit}
                            style={{ backgroundColor: 'var(--bg2)' }}
                            className='doodle-card rounded-2xl p-6 sm:p-8 space-y-4'
                        >
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                {[
                                    { id: 'contact-name', label: 'Name', name: 'name', type: 'text', placeholder: 'Your name', required: true },
                                    { id: 'contact-phone', label: 'Phone', name: 'phone', type: 'tel', placeholder: '+62...', required: false },
                                ].map(({ id, label, name, type, placeholder, required }) => (
                                    <div key={name}>
                                        <label
                                            htmlFor={id}
                                            style={{ color: 'var(--t4)' }}
                                            className='text-xs font-mono uppercase tracking-wider block mb-2'
                                        >
                                            {label}{required ? ' *' : ''}
                                        </label>
                                        <input
                                            id={id}
                                            type={type}
                                            name={name}
                                            required={required}
                                            placeholder={placeholder}
                                            style={{
                                                backgroundColor: 'var(--bg2)',
                                                borderColor: 'var(--bd)',
                                                color: 'var(--t1)',
                                            }}
                                            className={`${inputClass} border focus:border-[var(--bd2)]`}
                                        />
                                    </div>
                                ))}
                            </div>

                            {[
                                { id: 'contact-email', label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com', required: true },
                                { id: 'contact-subject', label: 'Subject', name: 'subject', type: 'text', placeholder: 'What is this about?', required: false },
                            ].map(({ id, label, name, type, placeholder, required }) => (
                                <div key={name}>
                                    <label
                                        htmlFor={id}
                                        style={{ color: 'var(--t4)' }}
                                        className='text-xs font-mono uppercase tracking-wider block mb-2'
                                    >
                                        {label}{required ? ' *' : ''}
                                    </label>
                                    <input
                                        id={id}
                                        type={type}
                                        name={name}
                                        required={required}
                                        placeholder={placeholder}
                                        style={{
                                            backgroundColor: 'var(--bg2)',
                                            borderColor: 'var(--bd)',
                                            color: 'var(--t1)',
                                        }}
                                        className={`${inputClass} border focus:border-[var(--bd2)]`}
                                    />
                                </div>
                            ))}

                            <div>
                                <label
                                    htmlFor='contact-message'
                                    style={{ color: 'var(--t4)' }}
                                    className='text-xs font-mono uppercase tracking-wider block mb-2'
                                >
                                    Message *
                                </label>
                                <textarea
                                    id='contact-message'
                                    name='message'
                                    rows={5}
                                    required
                                    placeholder='Tell me about your project...'
                                    style={{
                                        backgroundColor: 'var(--bg2)',
                                        borderColor: 'var(--bd)',
                                        color: 'var(--t1)',
                                    }}
                                    className={`${inputClass} border focus:border-[var(--bd2)] resize-none`}
                                />
                            </div>

                            {status === 'success' && (
                                <p
                                    role='status'
                                    style={{ borderColor: 'var(--bd)', backgroundColor: 'var(--bg2)', color: 'var(--t1)' }}
                                    className='text-sm px-4 py-3 rounded-xl border'
                                >
                                    Thanks for reaching out! Your message has been sent.
                                </p>
                            )}

                            {status === 'error' && (
                                <p
                                    role='alert'
                                    className='text-sm px-4 py-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-400'
                                >
                                    {errorMessage}
                                </p>
                            )}

                            <button
                                type='submit'
                                disabled={status === 'submitting'}
                                style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                                className='doodle-btn w-full font-bold py-3.5 rounded-xl text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {status === 'submitting' ? 'Sending...' : 'Send Message ↗'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
