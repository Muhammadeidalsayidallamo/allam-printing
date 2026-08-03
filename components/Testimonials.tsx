import React, { useState, useContext, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { testimonials as allTestimonials } from '../data/testimonials';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, FiCheckCircle, FiGrid, FiSliders, FiStar, FiUserCheck } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar, FaQuoteRight } from 'react-icons/fa';
import StaggeredText from './StaggeredText';
import Tilt3DCard from './Tilt3DCard';

const Testimonials: React.FC = () => {
    const { t, language } = useContext(LanguageContext);
    const [[index, direction], setIndex] = useState([0, 0]);
    const [isPaused, setIsPaused] = useState(false);
    const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
    const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
    const [progress, setProgress] = useState(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const DURATION = 7000; // 7 seconds per testimonial

    // Filter testimonials by role if needed
    const filteredTestimonials = useMemo(() => {
        if (selectedRoleFilter === 'all') return allTestimonials;
        return allTestimonials.filter(item => {
            const role = (item.role[language] || item.role['ar'] || '').toLowerCase();
            return role.includes(selectedRoleFilter.toLowerCase());
        });
    }, [selectedRoleFilter, language]);

    useEffect(() => {
        setIndex([0, 0]);
    }, [selectedRoleFilter]);

    // Auto-scroll logic for carousel mode
    useEffect(() => {
        if (isPaused || viewMode !== 'carousel' || filteredTestimonials.length === 0) {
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
    }, [index, isPaused, viewMode, filteredTestimonials.length]);

    const paginate = (newDirection: number) => {
        if (filteredTestimonials.length === 0) return;
        let newIndex = index + newDirection;
        if (newIndex < 0) {
            newIndex = filteredTestimonials.length - 1;
        } else if (newIndex >= filteredTestimonials.length) {
            newIndex = 0;
        }
        setIndex([newIndex, newDirection]);
        setProgress(0);
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 60 : -60,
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
            x: direction < 0 ? 60 : -60,
            opacity: 0,
            scale: 0.95,
        }),
    };

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<FaStar key={i} className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md" />);
            } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
                stars.push(<FaStarHalfAlt key={i} className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md" />);
            } else {
                stars.push(<FaRegStar key={i} className="text-zinc-700 w-4 h-4 sm:w-5 sm:h-5" />);
            }
        }
        return stars;
    };

    const currentTestimonial = filteredTestimonials[index] || allTestimonials[0];

    return (
        <section id="testimonials" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden text-zinc-100 border-t border-zinc-900">
            {/* Background Lighting Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[140px]"></div>
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header & Overall Rating Banner */}
                <div className="flex flex-col items-center text-center mb-14">
                    {/* Trust Rating Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-extrabold mb-6 shadow-lg shadow-amber-950/30 backdrop-blur-md">
                        <div className="flex items-center text-amber-400 gap-0.5">
                            <FaStar size={13} />
                            <FaStar size={13} />
                            <FaStar size={13} />
                            <FaStar size={13} />
                            <FaStar size={13} />
                        </div>
                        <span>5.0 / 5.0 ({allTestimonials.length}+ تقييم موثق)</span>
                    </div>

                    <StaggeredText text={t.testimonialsTitle || 'كلام عملاءنا'} as="h2" className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4" />
                    
                    <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-medium">
                        {language === 'ar' 
                            ? 'آراء حقيقية من شركاء النجاح وأصحاب البراندات والمصانع الذين وضعوا ثقتهم في مطبعة علام.'
                            : 'Real stories and reviews from brand owners and factory partners who trust Allam Printing.'}
                    </p>

                    {/* View Controls: Carousel / Grid Switcher */}
                    <div className="mt-8 flex items-center gap-3 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800 backdrop-blur-md">
                        <button
                            onClick={() => setViewMode('carousel')}
                            className={`px-5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                                viewMode === 'carousel' ? 'bg-sky-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
                            }`}
                        >
                            <FiSliders size={14} />
                            <span>{language === 'ar' ? 'عرض السلايدر 3D' : '3D Slider'}</span>
                        </button>

                        <button
                            onClick={() => setViewMode('grid')}
                            className={`px-5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                                viewMode === 'grid' ? 'bg-sky-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
                            }`}
                        >
                            <FiGrid size={14} />
                            <span>{language === 'ar' ? 'عرض الكل (شبكة)' : 'Grid View'}</span>
                        </button>
                    </div>
                </div>

                {/* CAROUSEL VIEW MODE */}
                {viewMode === 'carousel' && (
                    <div 
                        className="relative max-w-4xl mx-auto min-h-[420px] flex items-center justify-center"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Navigation Buttons */}
                        <button 
                            onClick={(e) => { e.stopPropagation(); paginate(-1); }} 
                            className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white transition-all border border-zinc-700/60 backdrop-blur-md shadow-2xl active:scale-95"
                            aria-label="Previous testimonial"
                        >
                            <FiChevronLeft className="w-6 h-6" />
                        </button>

                        <button 
                            onClick={(e) => { e.stopPropagation(); paginate(1); }} 
                            className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-white transition-all border border-zinc-700/60 backdrop-blur-md shadow-2xl active:scale-95"
                            aria-label="Next testimonial"
                        >
                            <FiChevronRight className="w-6 h-6" />
                        </button>
                        
                        <AnimatePresence initial={false} custom={direction} mode="wait">
                            {currentTestimonial && (
                                <motion.div
                                    key={currentTestimonial.id}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        x: { type: "spring", stiffness: 350, damping: 32 },
                                        opacity: { duration: 0.35 },
                                        scale: { duration: 0.35 }
                                    }}
                                    className="w-full px-2"
                                >
                                    <Tilt3DCard maxTilt={8} glowColor="rgba(245, 158, 11, 0.15)">
                                        <div className="relative bg-zinc-900/90 backdrop-blur-2xl border border-zinc-800 p-6 sm:p-12 rounded-3xl shadow-2xl overflow-hidden">
                                            {/* Decorative Large Quote Icon */}
                                            <div className="absolute top-4 right-8 text-zinc-800/40 pointer-events-none">
                                                <FaQuoteRight size={90} />
                                            </div>

                                            <div className="relative z-10 flex flex-col items-center text-center">
                                                {/* Verified Customer Badge & Rating Stars */}
                                                <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                                                    <div className="flex gap-1 bg-zinc-950/80 px-4 py-2 rounded-full border border-zinc-800/80 shadow-inner">
                                                        {renderStars(currentTestimonial.rating)}
                                                    </div>

                                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded-full">
                                                        <FiUserCheck size={14} />
                                                        <span>{language === 'ar' ? 'عميل موثق ✔️' : 'Verified Client'}</span>
                                                    </div>
                                                </div>
                                                
                                                {/* Testimonial Quote */}
                                                <p className="text-lg sm:text-2xl font-medium leading-relaxed text-zinc-100 mb-8 max-w-3xl font-serif italic">
                                                    "{currentTestimonial.quote[language] || currentTestimonial.quote['ar']}"
                                                </p>
                                                
                                                {/* Author Info */}
                                                <div className="flex flex-col items-center">
                                                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-sky-500 to-transparent mb-3"></div>
                                                    <h4 className="font-extrabold text-white text-lg sm:text-xl tracking-wide">
                                                        {currentTestimonial.author[language] || currentTestimonial.author['ar']}
                                                    </h4>
                                                    <p className="text-xs sm:text-sm text-sky-400 font-bold mt-1 uppercase tracking-wider">
                                                        {currentTestimonial.role[language] || currentTestimonial.role['ar']}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Bottom Animated Progress Bar */}
                                            <div className="absolute bottom-0 left-0 h-1.5 bg-zinc-800 w-full">
                                                <motion.div 
                                                    className="h-full bg-gradient-to-r from-sky-500 to-amber-400"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progress}%` }}
                                                    transition={{ duration: 0.1, ease: "linear" }}
                                                />
                                            </div>
                                        </div>
                                    </Tilt3DCard>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {/* GRID VIEW MODE */}
                {viewMode === 'grid' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
                    >
                        {allTestimonials.map((item) => (
                            <Tilt3DCard key={item.id} maxTilt={6} glowColor="rgba(56, 189, 248, 0.12)">
                                <div className="bg-zinc-900/80 border border-zinc-800/90 rounded-2xl p-6 h-full flex flex-col justify-between shadow-xl backdrop-blur-xl hover:border-zinc-700 transition-colors">
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex gap-1">
                                                {renderStars(item.rating)}
                                            </div>
                                            <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">
                                                {language === 'ar' ? 'موثق' : 'Verified'}
                                            </span>
                                        </div>

                                        <p className="text-zinc-300 text-sm leading-relaxed mb-6 font-serif italic">
                                            "{item.quote[language] || item.quote['ar']}"
                                        </p>
                                    </div>

                                    <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between">
                                        <div>
                                            <h4 className="text-white font-bold text-sm">
                                                {item.author[language] || item.author['ar']}
                                            </h4>
                                            <p className="text-xs text-sky-400 font-semibold mt-0.5">
                                                {item.role[language] || item.role['ar']}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Tilt3DCard>
                        ))}
                    </motion.div>
                )}
                
                {/* Controls Play/Pause Footer */}
                {viewMode === 'carousel' && (
                    <div className="flex items-center justify-center gap-4 mt-8 opacity-75">
                        <button 
                            onClick={() => setIsPaused(!isPaused)}
                            className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-zinc-900/80 px-4 py-2 rounded-full border border-zinc-800"
                        >
                            {isPaused ? <FiPlay size={12}/> : <FiPause size={12}/>}
                            <span>{isPaused ? (t.btnPlay || 'تشغيل') : (t.btnPause || 'إيقاف مؤقت')}</span>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
