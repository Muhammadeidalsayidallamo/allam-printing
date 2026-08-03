
import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import StaggeredText from './StaggeredText';
import { FaQuoteRight, FaHandshake, FaToolbox, FaHammer, FaHistory, FaCrown } from 'react-icons/fa';
import { FiSettings, FiScissors, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const shadowMap: { [key: string]: string } = {
    'text-amber-500': 'hover:shadow-[0_15px_30px_-10px_rgba(245,158,11,0.15)] hover:border-amber-500/30 group-hover:border-amber-500/20',
    'text-red-500': 'hover:shadow-[0_15px_30px_-10px_rgba(239,68,68,0.15)] hover:border-red-500/30 group-hover:border-red-500/20',
    'text-sky-500': 'hover:shadow-[0_15px_30px_-10px_rgba(14,165,233,0.15)] hover:border-sky-500/30 group-hover:border-sky-500/20',
    'text-emerald-500': 'hover:shadow-[0_15px_30px_-10px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 group-hover:border-emerald-500/20'
};

const hoverLineMap: { [key: string]: string } = {
    'text-amber-500': 'group-hover:bg-amber-500/50',
    'text-red-500': 'group-hover:bg-red-500/50',
    'text-sky-500': 'group-hover:bg-sky-500/50',
    'text-emerald-500': 'group-hover:bg-emerald-500/50'
};

const TimelineNode = ({ 
    icon: Icon, 
    title, 
    text, 
    color, 
    isLast = false 
}: { 
    icon: React.ElementType, 
    title: string, 
    text: string, 
    color: string, 
    isLast?: boolean 
}) => {
    const hoverClass = shadowMap[color] || 'hover:border-zinc-700 hover:bg-zinc-900/40';
    const lineHoverClass = hoverLineMap[color] || 'group-hover:bg-zinc-700';

    return (
        <div className="relative ltr:pl-10 ltr:md:pl-14 rtl:pr-10 rtl:md:pr-14 py-6 group">
            {/* Timeline Line */}
            {!isLast && (
                <div className={`absolute top-14 bottom-0 w-0.5 bg-zinc-800/60 transition-colors duration-500 ltr:left-[1.1rem] rtl:right-[1.1rem] ${lineHoverClass}`}></div>
            )}
            
            {/* Icon Marker */}
            <div className={`absolute top-2 w-10 h-10 rounded-full border-4 border-zinc-950 bg-zinc-900 flex items-center justify-center z-10 transition-all duration-500 group-hover:scale-110 ltr:left-0 rtl:right-0 ${color} shadow-lg shadow-black/60 group-hover:border-zinc-800`}>
                <Icon size={16} />
            </div>

            {/* Content Card */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
                className={`bg-zinc-900/20 backdrop-blur-sm border border-zinc-800/60 p-6 md:p-8 rounded-[1.8rem] transition-all duration-500 hover:bg-zinc-900/40 ${hoverClass}`}
            >
                <h3 className={`text-xl md:text-2xl font-bold mb-3 flex items-center gap-2.5 ${color} brightness-125`}>
                    {title}
                </h3>
                <p className="text-zinc-300 leading-relaxed text-base md:text-lg font-normal">
                    {text}
                </p>
            </motion.div>
        </div>
    );
};

const About: React.FC = () => {
    const { t, language } = useContext(LanguageContext);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const storyImages = [
        '/story1.jpg',
        '/story2.jpg',
        '/story3.jpg'
    ];

    const fallbackImages = [
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop'
    ];

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % storyImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % storyImages.length);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + storyImages.length) % storyImages.length);
    };

    // Dynamic titles for timeline chapters from translations
    const chapters = [
        {
            icon: FaHistory,
            title: t.aboutChapter1Title,
            text: t.aboutStory1,
            color: 'text-amber-500'
        },
        {
            icon: FaHammer,
            title: t.aboutChapter2Title,
            text: t.aboutStory2,
            color: 'text-red-500'
        },
        {
            icon: FiSettings,
            title: t.aboutChapter3Title,
            text: t.aboutStory4,
            color: 'text-sky-500'
        },
        {
            icon: FaHandshake,
            title: t.aboutChapter4Title,
            text: t.aboutStory5,
            color: 'text-emerald-500'
        }
    ];

    const quoteText = t.aboutStory3 ? t.aboutStory3.replace(/"/g, '') : '';

    return (
        <section id="about" className="py-24 md:py-32 relative bg-zinc-950">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-900/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header */}
                <div className="text-center mb-20 md:mb-28">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800 text-sky-400 text-sm font-medium mb-6 backdrop-blur-md"
                    >
                        <FaToolbox size={14} />
                        <span className="uppercase tracking-widest">{t.navAbout}</span>
                    </motion.div>
                    <StaggeredText 
                        text={(t.aboutTitle && t.aboutTitle.includes(':')) ? t.aboutTitle.split(':')[1].trim() : (t.aboutTitle || '')} 
                        as="h2" 
                        className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight max-w-5xl mx-auto" 
                    />
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Sticky Image Column */}
                    <motion.div 
                        className="lg:col-span-5 lg:sticky lg:top-32"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div 
                            className="relative group pb-12"
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                        >
                            {/* Ambient Glow */}
                            <div className="absolute -inset-1 bg-gradient-to-tr from-sky-500/10 to-blue-600/10 rounded-[2.2rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                            
                            {/* Carousel Main Container */}
                            <div className="relative rounded-[2.2rem] overflow-hidden border border-zinc-800/80 shadow-2xl aspect-[4/5] z-10 bg-zinc-950 group/carousel">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={currentImageIndex}
                                        src={storyImages[currentImageIndex]}
                                        alt={`Allam Printing Story ${currentImageIndex + 1}`}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            if (target && fallbackImages[currentImageIndex]) {
                                                target.src = fallbackImages[currentImageIndex];
                                            }
                                        }}
                                        initial={{ opacity: 0, scale: 1.15 }}
                                        animate={{ opacity: 1, scale: 1.05 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                </AnimatePresence>
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent opacity-85 pointer-events-none"></div>
                                
                                {/* Manual Navigation Arrows */}
                                <button
                                    onClick={language === 'ar' ? handleNext : handlePrev}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-zinc-950/50 hover:bg-zinc-950/85 border border-zinc-800 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:scale-105"
                                    aria-label="Previous image"
                                >
                                    <FiChevronLeft size={20} />
                                </button>
                                <button
                                    onClick={language === 'ar' ? handlePrev : handleNext}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-zinc-950/50 hover:bg-zinc-950/85 border border-zinc-800 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:scale-105"
                                    aria-label="Next image"
                                >
                                    <FiChevronRight size={20} />
                                </button>

                                {/* Autoplay Progress Bar */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-900/60 z-20">
                                    <motion.div 
                                        key={currentImageIndex + '_' + isPaused}
                                        initial={{ width: '0%' }}
                                        animate={{ width: isPaused ? '0%' : '100%' }}
                                        transition={{ duration: 5, ease: 'linear' }}
                                        className="h-full bg-sky-500"
                                    />
                                </div>

                                {/* Slider Indicators */}
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                                    {storyImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                                                currentImageIndex === index 
                                                    ? 'bg-sky-500 w-6' 
                                                    : 'bg-white/30 hover:bg-white/60'
                                            }`}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                            
                            {/* Floating Vision Card */}
                            <div className="relative z-20 -mt-16 px-4 md:px-6">
                                <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-800/80 p-6 md:p-8 rounded-[1.8rem] shadow-[0_20px_50px_rgba(0,0,0,0.8)] transform transition-all duration-500 group-hover:-translate-y-1 hover:border-sky-500/25 group-hover:shadow-[0_25px_60px_-10px_rgba(14,165,233,0.15)]">
                                    <div className="flex items-center gap-3 mb-3 text-sky-400">
                                        <FaCrown className="animate-pulse" />
                                        <span className="text-xs font-bold uppercase tracking-widest">{t.aboutVisionTitle}</span>
                                    </div>
                                    <p className="text-zinc-200 font-medium leading-relaxed text-sm md:text-base">
                                        {t.aboutStory7}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Scrollable Story Column */}
                    <div className="lg:col-span-7 pt-4">
                        <div className="relative">
                            
                            <TimelineNode {...chapters[0]} />
                            <TimelineNode {...chapters[1]} />

                            <motion.div 
                                initial={{ opacity: 0, scale: 0.96 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative my-16 p-8 md:p-12 bg-gradient-to-r from-sky-950/20 via-sky-950/5 to-transparent border border-sky-500/10 rounded-[2rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] overflow-hidden group"
                            >
                                {/* Quote Watermark */}
                                <div className="absolute -top-4 ltr:left-6 rtl:right-6 text-[8rem] md:text-[10rem] text-sky-500/5 font-serif select-none pointer-events-none">
                                    ”
                                </div>
                                <div className="relative flex flex-col items-center text-center">
                                    <FaQuoteRight className="text-sky-500/80 text-3xl md:text-4xl mb-6 transform transition-transform duration-500 group-hover:rotate-12" />
                                    <p className={`text-xl md:text-2xl font-bold text-sky-100 leading-relaxed max-w-2xl ${language === 'ar' ? 'font-sans' : ''}`}>
                                        "{quoteText}"
                                    </p>
                                </div>
                            </motion.div>

                            <TimelineNode {...chapters[2]} />
                            <TimelineNode {...chapters[3]} isLast />

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
