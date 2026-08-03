
import React, { useContext, useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaWhatsapp } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

/* ─── Animated Mesh / Aurora background drawn on canvas ─── */
const AuroraBg: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;
        let raf: number;
        let t = 0;

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);

        const orbs = [
            { x: 0.2, y: 0.3, r: 0.45, hue: 210, speed: 0.0007 },  // sky-blue
            { x: 0.8, y: 0.6, r: 0.40, hue: 258, speed: 0.0009 },  // violet
            { x: 0.5, y: 0.85, r: 0.35, hue: 185, speed: 0.0006 },  // teal
            { x: 0.65, y: 0.15, r: 0.30, hue: 290, speed: 0.0011 }, // purple
        ];

        const draw = () => {
            t += 1;
            ctx.clearRect(0, 0, w, h);

            // solid dark base
            ctx.fillStyle = '#06090f';
            ctx.fillRect(0, 0, w, h);

            // aurora blobs
            orbs.forEach((orb, i) => {
                const ox = (Math.sin(t * orb.speed + i * 2.1) * 0.18 + orb.x) * w;
                const oy = (Math.cos(t * orb.speed * 1.3 + i * 1.4) * 0.15 + orb.y) * h;
                const radius = orb.r * Math.min(w, h);
                const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
                grad.addColorStop(0, `hsla(${orb.hue},90%,60%,0.13)`);
                grad.addColorStop(0.5, `hsla(${orb.hue},80%,50%,0.06)`);
                grad.addColorStop(1, `hsla(${orb.hue},70%,40%,0)`);
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, w, h);
            });

            // animated thin grid
            ctx.save();
            ctx.globalAlpha = 0.035;
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 0.5;
            const CELL = 80;
            const COLS = Math.ceil(w / CELL) + 2;
            const ROWS = Math.ceil(h / CELL) + 2;
            for (let c = -1; c <= COLS; c++) {
                ctx.beginPath();
                ctx.moveTo(c * CELL, 0);
                ctx.lineTo(c * CELL, h);
                ctx.stroke();
            }
            for (let r = -1; r <= ROWS; r++) {
                ctx.beginPath();
                ctx.moveTo(0, r * CELL);
                ctx.lineTo(w, r * CELL);
                ctx.stroke();
            }
            ctx.restore();

            // subtle horizontal scan glow at ~30% height
            const scanY = h * 0.32 + Math.sin(t * 0.003) * h * 0.04;
            const scanGrad = ctx.createLinearGradient(0, scanY - 80, 0, scanY + 80);
            scanGrad.addColorStop(0, 'rgba(14,165,233,0)');
            scanGrad.addColorStop(0.5, 'rgba(14,165,233,0.04)');
            scanGrad.addColorStop(1, 'rgba(14,165,233,0)');
            ctx.fillStyle = scanGrad;
            ctx.fillRect(0, scanY - 80, w, 160);

            raf = requestAnimationFrame(draw);
        };

        draw();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: 'block' }}
        />
    );
};

/* ─── Floating CMYK ink-dot particles ─── */
const InkDots: React.FC<{ mouseX: number; mouseY: number }> = ({ mouseX, mouseY }) => {
    const dots = [
        { x: '18%', y: '22%', size: 10, color: 'rgba(34,211,238,0.55)',  glow: 'rgba(34,211,238,0.4)',  px: 55, py: 55, dur: 6 },
        { x: '78%', y: '60%', size: 14, color: 'rgba(232,121,249,0.45)', glow: 'rgba(232,121,249,0.35)', px: -70,py: -50, dur: 8 },
        { x: '35%', y: '75%', size: 9,  color: 'rgba(250,204,21,0.50)',  glow: 'rgba(250,204,21,0.35)', px: 40, py: -40, dur: 7 },
        { x: '62%', y: '18%', size: 12, color: 'rgba(139,92,246,0.50)',  glow: 'rgba(139,92,246,0.4)',  px: -60,py: 60,  dur: 9 },
        { x: '88%', y: '35%', size: 8,  color: 'rgba(52,211,153,0.45)',  glow: 'rgba(52,211,153,0.3)',  px: 45, py: -35, dur: 5.5 },
        { x: '10%', y: '65%', size: 11, color: 'rgba(248,113,113,0.40)', glow: 'rgba(248,113,113,0.3)', px: -50,py: 55,  dur: 7.5 },
    ];

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {dots.map((d, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        left: d.x, top: d.y,
                        width: d.size, height: d.size,
                        background: d.color,
                        boxShadow: `0 0 ${d.size * 3}px ${d.glow}`,
                        x: mouseX * d.px,
                        y: mouseY * d.py,
                    }}
                    animate={{ y: [0, -18, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: d.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                />
            ))}
        </div>
    );
};

