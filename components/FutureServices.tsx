
import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiLoader, FiArrowRight } from 'react-icons/fi';
import { FaRocket } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

// Helper for optimized images
const optimize = (url: string, width: number, quality = 85) => `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${width}&q=${quality}&output=webp`;

const ImageShowcase = ({ img1, img2, alt }: { img1: string, img2: string, alt: string }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden mb-6 group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => setIsHovered(!isHovered)} // Tap to toggle on mobile
        >
            {/* Base Image */}
            <motion.img 
                src={optimize(img1, 600)} 
                alt={alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                initial={{ opacity: 1 }}
            />
            
            {/* Hover Image (Fade In) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full"
            >
                <img 
                    src={optimize(img2, 600)} 
                    alt={`${alt} Detail`}
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            {/* Interactive Hint */}
            <div className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4 bg-black/50 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                <FiArrowRight className="rtl:rotate-180" />
            </div>
        </div>
    );
};

const FutureServices: React.FC = () => {
    const { t } = useContext(LanguageContext);

    return (
        <section className="py-24 md:py-32 pt-40 md:pt-48 bg-zinc-950 relative overflow-hidden min-h-screen flex flex-col justify-center">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-900/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-sky-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <FaRocket />
                        {t.navFutureServices}
                    </div>
                    <StaggeredText text={t.futureTitle} as="h1" className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6" />
                    <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">{t.futureSubtitle}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    
                    {/* Sublimation Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative group bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 hover:border-purple-500/50 rounded-[2rem] p-6 md:p-8 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-900/20"
                    >
                        <div className="absolute top-6 left-6 z-20 bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-2 shadow-lg backdrop-blur-md">
                            <FiLoader className="animate-spin-slow" />
                            {t.comingSoon}
                        </div>
                        
                        <ImageShowcase 
                            img1="i.pinimg.com/1200x/cf/ff/0f/cfff0f036a25ac2dbcaf06d760f61d48.jpg"
                            img2="i.pinimg.com/736x/24/5d/5b/245d5b6a28bc3c5ec5a2193b581f3bb5.jpg"
                            alt="Sublimation Printing"
                        />

                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">{t.sublimationTitle}</h3>
                        <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{t.sublimationDesc}</p>
                    </motion.div>

                    {/* Embroidery Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="relative group bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 hover:border-emerald-500/50 rounded-[2rem] p-6 md:p-8 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-900/20"
                    >
                        <div className="absolute top-6 left-6 z-20 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-2 shadow-lg backdrop-blur-md">
                            <FiLoader className="animate-spin-slow" />
                            {t.comingSoon}
                        </div>

                        <ImageShowcase 
                            img1="i.pinimg.com/736x/5a/fd/cc/5afdccc6fd70a598a159f9ebd25de73a.jpg"
                            img2="i.pinimg.com/736x/a5/2c/ff/a52cff2a82ed3413bd3ac5b57b49e21e.jpg"
                            alt="Electronic Embroidery"
                        />

                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">{t.embroideryTitle}</h3>
                        <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{t.embroideryDesc}</p>
                    </motion.div>

                    {/* Sewing & Manufacturing Card (NEW) */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="relative group bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 hover:border-sky-500/50 rounded-[2rem] p-6 md:p-8 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-sky-900/20"
                    >
                        <div className="absolute top-6 left-6 z-20 bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-2 shadow-lg backdrop-blur-md">
                            <FiLoader className="animate-spin-slow" />
                            {t.comingSoon}
                        </div>

                        <ImageShowcase 
                            img1="i.pinimg.com/736x/7d/4e/76/7d4e761f1675acb54d324b11e3c6376c.jpg"
                            img2="i.pinimg.com/1200x/76/23/d8/7623d8b8ca6285f25fc59e9971049db2.jpg"
                            alt="Sewing & Manufacturing"
                        />

                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-400 transition-colors">{t.sewingTitle}</h3>
                        <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{t.sewingDesc}</p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default FutureServices;
