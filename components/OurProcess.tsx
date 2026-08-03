
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiFileText, FiEdit3, FiPrinter, FiCheckSquare, FiPackage } from 'react-icons/fi';

const stepsMeta = [
    { icon: FiFileText,    accent: '#0ea5e9', glow: 'rgba(14,165,233,0.25)',  num: '01' },
    { icon: FiEdit3,       accent: '#a78bfa', glow: 'rgba(167,139,250,0.25)', num: '02' },
    { icon: FiPrinter,     accent: '#f472b6', glow: 'rgba(244,114,182,0.25)', num: '03' },
    { icon: FiCheckSquare, accent: '#fbbf24', glow: 'rgba(251,191,36,0.25)',  num: '04' },
    { icon: FiPackage,     accent: '#34d399', glow: 'rgba(52,211,153,0.25)',  num: '05' },
];

const OurProcess: React.FC = () => {
    const { t } = useContext(LanguageContext);

    const steps = stepsMeta.map((m, i) => ({
        ...m,
        title: t[`processStep${i + 1}Title` as keyof typeof t] as string,
        desc:  t[`processStep${i + 1}Desc`  as keyof typeof t] as string,
    }));

    return (
        <section id="process" className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden">

            {/* Background gradient */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full blur-[120px]"
                    style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, rgba(139,92,246,0.05) 50%, transparent 80%)' }} />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* ── Header ── */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-[11px] font-black uppercase tracking-[0.3em]"
                        style={{
                            background: 'rgba(167,139,250,0.08)',
                            border: '1px solid rgba(167,139,250,0.2)',
                            color: '#c4b5fd',
                        }}
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse inline-block" />
                        خطوات العمل
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.08 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4"
                    >
                        {t.processTitle}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
                    >
                        {t.processSubtitle}
                    </motion.p>
                </div>

                {/* ── Steps: horizontal scrollable on mobile, grid on desktop ── */}
                <div className="max-w-6xl mx-auto">

                    {/* connector line (desktop only) */}
                    <div className="hidden lg:block relative mb-0">
                        <div className="absolute top-[52px] left-[10%] right-[10%] h-px"
                            style={{ background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.2) 20%, rgba(167,139,250,0.3) 50%, rgba(52,211,153,0.2) 80%, transparent)' }} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4">
                        {steps.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 32 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    whileHover={{ y: -5 }}
                                    className="group relative flex flex-col items-center text-center rounded-2xl p-6 cursor-default"
                                    style={{
                                        background: 'rgba(255,255,255,0.025)',
                                        border: '1px solid rgba(255,255,255,0.06)',
                                        backdropFilter: 'blur(10px)',
                                        transition: 'box-shadow 0.4s, border-color 0.4s, transform 0.3s',
                                    }}
                                    onMouseEnter={e => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.boxShadow = `0 12px 40px ${step.glow}`;
                                        el.style.borderColor = `${step.accent}30`;
                                    }}
                                    onMouseLeave={e => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.boxShadow = 'none';
                                        el.style.borderColor = 'rgba(255,255,255,0.06)';
                                    }}
                                >
                                    {/* top accent line on hover */}
                                    <div
                                        className="absolute top-0 left-6 right-6 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        style={{ background: `linear-gradient(90deg, transparent, ${step.accent}, transparent)` }}
                                    />

                                    {/* step number */}
                                    <div
                                        className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded-full tracking-widest"
                                        style={{
                                            background: `${step.accent}18`,
                                            border: `1px solid ${step.accent}35`,
                                            color: step.accent,
                                        }}
                                    >
                                        {step.num}
                                    </div>

                                    {/* icon */}
                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl mb-5 mt-3 transition-transform duration-400 group-hover:scale-110 shadow-lg"
                                        style={{
                                            background: `${step.accent}15`,
                                            border: `1px solid ${step.accent}28`,
                                            color: step.accent,
                                            boxShadow: `0 4px 20px ${step.glow}`,
                                        }}
                                    >
                                        <Icon />
                                    </div>

                                    {/* title */}
                                    <h3
                                        className="text-sm md:text-base font-bold text-white mb-2 leading-snug transition-colors duration-300"
                                        style={{ '--accent': step.accent } as React.CSSProperties}
                                    >
                                        {step.title}
                                    </h3>

                                    {/* desc */}
                                    <p className="text-zinc-500 text-xs md:text-sm leading-relaxed group-hover:text-zinc-400 transition-colors duration-400">
                                        {step.desc}
                                    </p>

                                    {/* connector arrow (desktop between cards) */}
                                    {i < steps.length - 1 && (
                                        <div
                                            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full items-center justify-center z-10"
                                            style={{
                                                background: 'rgba(255,255,255,0.04)',
                                                border: '1px solid rgba(255,255,255,0.08)',
                                            }}
                                        >
                                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                                <path d="M1 4h6M4 1l3 3-3 3" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* ── CTA strip ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-14 text-center"
                >
                    <a
                        href="#quote"
                        onClick={e => { e.preventDefault(); document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white text-sm transition-all active:scale-95"
                        style={{
                            background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                            boxShadow: '0 0 0 1px rgba(14,165,233,0.25), 0 12px 30px -8px rgba(14,165,233,0.3)',
                        }}
                    >
                        ابدأ طلبك الآن
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M1 7h12M7 1l6 6-6 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default OurProcess;