
import React, { useContext, memo } from 'react';
import { motion, Variants } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaAward, FaClock, FaGem, FaHeadset, FaHandshake, FaArrowRight, FaCheckCircle, FaStar } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

const features = [
  { 
    icon: <FaAward />, 
    key: 'whyQuality', 
    colSpan: 'md:col-span-2 lg:col-span-2',
    bgGradient: 'from-sky-500/10 via-sky-500/5 to-transparent',
    accentColor: 'text-sky-400',
    iconBg: 'bg-sky-500/10',
    delay: 0
  },
  { 
    icon: <FaClock />, 
    key: 'whyCommitment', 
    colSpan: 'md:col-span-1 lg:col-span-1',
    bgGradient: 'from-amber-500/10 via-amber-500/5 to-transparent',
    accentColor: 'text-amber-400',
    iconBg: 'bg-amber-500/10',
    delay: 0.1
  },
  { 
    icon: <FaGem />, 
    key: 'whyMaterials', 
    colSpan: 'md:col-span-1 lg:col-span-1',
    bgGradient: 'from-emerald-500/10 via-emerald-500/5 to-transparent',
    accentColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10',
    delay: 0.2
  },
  { 
    icon: <FaHeadset />, 
    key: 'whySupport', 
    colSpan: 'md:col-span-1 lg:col-span-2',
    bgGradient: 'from-purple-500/10 via-purple-500/5 to-transparent',
    accentColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
    delay: 0.3
  },
  { 
    icon: <FaHandshake />, 
    key: 'whyPricing', 
    colSpan: 'md:col-span-2 lg:col-span-3',
    bgGradient: 'from-zinc-500/5 via-zinc-500/2 to-transparent',
    accentColor: 'text-zinc-100',
    iconBg: 'bg-zinc-800/50',
    delay: 0.4
  },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        transition: { type: 'spring', stiffness: 100, damping: 20 } 
    },
};

const FeatureCard: React.FC<{ feature: any }> = memo(({ feature }) => {
    const { t, dir } = useContext(LanguageContext);

    return (
        <motion.div 
            variants={itemVariants} 
            whileHover={{ y: -6 }}
            className={`group relative ${feature.colSpan} min-h-[250px] md:min-h-[280px] rounded-[2.5rem] border border-zinc-800/60 bg-zinc-900/30 backdrop-blur-3xl overflow-hidden transition-all duration-500 hover:border-zinc-700/50 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]`}
        >
            {/* Ambient Background Accent */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
            
            {/* Animated Glow Spot */}
            <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_60%)] from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-3xl pointer-events-none"></div>

            <div className="relative p-7 md:p-10 h-full flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                    <motion.div 
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: feature.delay }}
                        className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${feature.iconBg} border border-white/5 flex items-center justify-center text-2xl md:text-3xl ${feature.accentColor} shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                    >
                        {feature.icon}
                    </motion.div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 rtl:-translate-x-2 group-hover:translate-x-0">
                        <div className={`p-2.5 rounded-full border border-zinc-800 text-zinc-600 bg-zinc-950/50`}>
                            <FaArrowRight className={`${dir === 'rtl' ? 'rotate-180' : ''}`} size={12} />
                        </div>
                    </div>
                </div>
                
                <div className="mt-6 md:mt-10">
                    <div className="flex items-center gap-2 mb-3 md:mb-4">
                        <h3 className="text-xl md:text-3xl font-black text-white tracking-tight leading-tight group-hover:text-white transition-colors">
                            {t[`${feature.key}Title` as keyof typeof t]}
                        </h3>
                        {feature.key === 'whyQuality' && <FaStar className="text-amber-500 animate-pulse hidden sm:block" size={14} />}
                    </div>
                    <p className="text-zinc-400 text-sm md:text-lg leading-relaxed font-light group-hover:text-zinc-200 transition-colors duration-500">
                        {t[`${feature.key}Desc` as keyof typeof t]}
                    </p>
                </div>
            </div>
        </motion.div>
    );
});

const WhyChooseUs: React.FC = () => {
    const { t } = useContext(LanguageContext);

    return (
        <section id="why-us" className="py-24 md:py-40 relative bg-zinc-950 overflow-hidden">
            {/* Master Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-5%] left-[-5%] w-[700px] h-[700px] bg-sky-900/10 rounded-full blur-[120px] opacity-40"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[700px] h-[700px] bg-indigo-900/10 rounded-full blur-[120px] opacity-30"></div>
                <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
                 <div className="max-w-4xl mx-auto text-center mb-24 md:mb-36">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-zinc-900/80 border border-white/5 text-sky-400 text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-10 shadow-2xl backdrop-blur-md"
                    >
                        <FaCheckCircle className="text-sky-500" />
                        {t.whyTitle}
                    </motion.div>
                    <StaggeredText text={t.whyTitle} as="h2" className="text-4xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.05] mb-10" />
                    <p className="text-lg md:text-2xl text-zinc-500 font-light leading-relaxed max-w-3xl mx-auto">
                        {t.whySubtitle}
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto"
                >
                    {features.map((feature) => (
                        <FeatureCard key={feature.key} feature={feature} />
                    ))}
                </motion.div>

                 {/* High-End Conclusion Banner */}
                 <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-32 md:mt-48 max-w-5xl mx-auto group"
                >
                    <div className="relative rounded-[3.5rem] p-px bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                        <div className="bg-zinc-950/80 backdrop-blur-3xl rounded-[3.4rem] px-8 py-20 md:py-28 text-center relative overflow-hidden">
                            {/* Internal glowing elements */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-sky-500/5 blur-[120px] pointer-events-none"></div>
                            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-sky-500/10 blur-[80px] opacity-50"></div>
                            
                            <motion.div
                                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="inline-block mb-12"
                            >
                                <div className="w-20 h-20 md:w-24 md:h-24 rounded-[2.5rem] bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sky-500 shadow-[0_20px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/5">
                                    <FaStar size={34} className="drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
                                </div>
                            </motion.div>

                            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 tracking-tighter relative z-10 leading-[1.1]">
                                {t.whyConclusionTitle}
                            </h3>
                            <p className="text-lg md:text-2xl text-zinc-400 relative z-10 font-light max-w-3xl mx-auto leading-relaxed px-4">
                                {t.whyConclusionText}
                            </p>
                            
                            <div className="mt-16 flex justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-1000">
                                <div className="h-px w-32 md:w-48 bg-gradient-to-r from-transparent via-sky-500 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
