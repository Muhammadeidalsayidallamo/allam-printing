import React, { useContext } from 'react';
import { motion, Variants } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiFileText, FiEdit3, FiPrinter, FiCheckSquare, FiPackage } from 'react-icons/fi';
import StaggeredText from './StaggeredText';

const OurProcess: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);

    const steps = [
        { icon: <FiFileText />, titleKey: 'processStep1Title', descKey: 'processStep1Desc', color: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20' },
        { icon: <FiEdit3 />, titleKey: 'processStep2Title', descKey: 'processStep2Desc', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
        { icon: <FiPrinter />, titleKey: 'processStep3Title', descKey: 'processStep3Desc', color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
        { icon: <FiCheckSquare />, titleKey: 'processStep4Title', descKey: 'processStep4Desc', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
        { icon: <FiPackage />, titleKey: 'processStep5Title', descKey: 'processStep5Desc', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    ];

    return (
        <section id="process" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Ambient Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[800px] bg-gradient-to-b from-sky-900/10 via-purple-900/10 to-zinc-900/10 blur-[100px] pointer-events-none rounded-full"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                        {t.processTitle}
                    </div>
                    <StaggeredText text={t.processTitle} as="h2" className="text-4xl md:text-6xl font-extrabold text-white tracking-tight" />
                    <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">{t.processSubtitle}</p>
                </div>
                
                <div className="relative max-w-5xl mx-auto">
                    {/* The Central Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-800 md:-translate-x-1/2"></div>
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-purple-500 to-emerald-500 md:-translate-x-1/2 opacity-30"></div>

                    {steps.map((step, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div 
                                key={index} 
                                className={`relative flex flex-col md:flex-row items-center mb-20 last:mb-0 ${isEven ? 'md:flex-row-reverse' : ''}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                {/* Spacer for desktop layout */}
                                <div className="flex-1 hidden md:block"></div>

                                {/* Central Node */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-zinc-950 border-4 border-zinc-900 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] group">
                                    <motion.div 
                                        className={`w-4 h-4 rounded-full ${step.bg.replace('/10', '')} shadow-[0_0_10px_currentColor] text-white`}
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (index * 0.1), type: 'spring' }}
                                    ></motion.div>
                                </div>

                                {/* Content Card */}
                                <div className={`flex-1 pl-20 md:pl-0 w-full ${isEven ? 'md:pr-16 rtl:md:pr-0 rtl:md:pl-16' : 'md:pl-16 rtl:md:pl-0 rtl:md:pr-16'}`}>
                                    <div className="group relative bg-zinc-900/60 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl hover:bg-zinc-900 transition-colors duration-300 hover:border-zinc-700/80 overflow-hidden">
                                        
                                        {/* Large Watermark Number */}
                                        <div className="absolute -right-4 -bottom-8 text-[8rem] font-bold text-zinc-800/30 opacity-20 select-none pointer-events-none font-serif rtl:left-0 rtl:right-auto rtl:-scale-x-100">
                                            {index + 1}
                                        </div>

                                        <div className="relative z-10">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 ${step.bg} ${step.color} ${step.border} border shadow-sm`}>
                                                {step.icon}
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                                                {t[step.titleKey as keyof typeof t]}
                                            </h3>
                                            <p className="text-zinc-400 leading-relaxed text-sm md:text-base font-medium">
                                                {t[step.descKey as keyof typeof t]}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default OurProcess;