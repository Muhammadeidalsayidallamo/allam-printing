import React, { useState, useEffect, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { quotes as allQuotes } from '../data/quotes';
import Tilt3DCard from './Tilt3DCard';
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaRandom, FaCopy, FaCheck, FaPause, FaPlay, FaStar } from 'react-icons/fa';

type QuoteCategory = 'all' | 'wisdom' | 'workshop';

const Quotes: React.FC = () => {
    const { language, dir } = useContext(LanguageContext);
    const [category, setCategory] = useState<QuoteCategory>('all');
    const [index, setIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [copied, setCopied] = useState(false);

    // Filter quotes based on selected category
    const filteredQuotes = useMemo(() => {
        if (category === 'workshop') {
            return allQuotes.filter(q => q.id <= 50 || q.id >= 120);
        }
        if (category === 'wisdom') {
            return allQuotes.filter(q => q.id > 50 && q.id < 120);
        }
        return allQuotes;
    }, [category]);

    useEffect(() => {
        setIndex(0);
    }, [category]);

    useEffect(() => {
        if (isPaused || filteredQuotes.length === 0) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % filteredQuotes.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [isPaused, filteredQuotes.length]);

    const handleNext = () => {
        if (!filteredQuotes.length) return;
        setIndex((prev) => (prev + 1) % filteredQuotes.length);
    };

    const handlePrev = () => {
        if (!filteredQuotes.length) return;
        setIndex((prev) => (prev - 1 + filteredQuotes.length) % filteredQuotes.length);
    };

    const handleRandom = () => {
        if (!filteredQuotes.length) return;
        let randomIndex = Math.floor(Math.random() * filteredQuotes.length);
        if (randomIndex === index && filteredQuotes.length > 1) {
            randomIndex = (randomIndex + 1) % filteredQuotes.length;
        }
        setIndex(randomIndex);
    };

    const currentQuote = filteredQuotes[index] || allQuotes[0];
    const textKey = language === 'ar' ? 'ar' : 'en';
    const fullText = currentQuote[textKey];
    
    // Split author and text logic
    const splitPattern = /[–-]/;
    const parts = fullText.split(splitPattern);
    let quoteText = parts[0].trim();
    let author = "";
    
    if (parts.length > 1) {
        author = parts[parts.length - 1].trim();
        if (parts.length > 2) {
            quoteText = parts.slice(0, parts.length - 1).join('–').trim();
        }
    }

    const handleCopy = () => {
        const textToCopy = `"${quoteText}" – ${author}`;
        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <section className="py-24 relative overflow-hidden bg-zinc-950 border-t border-zinc-900 text-zinc-100">
            {/* Background Ambient Glows */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-sky-600/10 via-indigo-600/10 to-emerald-600/10 blur-[130px] rounded-full"></div>
                <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-5xl mx-auto">
                    {/* Header Controls & Filter Pills */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-bold text-sky-400 backdrop-blur-md">
                            <FaStar className="animate-pulse text-amber-400" />
                            <span>{language === 'ar' ? 'اقتباسات ملهمة للنجاح والجودة' : 'Inspirational Quotes on Success & Quality'}</span>
                        </div>

                        {/* Category Filter Pills */}
                        <div className="flex items-center gap-1.5 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800/80 backdrop-blur-md">
                            <button
                                onClick={() => setCategory('all')}
                                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    category === 'all' ? 'bg-sky-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
                                }`}
                            >
                                {language === 'ar' ? 'الكل' : 'All'} ({allQuotes.length})
                            </button>

                            <button
                                onClick={() => setCategory('workshop')}
                                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    category === 'workshop' ? 'bg-sky-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
                                }`}
                            >
                                {language === 'ar' ? 'روح الورشة والحرفة' : 'Workshop Spirit'}
                            </button>

                            <button
                                onClick={() => setCategory('wisdom')}
                                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    category === 'wisdom' ? 'bg-sky-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
                                }`}
                            >
                                {language === 'ar' ? 'حكم وأقوال عالمية' : 'Global Wisdom'}
                            </button>
                        </div>
                    </div>

                    {/* 3D Glass Quote Showcase */}
                    <Tilt3DCard maxTilt={8} glowColor="rgba(56, 189, 248, 0.15)">
                        <div 
                            className="relative min-h-[380px] md:min-h-[420px] flex items-center justify-center p-6 sm:p-12 rounded-3xl bg-zinc-900/80 border border-zinc-800/90 shadow-2xl backdrop-blur-xl overflow-hidden group"
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                        >
                            {/* Watermark Quote Mark */}
                            <div className="absolute top-4 left-6 text-zinc-800/40 text-[10rem] md:text-[14rem] leading-none font-serif select-none pointer-events-none">
                                &ldquo;
                            </div>

                            {/* Content Container */}
                            <div className="relative z-10 w-full max-w-3xl text-center px-4">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentQuote.id}
                                        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                        exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                    >
                                        <FaQuoteLeft className="text-sky-500/40 text-3xl mx-auto mb-6 block" />
                                        
                                        <h3 className={`text-2xl sm:text-3xl md:text-4xl font-black text-white leading-relaxed tracking-tight mb-8 ${language === 'ar' ? 'font-sans' : 'font-serif'}`}>
                                            "{quoteText}"
                                        </h3>
                                        
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-sky-500 to-transparent mb-3"></div>
                                            <p className="text-base sm:text-lg text-sky-400 font-extrabold tracking-wider uppercase">
                                                {author}
                                            </p>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Bottom Actions Bar inside Card */}
                            <div className="absolute bottom-4 inset-x-6 flex items-center justify-between z-30">
                                {/* Random Quote Button */}
                                <button
                                    onClick={handleRandom}
                                    className="px-3.5 py-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700/50 text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-2 backdrop-blur-md transition-all active:scale-95"
                                    title={language === 'ar' ? 'اقتباس عشوائي' : 'Random Quote'}
                                >
                                    <FaRandom className="text-sky-400" />
                                    <span>{language === 'ar' ? 'عشوائي' : 'Random'}</span>
                                </button>

                                {/* Copy Button */}
                                <button
                                    onClick={handleCopy}
                                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 backdrop-blur-md transition-all active:scale-95 ${
                                        copied
                                            ? 'bg-emerald-600/90 border-emerald-500 text-white'
                                            : 'bg-zinc-800/80 hover:bg-zinc-700/80 border-zinc-700/50 text-zinc-300 hover:text-white'
                                    }`}
                                    title={language === 'ar' ? 'نسخ الاقتباس' : 'Copy Quote'}
                                >
                                    {copied ? <FaCheck className="text-white" /> : <FaCopy className="text-sky-400" />}
                                    <span>{copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ' : 'Copy')}</span>
                                </button>
                            </div>

                            {/* Navigation Arrows */}
                            <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between items-center pointer-events-none z-30">
                                <button 
                                    onClick={handlePrev}
                                    className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all backdrop-blur-md shadow-xl active:scale-95"
                                    aria-label="Previous Quote"
                                >
                                    {dir === 'rtl' ? <FaChevronRight size={18} /> : <FaChevronLeft size={18} />}
                                </button>

                                <button 
                                    onClick={handleNext}
                                    className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all backdrop-blur-md shadow-xl active:scale-95"
                                    aria-label="Next Quote"
                                >
                                    {dir === 'rtl' ? <FaChevronLeft size={18} /> : <FaChevronRight size={18} />}
                                </button>
                            </div>
                        </div>
                    </Tilt3DCard>

                    {/* Progress Bar & Auto-play Pause Toggle */}
                    <div className="mt-8 flex items-center justify-between max-w-sm mx-auto px-4">
                        <button
                            onClick={() => setIsPaused(!isPaused)}
                            className="text-xs font-bold text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
                        >
                            {isPaused ? <FaPlay size={10} className="text-sky-400" /> : <FaPause size={10} className="text-sky-400" />}
                            <span>{isPaused ? (language === 'ar' ? 'تشغيل' : 'Play') : (language === 'ar' ? 'إيقاف مؤقت' : 'Pause')}</span>
                        </button>

                        <div className="w-48 h-1.5 bg-zinc-900 rounded-full overflow-hidden relative border border-zinc-800/50">
                            {!isPaused && (
                                <motion.div 
                                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-500 to-emerald-400"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 8, ease: "linear" }}
                                    key={currentQuote.id}
                                />
                            )}
                            {isPaused && (
                                <div className="absolute inset-y-0 left-0 bg-sky-500 w-full opacity-40"></div>
                            )}
                        </div>

                        <span className="text-xs font-extrabold text-zinc-500">
                            {index + 1} / {filteredQuotes.length}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Quotes;