/* ─── Main Hero ─── */
const Hero: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);
    const [mouse, setMouse] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        setMouse({
            x: e.clientX / window.innerWidth - 0.5,
            y: e.clientY / window.innerHeight - 0.5,
        });
    };

    const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    };

    const stats = [
        { value: '+50K', label: 'قطعة مطبوعة', color: 'text-sky-400' },
        { value: '100%', label: 'ضمان الجودة', color: 'text-purple-400' },
        { value: '+200', label: 'براند ومصنع', color: 'text-emerald-400' },
        { value: '48h', label: 'تسليم العينات', color: 'text-amber-400' },
    ];

    return (
        <section
            id="home"
            onMouseMove={handleMouseMove}
            className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
        >
            {/* ── Aurora canvas background ── */}
            <AuroraBg />

            {/* ── Vignette edges ── */}
            <div
                className="absolute inset-0 pointer-events-none z-[1]"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 30%, rgba(6,9,15,0.85) 100%)'
                }}
            />
            {/* bottom fade into page */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent z-[1] pointer-events-none" />

            {/* ── Ink dots parallax ── */}
            <div className="absolute inset-0 z-[2] pointer-events-none">
                <InkDots mouseX={mouse.x} mouseY={mouse.y} />
            </div>

            {/* ── Decorative glowing ring (top right) ── */}
            <motion.div
                className="absolute hidden lg:block z-[2] pointer-events-none"
                style={{
                    right: '7%', top: '12%',
                    x: mouse.x * -30, y: mouse.y * -30,
                }}
            >
                <div className="relative w-[340px] h-[340px]">
                    <div className="absolute inset-0 rounded-full border border-sky-500/15 animate-[spin_40s_linear_infinite]" />
                    <div className="absolute inset-4 rounded-full border border-purple-500/10 animate-[spin_28s_linear_infinite_reverse]" />
                    <div className="absolute inset-10 rounded-full border border-cyan-400/08" />
                    {/* center glow */}
                    <div className="absolute inset-[30%] rounded-full bg-sky-500/10 blur-xl" />
                    {/* orbiting dot */}
                    <motion.div
                        className="absolute w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                        style={{ top: '50%', left: '50%', marginTop: -5, marginLeft: 160 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                        // rotate around center
                    />
                </div>
            </motion.div>

            {/* ── Left floating card ── */}
            <motion.div
                className="absolute hidden xl:flex flex-col items-start gap-2 z-[2] pointer-events-none"
                style={{
                    left: '4%', bottom: '22%',
                    x: mouse.x * 20, y: mouse.y * 20,
                }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: mouse.x * 20 }}
                transition={{ duration: 1, delay: 1.2 }}
            >
                <div className="backdrop-blur-xl bg-white/[0.04] border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-400"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <div>
                        <p className="text-white text-xs font-bold">طلب مكتمل ✓</p>
                        <p className="text-zinc-400 text-[10px]">تيشيرت × 500 قطعة</p>
                    </div>
                </div>
            </motion.div>

            {/* ── Main Content ── */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="flex justify-center mb-8"
                    >
                        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-bold tracking-widest"
                            style={{
                                background: 'linear-gradient(135deg, rgba(14,165,233,0.12), rgba(139,92,246,0.08))',
                                borderColor: 'rgba(14,165,233,0.25)',
                                color: '#7dd3fc',
                                boxShadow: '0 0 20px rgba(14,165,233,0.12)',
                            }}>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
                            </span>
                            PREMIUM QUALITY PRINTING · مطبعة علام
                        </div>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black text-white tracking-tight leading-[1.05] mb-7"
                        style={{ textShadow: '0 0 80px rgba(14,165,233,0.15)' }}
                    >
                        {t.heroTitle}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                        className="text-base sm:text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light px-2"
                    >
                        {t.heroSubtitle}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
                    >
                        <a
                            href="#quote"
                            onClick={handleQuoteClick}
                            className="group relative w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white overflow-hidden transition-all active:scale-[0.97]"
                            style={{
                                background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                                boxShadow: '0 0 0 1px rgba(14,165,233,0.3), 0 20px 40px -10px rgba(14,165,233,0.35)',
                            }}
                        >
                            {/* shine sweep */}
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                            <span className="relative flex items-center justify-center gap-2">
                                <FiSend className={`transition-transform duration-300 ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                                {t.heroCtaQuote}
                            </span>
                        </a>

                        <a
                            href="https://wa.me/201012379950"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white transition-all active:scale-[0.97]"
                            style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(16px)',
                                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(52,211,153,0.45)')}
                            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                        >
                            <span className="flex items-center justify-center gap-2">
                                <FaWhatsapp className="text-emerald-400 text-xl" />
                                {t.heroCtaWhatsapp}
                            </span>
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.65 }}
                        className="grid grid-cols-2 md:grid-cols-4 max-w-2xl mx-auto"
                        style={{
                            background: 'rgba(255,255,255,0.025)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            borderRadius: 20,
                            backdropFilter: 'blur(20px)',
                            boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
                        }}
                    >
                        {stats.map((s, i) => (
                            <div
                                key={i}
                                className="py-5 px-3 text-center"
                                style={{
                                    borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                                }}
                            >
                                <p className={`text-2xl md:text-3xl font-black font-mono ${s.color}`}>{s.value}</p>
                                <p className="text-[10px] md:text-xs text-zinc-500 mt-1.5 leading-tight">{s.label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
            >
                <span className="text-[10px] text-zinc-600 tracking-[0.2em] uppercase">Scroll</span>
                <div className="w-5 h-8 border border-zinc-700/60 rounded-full flex justify-center p-1">
                    <motion.div
                        className="w-0.5 h-2 bg-zinc-500 rounded-full"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
