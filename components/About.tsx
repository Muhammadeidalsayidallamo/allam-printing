
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import StaggeredText from './StaggeredText';
import { FaQuoteRight, FaHandshake, FaToolbox, FaHammer, FaHistory, FaCrown } from 'react-icons/fa';
import { FiSettings, FiScissors } from 'react-icons/fi';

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
}) => (
    <div className="relative ltr:pl-10 ltr:md:pl-14 rtl:pr-10 rtl:md:pr-14 py-4 group">
        {/* Timeline Line */}
        {!isLast && (
            <div className="absolute top-14 bottom-0 w-0.5 bg-zinc-800 group-hover:bg-zinc-700 transition-colors duration-500 ltr:left-[1.1rem] rtl:right-[1.1rem]"></div>
        )}
        
        {/* Icon Marker */}
        <div className={`absolute top-0 w-10 h-10 rounded-full border-4 border-zinc-950 bg-zinc-900 flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-110 ltr:left-0 rtl:right-0 ${color} shadow-lg shadow-black/50`}>
            <Icon size={16} />
        </div>

        {/* Content Card */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="bg-zinc-900/40 border border-zinc-800/50 p-6 rounded-2xl hover:bg-zinc-900/60 transition-colors"
        >
            <h3 className={`text-xl font-bold mb-3 flex items-center gap-2 ${color} brightness-125`}>
                {title}
            </h3>
            <p className="text-zinc-200 leading-loose text-lg md:text-xl font-normal">
                {text}
            </p>
        </motion.div>
    </div>
);

const About: React.FC = () => {
    const { t, language } = useContext(LanguageContext);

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
                        <div className="relative group pb-12">
                            <div className="absolute -inset-1 bg-gradient-to-tr from-sky-500/20 to-blue-600/20 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                            
                            <div className="relative rounded-[2rem] overflow-hidden border border-zinc-800 shadow-2xl aspect-[4/5] z-10">
                                <img
                                    src="https://wsrv.nl/?url=i.pinimg.com/736x/fb/ff/bc/fbffbc7c0be4df6257ea82cc7c236782.jpg&w=800&q=85&output=webp"
                                    alt="Founder of Allam Printing"
                                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-60"></div>
                            </div>
                            
                            {/* Floating Vision Card */}
                            <div className="relative z-20 -mt-16 px-4 md:px-6">
                                <div className="bg-zinc-900/95 backdrop-blur-xl border border-zinc-700/50 p-6 rounded-2xl shadow-2xl transform transition-transform duration-500 group-hover:-translate-y-1">
                                    <div className="flex items-center gap-3 mb-3 text-sky-400">
                                        <FaCrown />
                                        <span className="text-xs font-bold uppercase tracking-widest">{t.aboutVisionTitle}</span>
                                    </div>
                                    <p className="text-white font-medium leading-relaxed text-sm md:text-base">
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
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative my-12 py-10 px-6 bg-gradient-to-r from-sky-900/20 to-transparent border-y border-sky-500/10 rounded-3xl"
                            >
                                <div className="relative flex flex-col items-center text-center">
                                    <FaQuoteRight className="text-sky-500 text-3xl mb-6 opacity-80" />
                                    <p className={`text-xl md:text-2xl font-bold text-white leading-relaxed ${language === 'ar' ? 'font-sans' : ''}`}>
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
