
import React, { useContext, memo } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaAward, FaClock, FaGem, FaHeadset, FaHandshake } from 'react-icons/fa';

/* ── Data ── */
const features = [
    {
        icon: FaAward,
        key: 'whyQuality',
        accent: '#0ea5e9',   // sky
        glow: 'rgba(14,165,233,0.18)',
        tag: '# 1 خدمة',
    },
    {
        icon: FaClock,
        key: 'whyCommitment',
        accent: '#f59e0b',   // amber
        glow: 'rgba(245,158,11,0.18)',
        tag: 'سرعة التسليم',
    },
    {
        icon: FaGem,
        key: 'whyMaterials',
        accent: '#10b981',   // emerald
        glow: 'rgba(16,185,129,0.18)',
        tag: 'خامات فاخرة',
    },
    {
        icon: FaHeadset,
        key: 'whySupport',
        accent: '#a78bfa',   // violet
        glow: 'rgba(167,139,250,0.18)',
        tag: 'دعم 24/7',
    },
    {
        icon: FaHandshake,
        key: 'whyPricing',
        accent: '#fb923c',   // orange
        glow: 'rgba(251,146,60,0.18)',
        tag: 'أسعار تنافسية',
    },
];

/* ── Single card ── */
const FeatureCard: React.FC<{ f: typeof features[0]; index: number }> = memo(({ f, index }) => {
    const { t } = useContext(LanguageContext);
    const Icon = f.icon;
    const title = t[`${f.key}Title` as keyof typeof t] as string;
    const desc  = t[`${f.key}Desc`  as keyof typeof t] as string;

    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="group relative rounded-2xl overflow-hidden cursor-default"
            style={{
                background: 'rgba(255,255,255,0.027)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
                transition: 'box-shadow 0.4s, border-color 0.4s',
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${f.glow}, 0 0 0 1px ${f.accent}33`;
                (e.currentTarget as HTMLElement).style.borderColor = `${f.accent}33`;
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
            }}
        >
            {/* top accent line */}
            <div
                className="absolute top-0 left-4 right-4 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${f.accent}, transparent)` }}
            />

            <div className="p-6">
                {/* icon + tag row */}
                <div className="flex items-center justify-between mb-5">
                    <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shadow-lg transition-transform duration-400 group-hover:scale-110"
                        style={{
                            background: `${f.accent}18`,
                            border: `1px solid ${f.accent}30`,
                            color: f.accent,
                        }}
                    >
                        <Icon />
                    </div>
                    <span
                        className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                        style={{
                            background: `${f.accent}12`,
                            color: f.accent,
                            border: `1px solid ${f.accent}25`,
                        }}
                    >
                        {f.tag}
                    </span>
                </div>

                {/* text */}
                <h3 className="text-base font-bold text-white mb-2 leading-snug">{title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors duration-400">{desc}</p>
            </div>
        </motion.div>
    );
});

/* ── Section ── */
const WhyChooseUs: React.FC = () => {
    const { t } = useContext(LanguageContext);

    return (
        <section id="why-us" className="py-20 md:py-28 relative bg-zinc-950 overflow-hidden">

            {/* subtle ambient blob */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-sky-900/8 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">

                {/* ── Section header ── */}
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-[11px] font-black uppercase tracking-[0.3em]"
                        style={{
                            background: 'rgba(14,165,233,0.08)',
                            border: '1px solid rgba(14,165,233,0.2)',
                            color: '#7dd3fc',
                        }}
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse inline-block" />
                        ليه تختارنا؟
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.08 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5"
                    >
                        {t.whyTitle}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-zinc-500 text-base md:text-lg leading-relaxed"
                    >
                        {t.whySubtitle}
                    </motion.p>
                </div>

                {/* ── Cards grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                    {features.map((f, i) => (
                        <FeatureCard key={f.key} f={f} index={i} />
                    ))}
                </div>

                {/* ── Bottom banner ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-14 max-w-3xl mx-auto text-center rounded-2xl overflow-hidden relative"
                    style={{
                        background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(139,92,246,0.08) 100%)',
                        border: '1px solid rgba(14,165,233,0.15)',
                        padding: '2.5rem 2rem',
                    }}
                >
                    {/* glow behind */}
                    <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent pointer-events-none" />

                    <div className="relative z-10">
                        <p className="text-2xl md:text-3xl font-black text-white mb-3 leading-snug">
                            {t.whyConclusionTitle}
                        </p>
                        <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
                            {t.whyConclusionText}
                        </p>
                        {/* divider */}
                        <div className="mt-6 flex justify-center">
                            <div className="h-px w-24 bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
