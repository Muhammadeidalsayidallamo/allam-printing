
import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { quotes as allQuotes } from '../data/quotes';
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Quotes: React.FC = () => {
    const { language, dir } = useContext(LanguageContext);
    const [index, setIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Filter: Keep only famous and influential quotes (IDs > 50)
    const famousQuotes = allQuotes.filter(q => q.id > 50);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % famousQuotes.length);
        }, 8000); // 8 seconds per quote
        return () => clearInterval(interval);
    }, [isPaused, famousQuotes.length]);

    const handleNext = () => {
        setIndex((prev) => (prev + 1) % famousQuotes.length);
    };

    const handlePrev = () => {
        setIndex((prev) => (prev - 1 + famousQuotes.length) % famousQuotes.length);
    };

    const currentQuote = famousQuotes[index];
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

    return (
        <section className="py-24 relative overflow-hidden bg-zinc-950 border-t border-zinc-900">
            {/* Elegant Background Patterns */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-[128px]"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[128px]"></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div 
                        className="relative min-h-[400px] flex items-center justify-center"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Massive Watermark Quote Mark */}
                        <div className="absolute top-0 left-4 md:left-10 text-zinc-900/50 text-[10rem] md:text-[16rem] leading-none font-serif select-none pointer-events-none transform -translate-y-1/4">
                            &ldquo;
                        </div>

                        {/* Content Container */}
                        <div className="relative z-10 w-full md:w-3/4 text-center px-4">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <div className="mb-8">
                                        <FaQuoteLeft className="text-sky-500/50 text-2xl md:text-3xl mx-auto mb-6 block md:hidden" />
                                        <h3 className={`text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-relaxed md:leading-tight tracking-tight ${language === 'ar' ? 'font-sans' : 'font-serif'}`}>
                                            "{quoteText}"
                                        </h3>
                                    </div>
                                    
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-sky-500 to-transparent mb-4"></div>
                                        <p className="text-lg md:text-xl text-zinc-400 font-medium tracking-wider uppercase">
                                            {author}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Controls - Fixed Stacking Context */}
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between items-center px-2 md:px-0 pointer-events-none z-30">
                            <button 
                                onClick={handlePrev}
                                className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/50 hover:border-sky-500/50 text-zinc-500 hover:text-white transition-all duration-300 backdrop-blur-sm group shadow-lg active:scale-95"
                                aria-label="Previous Quote"
                            >
                                {dir === 'rtl' ? <FaChevronRight size={20} /> : <FaChevronLeft size={20} />}
                            </button>
                            <button 
                                onClick={handleNext}
                                className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/50 hover:border-sky-500/50 text-zinc-500 hover:text-white transition-all duration-300 backdrop-blur-sm group shadow-lg active:scale-95"
                                aria-label="Next Quote"
                            >
                                {dir === 'rtl' ? <FaChevronLeft size={20} /> : <FaChevronRight size={20} />}
                            </button>
                        </div>
                    </div>
                    
                    {/* Minimalist Progress Bar */}
                    <div className="mt-12 flex justify-center items-center gap-4">
                        <div className="w-full max-w-xs h-1 bg-zinc-900 rounded-full overflow-hidden relative">
                            {!isPaused && (
                                <motion.div 
                                    className="absolute inset-y-0 left-0 bg-sky-500"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 8, ease: "linear" }}
                                    key={index} // Reset animation on index change
                                />
                            )}
                             {/* Static indicator for pause state */}
                             {isPaused && (
                                <div className="absolute inset-y-0 left-0 bg-sky-500 w-full opacity-30"></div>
                             )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Quotes;
