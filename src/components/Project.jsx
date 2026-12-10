import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Projectitem from './Projectitem';
import web1 from '../assets/web-lingkar-budaya.jpeg';
import web3 from '../assets/web-portfolio.png';
import web4 from '../assets/web-genetic-algorithm.jpeg';
import web5 from '../assets/web-prospectsys.png';
import web6 from '../assets/web-event-management-login.jpg';
import web7 from '../assets/web-media-asset.png';
import web8 from '../assets/web-dashboard-marketing.png';
import web9 from '../assets/web-phe-services.png';
import web10 from '../assets/web-helpdesk-ticketing.png';
import web11 from '../assets/web-restaurant-astro.jpeg';
import webEps from '../assets/web-eps.jpeg';
import webWaCrm from '../assets/web-whatsapp-crm.jpg';
import webKatalog from '../assets/web-katalog.jpg';
import projectsData from './data/projects.json';
import { DoodleUnderline } from './DoodleSvg';

const projectImages = {
    web1,
    web3,
    web4,
    web5,
    web6,
    web7,
    web8,
    web9,
    web10,
    web11,
    webEps,
    webWaCrm,
    webKatalog,
};

const Project = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const projects = useMemo(
        () =>
            projectsData.map((project) => ({
                ...project,
                img: project.imageKey ? projectImages[project.imageKey] || null : null,
            })),
        []
    );

    const filters = useMemo(() => {
        const counts = projects.reduce((acc, project) => {
            acc[project.category] = (acc[project.category] || 0) + 1;
            return acc;
        }, {});
        return [
            { label: 'All', count: projects.length },
            ...Object.entries(counts).map(([label, count]) => ({ label, count })),
        ];
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') return projects;
        return projects.filter((project) => project.category === activeFilter);
    }, [activeFilter, projects]);

    return (
        <div id='project' className='py-28 px-6'>
            <div className='max-w-6xl mx-auto'>
                <div className='mb-12'>
                    <div
                        style={{ color: 'var(--t1)', backgroundColor: 'var(--bg2)' }}
                        className='doodle-pill inline-flex items-center gap-2 text-xs font-mono px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest'
                    >
                        Projects
                    </div>
                    <h2
                        style={{ color: 'var(--t1)' }}
                        className='font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 tracking-tight leading-tight'
                    >
                        <span className='relative inline-block'>
                            Project Showcase
                            <DoodleUnderline className='absolute -bottom-1 left-0' />
                        </span>
                    </h2>
                    <p style={{ color: 'var(--t3)' }} className='text-base max-w-2xl leading-relaxed'>
                        These are some of the projects I&apos;ve poured my time and effort into. Each one tells a different story, all sharing the same goal: building reliable, efficient, and meaningful software.
                    </p>
                </div>

                <div className='flex flex-wrap gap-3 mb-10'>
                    {filters.map(({ label, count }) => {
                        const isActive = activeFilter === label;
                        return (
                            <button
                                key={label}
                                type='button'
                                onClick={() => setActiveFilter(label)}
                                style={
                                    isActive
                                        ? { backgroundColor: 'var(--accent)', color: '#111111' }
                                        : { backgroundColor: 'var(--bg2)', color: 'var(--t2)' }
                                }
                                className='doodle-pill px-4 py-2 rounded-full text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 inline-flex items-center gap-2'
                            >
                                <span>{label}</span>
                                <span className='text-xs font-mono opacity-75'>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className='grid sm:grid-cols-2 gap-6'>
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((p, i) => (
                            <Projectitem key={p.title} index={i} {...p} />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Project;
