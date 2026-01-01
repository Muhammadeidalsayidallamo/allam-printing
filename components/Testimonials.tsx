
import React, { useState, useContext, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { testimonials as allTestimonials } from '../data/testimonials';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar, FaQuoteRight } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

const Testimonials: React.FC = () => {
    const { t, language } = useContext(LanguageContext);
    const [[index, direction], setIndex] = useState([0, 0]);
    const [isPaused, setIsPaused] = useState(false);
    const [progress, setProgress] = useState(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const DURATION = 6000; // 6 seconds for realistic reading time

    // Auto-scroll logic
    useEffect(() => {
        if (isPaused) {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
            return;
        }

        const startTime = Date.now();
        setProgress(0);

        progressIntervalRef.current = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const newProgress = Math.min((elapsed / DURATION) * 100, 100);
            setProgress(newProgress);
        }, 50);

        timeoutRef.current = setTimeout(() => {
            paginate(1);
        }, DURATION);

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        };
    }, [index, isPaused]);

    const paginate = (newDirection: number) => {
        let newIndex = index + newDirection;
        if (newIndex < 0) {
            newIndex = allTestimonials.length - 1;
        } else if (newIndex >= allTestimonials.length) {
            newIndex = 0;
        }
        setIndex([newIndex, newDirection]);
        setProgress(0);
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0,
            scale: 0.95,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0,
            scale: 0.95,
        }),
    };

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<FaStar key={i} className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md" />);
            } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
                stars.push(<FaStarHalfAlt key={i} className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md" />);
            } else {
                stars.push(<FaRegStar key={i} className="text-zinc-700 w-4 h-4 sm:w-5 sm:h-5" />);
            }
        }
        return stars;
    };

    return (
        <section className="py-24 md:py-32 section-bg-alt relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <StaggeredText text={t.testimonialsTitle} as="h2" className="text-4xl md:text-5xl font-extrabold text-white" />
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent mx-auto mt-6"></div>
                </div>

                <div 
                    className="relative max-w-4xl mx-auto min-h-[400px] flex items-center justify-center"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Navigation Buttons - Enhanced for Mobile */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); paginate(-1); }} 
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-700/50 backdrop-blur-md shadow-lg active:scale-95 md:-translate-x-12"
                        aria-label="Previous testimonial"
                    >
                        <FiChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); paginate(1); }} 
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-700/50 backdrop-blur-md shadow-lg active:scale-95 md:translate-x-12"
                        aria-label="Next testimonial"
                    >
                        <FiChevronRight className="w-6 h-6" />
                    </button>
                    
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.4 },
                                scale: { duration: 0.4 }
                            }}
                            className="w-full"
                        >
                            <div className="relative bg-zinc-900/80 backdrop-blur-md border border-zinc-800 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden">
                                {/* Decorative Quote Icon */}
                                <div className="absolute top-4 right-8 text-zinc-800/50">
                                    <FaQuoteRight size={80} />
                                </div>

                                <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-0">
                                    {/* Stars */}
                                    <div className="flex gap-1.5 mb-8 bg-zinc-950/80 px-6 py-2.5 rounded-full border border-zinc-800/50 shadow-inner">
                                        {renderStars(allTestimonials[index].rating)}
                                    </div>
                                    
                                    {/* Quote */}
                                    <p className="text-xl md:text-2xl font-medium leading-relaxed text-zinc-100 mb-10 w-full max-w-3xl font-serif italic">
                                        "{allTestimonials[index].quote[language]}"
                                    </p>
                                    
                                    {/* Author Info */}
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-1 bg-sky-500 rounded-full mb-4"></div>
                                        <h4 className="font-bold text-white text-xl tracking-wide">{allTestimonials[index].author[language]}</h4>
                                        <p className="text-sm text-sky-400 font-semibold mt-1 uppercase tracking-wider">{allTestimonials[index].role[language]}</p>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="absolute bottom-0 left-0 h-1 bg-zinc-800 w-full">
                                    <motion.div 
                                        className="h-full bg-sky-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.1, ease: "linear" }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                {/* Controls Hint */}
                <div className="flex items-center justify-center gap-4 mt-8 opacity-60">
                    <button 
                        onClick={() => setIsPaused(!isPaused)}
                        className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-widest"
                    >
                        {isPaused ? <FiPlay size={12}/> : <FiPause size={12}/>}
                        <span>{isPaused ? t.btnPlay : t.btnPause}</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
