import React, { useEffect, useRef } from 'react';

const SHAPES = ['star', 'squiggle', 'code', 'braces', 'bolt', 'circle', 'triangle', 'cross'];

function drawShape(ctx, shape, size, color) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (shape) {
        case 'star': {
            ctx.beginPath();
            const spikes = 4;
            for (let i = 0; i < spikes * 2; i++) {
                const r = i % 2 === 0 ? size : size * 0.36;
                const angle = (i * Math.PI) / spikes;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
            break;
        }
        case 'squiggle': {
            ctx.beginPath();
            ctx.moveTo(-size, 0);
            ctx.quadraticCurveTo(-size * 0.5, -size * 0.65, 0, 0);
            ctx.quadraticCurveTo(size * 0.5, size * 0.65, size, 0);
            ctx.stroke();
            break;
        }
        case 'code': {
            ctx.font = `700 ${Math.round(size * 1.15)}px "JetBrains Mono", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('</>', 0, 0);
            break;
        }
        case 'braces': {
            ctx.font = `700 ${Math.round(size * 1.15)}px "JetBrains Mono", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('{ }', 0, 0);
            break;
        }
        case 'bolt': {
            ctx.beginPath();
            ctx.moveTo(size * 0.15, -size);
            ctx.lineTo(-size * 0.45, size * 0.05);
            ctx.lineTo(size * 0.05, size * 0.05);
            ctx.lineTo(-size * 0.15, size);
            ctx.lineTo(size * 0.45, -size * 0.05);
            ctx.lineTo(-size * 0.05, -size * 0.05);
            ctx.closePath();
            ctx.stroke();
            break;
        }
        case 'circle': {
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.68, 0, Math.PI * 1.82);
            ctx.stroke();
            break;
        }
        case 'triangle': {
            ctx.beginPath();
            ctx.moveTo(0, -size * 0.8);
            ctx.lineTo(size * 0.75, size * 0.6);
            ctx.lineTo(-size * 0.75, size * 0.6);
            ctx.closePath();
            ctx.stroke();
            break;
        }
        case 'cross': {
            const s = size * 0.55;
            ctx.beginPath();
            ctx.moveTo(-s, -s);
            ctx.lineTo(s, s);
            ctx.moveTo(s, -s);
            ctx.lineTo(-s, s);
            ctx.stroke();
            break;
        }
        default:
            break;
    }
}

const DoodleForceCanvas = ({ theme }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        const styles = getComputedStyle(document.documentElement);
        const palette = [
            styles.getPropertyValue('--accent').trim() || '#93c5fd',
            styles.getPropertyValue('--accent-2').trim() || '#bae6fd',
            styles.getPropertyValue('--accent-3').trim() || '#a5f3fc',
            styles.getPropertyValue('--ink').trim() || '#f4f1ea',
        ];

        let width = window.innerWidth;
        let height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const count = width < 768 ? 14 : 22;
        const particles = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.75,
            vy: (Math.random() - 0.5) * 0.75,
            baseVx: (Math.random() - 0.5) * 0.55,
            baseVy: (Math.random() - 0.5) * 0.55,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.015,
            size: 11 + Math.random() * 10,
            shape: SHAPES[i % SHAPES.length],
            color: palette[i % palette.length],
            alpha: 0.22 + Math.random() * 0.22,
        }));

        const mouse = { x: -9999, y: -9999, active: false };
        const shockwaves = [];

        const onMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.active = true;
        };

        const onMouseLeave = () => {
            mouse.active = false;
        };

        const onClick = (e) => {
            shockwaves.push({
                x: e.clientX,
                y: e.clientY,
                radius: 8,
                maxRadius: 210,
                alpha: 0.65,
                color: palette[0],
            });
            // Instant impulse on nearby particles
            for (const p of particles) {
                const dx = p.x - e.clientX;
                const dy = p.y - e.clientY;
                const dist = Math.hypot(dx, dy);
                if (dist > 1 && dist < 240) {
                    const force = ((240 - dist) / 240) * 9.5;
                    p.vx += (dx / dist) * force;
                    p.vy += (dy / dist) * force;
                    p.vRot += (Math.random() - 0.5) * 0.14;
                }
            }
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('click', onClick);

        let rafId = 0;
        const repelRadius = 175;

        const tick = () => {
            ctx.clearRect(0, 0, width, height);

            // Update & draw shockwaves
            for (let i = shockwaves.length - 1; i >= 0; i--) {
                const sw = shockwaves[i];
                sw.radius += 8;
                sw.alpha *= 0.92;
                if (sw.radius >= sw.maxRadius || sw.alpha <= 0.03) {
                    shockwaves.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.globalAlpha = sw.alpha;
                ctx.strokeStyle = sw.color;
                ctx.lineWidth = 2;
                ctx.setLineDash([6, 6]);
                ctx.beginPath();
                ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // Update & draw particles
            for (const p of particles) {
                if (mouse.active) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist > 1 && dist < repelRadius) {
                        const strength = ((repelRadius - dist) / repelRadius) * 1.15;
                        p.vx += (dx / dist) * strength;
                        p.vy += (dy / dist) * strength;

                        // Sketchy dashed tether line to cursor
                        ctx.save();
                        ctx.globalAlpha = ((repelRadius - dist) / repelRadius) * 0.25;
                        ctx.strokeStyle = p.color;
                        ctx.lineWidth = 1.25;
                        ctx.setLineDash([4, 5]);
                        ctx.beginPath();
                        ctx.moveTo(mouse.x, mouse.y);
                        ctx.lineTo(p.x, p.y);
                        ctx.stroke();
                        ctx.restore();
                    }
                }

                // Gentle drift restoration + damping
                p.vx = p.vx * 0.96 + p.baseVx * 0.04;
                p.vy = p.vy * 0.96 + p.baseVy * 0.04;
                p.vRot *= 0.985;
                if (Math.abs(p.vRot) < 0.004) {
                    p.vRot += (Math.random() - 0.5) * 0.001;
                }

                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.vRot;

                // Wrap around screen edges
                const pad = 40;
                if (p.x < -pad) p.x = width + pad;
                if (p.x > width + pad) p.x = -pad;
                if (p.y < -pad) p.y = height + pad;
                if (p.y > height + pad) p.y = -pad;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.globalAlpha = p.alpha;
                drawShape(ctx, p.shape, p.size, p.color);
                ctx.restore();
            }

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseleave', onMouseLeave);
            window.removeEventListener('click', onClick);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            className='fixed inset-0 pointer-events-none z-0'
            aria-hidden='true'
        />
    );
};

export default DoodleForceCanvas;
