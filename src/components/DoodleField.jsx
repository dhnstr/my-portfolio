import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const DOODLE_ITEMS = [
    { id: 'code', label: '</>', top: '8%', left: '4%', rotate: -10, color: 'var(--accent)' },
    { id: 'braces', label: '{ }', top: '14%', right: '5%', rotate: 12, color: 'var(--accent-3)' },
    { id: 'bolt', label: '⚡', top: '44%', left: '2%', rotate: -6, color: 'var(--accent-2)' },
    { id: 'star', label: '★', bottom: '18%', left: '8%', rotate: 15, color: 'var(--accent-2)' },
    { id: 'coffee', label: '☕', bottom: '10%', right: '6%', rotate: -8, color: 'var(--accent)' },
    { id: 'spark', label: '✦', top: '62%', right: '3%', rotate: 18, color: 'var(--accent-3)' },
    { id: 'tilde', label: '~/', bottom: '6%', left: '42%', rotate: -5, color: 'var(--t2)' },
];

const ForceDoodle = ({ item, mousePos }) => {
    const itemRef = useRef(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const x = useSpring(rawX, { stiffness: 180, damping: 16, mass: 0.7 });
    const y = useSpring(rawY, { stiffness: 180, damping: 16, mass: 0.7 });

    useEffect(() => {
        const radius = 155;
        const maxPush = 48;

        const updateForce = () => {
            const el = itemRef.current;
            if (!el) return;
            const { clientX, clientY } = mousePos.current;
            if (clientX === null || clientY === null) {
                rawX.set(0);
                rawY.set(0);
                return;
            }
            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = cx - clientX;
            const dy = cy - clientY;
            const dist = Math.hypot(dx, dy);

            if (dist > 0 && dist < radius) {
                const strength = (1 - dist / radius) * maxPush;
                rawX.set((dx / dist) * strength);
                rawY.set((dy / dist) * strength);
            } else {
                rawX.set(0);
                rawY.set(0);
            }
        };

        const interval = setInterval(updateForce, 24);
        return () => clearInterval(interval);
    }, [mousePos, rawX, rawY]);

    const positionStyle = {
        top: item.top,
        bottom: item.bottom,
        left: item.left,
        right: item.right,
    };

    return (
        <div
            ref={itemRef}
            style={positionStyle}
            className='hidden md:block absolute z-20 pointer-events-auto'
        >
            <motion.div
                style={{ x, y, rotate: item.rotate, borderColor: 'var(--ink)', backgroundColor: 'var(--bg2)', color: item.color }}
                drag
                dragSnapToOrigin
                dragElastic={0.45}
                whileHover={{ scale: 1.18, rotate: item.rotate + 10 }}
                whileTap={{ scale: 0.92, cursor: 'grabbing' }}
                animate={{
                    y: [0, -6, 0],
                }}
                transition={{
                    y: { duration: 3.2 + (item.id.length % 3) * 0.6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className='doodle-pill cursor-grab select-none px-3 py-1.5 rounded-xl font-mono text-sm font-bold flex items-center justify-center'
                title='Drag or push me!'
            >
                {item.label}
            </motion.div>
        </div>
    );
};

const DoodleField = ({ containerRef }) => {
    const mousePos = useRef({ clientX: null, clientY: null });

    useEffect(() => {
        const container = containerRef?.current;
        if (!container) return undefined;

        const onMove = (e) => {
            mousePos.current = { clientX: e.clientX, clientY: e.clientY };
        };
        const onLeave = () => {
            mousePos.current = { clientX: null, clientY: null };
        };

        container.addEventListener('mousemove', onMove);
        container.addEventListener('mouseleave', onLeave);
        return () => {
            container.removeEventListener('mousemove', onMove);
            container.removeEventListener('mouseleave', onLeave);
        };
    }, [containerRef]);

    return (
        <div className='absolute inset-0 overflow-hidden pointer-events-none' aria-hidden='true'>
            {DOODLE_ITEMS.map((item) => (
                <ForceDoodle key={item.id} item={item} mousePos={mousePos} />
            ))}
        </div>
    );
};

export default DoodleField;
