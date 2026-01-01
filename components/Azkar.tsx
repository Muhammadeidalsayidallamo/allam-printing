
import React, { useState, useContext, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { FiX, FiRefreshCw, FiChevronLeft, FiChevronRight, FiZap, FiCheck, FiVolume2 } from 'react-icons/fi';
import { FaHandPointer } from 'react-icons/fa';
import { LanguageContext } from '../App';
import { azkar as zikrList } from '../data/azkar';
import type { AzkarProgress } from '../types';
import { achievements } from '../data/achievements';
import AchievementToast from './AchievementToast';

const backdrop: Variants = {
  visible: { opacity: 1, transition: { duration: 0.4 } },
  hidden: { opacity: 0, transition: { duration: 0.3 } },
};

const modal: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30, delay: 0.1 } 
  },
};

const zikrVariants: Variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 50 : -50,
        opacity: 0,
        scale: 0.95,
        filter: 'blur(10px)'
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)'
    },
    exit: (direction: number) => ({
        zIndex: 0,
        x: direction < 0 ? 50 : -50,
        opacity: 0,
        scale: 0.95,
        filter: 'blur(10px)'
    }),
};

// --- Web Audio API for sound feedback ---
const createAudioContext = () => {
    if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
        return new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return null;
};

const playChime = (audioContext: AudioContext | null) => {
    if (!audioContext || audioContext.state === 'suspended') {
        audioContext?.resume();
    }
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Softer, more spiritual click sound (lower pitch, softer decay)
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime); 
    oscillator.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.15);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
};

// --- Date helpers for streak ---
const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
};

const isYesterday = (d1: Date, d2: Date) => {
    const yesterday = new Date(d2);
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameDay(d1, yesterday);
};

const initialProgress: AzkarProgress = {
    counts: new Array(zikrList.length).fill(0),
    totalCounts: {},
    unlockedAchievements: [],
    streak: 0,
    lastVisit: new Date().toISOString()
};

interface AzkarProps {
    onClose: () => void;
}

const Azkar: React.FC<AzkarProps> = ({ onClose }) => {
  const { t, language } = useContext(LanguageContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState<AzkarProgress>(initialProgress);
  const [showCompleteShockwave, setShowCompleteShockwave] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] = useState<string | null>(null);
  const [swipeDirection, setSwipeDirection] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false); 
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    audioContextRef.current = createAudioContext();
  }, []);

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('azkarProgress');
      const today = new Date();
      let newProgress: AzkarProgress = { ...initialProgress, streak: 1, lastVisit: today.toISOString() };

      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (Array.isArray(parsed)) { 
            newProgress.counts = parsed;
        } else {
            newProgress = { ...newProgress, ...parsed };
        }

        const lastVisitDate = new Date(newProgress.lastVisit);
        if (isYesterday(lastVisitDate, today)) {
            newProgress.streak = (newProgress.streak || 0) + 1;
        } else if (!isSameDay(lastVisitDate, today)) {
            newProgress.streak = 1; 
        }
        newProgress.lastVisit = today.toISOString();
      }
      setProgress(newProgress);
    } catch (error) {
        console.error("Failed to load Azkar progress from localStorage", error);
        setProgress({...initialProgress, streak: 1, lastVisit: new Date().toISOString()});
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('azkarProgress', JSON.stringify(progress));
    } catch (error) {
        console.error("Failed to save Azkar progress to localStorage", error);
    }
  }, [progress]);
  
  const currentZikr = zikrList[currentIndex];
  const currentCount = progress.counts[currentIndex] || 0;
  
  const paginate = useCallback((indexChange: number) => {
    setIsCompleting(false);
    setSwipeDirection(indexChange);
    setCurrentIndex(prev => (prev + indexChange + zikrList.length) % zikrList.length);
  }, []);
  
  useEffect(() => {
    if (isCompleting) {
        const timer = setTimeout(() => {
            paginate(1);
        }, 1200);
        return () => clearTimeout(timer);
    }
  }, [isCompleting, paginate]);

  const handleCount = () => {
    if (currentCount >= currentZikr.targetCount) return;
    
    playChime(audioContextRef.current);

    const newProgress: AzkarProgress = { ...progress };
    newProgress.counts = [...progress.counts];
    newProgress.counts[currentIndex]++;
    newProgress.totalCounts = { ...progress.totalCounts };
    newProgress.totalCounts[currentZikr.key] = (newProgress.totalCounts[currentZikr.key] || 0) + 1;

    for (const achievement of achievements) {
        if (!newProgress.unlockedAchievements.includes(achievement.id) && achievement.check(newProgress)) {
            newProgress.unlockedAchievements = [...newProgress.unlockedAchievements, achievement.id];
            setUnlockedAchievement(achievement.id);
        }
    }
    
    setProgress(newProgress);
    
    if (newProgress.counts[currentIndex] === currentZikr.targetCount) {
      setShowCompleteShockwave(true);
      if (navigator.vibrate) navigator.vibrate([50, 50, 50]); // Triple vibe for success
      setIsCompleting(true);
    } else {
      if (navigator.vibrate) navigator.vibrate(10); // Light tick
    }
  };

  const resetCount = useCallback(() => {
    setProgress(p => {
        const newCounts = [...p.counts];
        newCounts[currentIndex] = 0;
        return { ...p, counts: newCounts };
    });
  }, [currentIndex]);
  
  const progressPercentage = (currentCount / currentZikr.targetCount) * 100;
  const zikrKey = `azkar${currentZikr.key.charAt(0).toUpperCase() + currentZikr.key.slice(1)}` as keyof typeof t;
  const zikrText = t[zikrKey];
  const zikrTranslationKey = `${String(zikrKey)}Translation` as keyof typeof t;
  const zikrTranslation = t[zikrTranslationKey];

  const zikrFontSizeClass = zikrText.length > 70 ? 'text-xl md:text-2xl leading-relaxed' : zikrText.length > 40 ? 'text-2xl md:text-3xl leading-relaxed' : 'text-3xl md:text-5xl leading-tight';
  
  const prevAction = () => paginate(-1);
  const nextAction = () => paginate(1);

  return (
    <motion.div
        variants={backdrop}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md"
        onClick={onClose}
    >
      <motion.div
        variants={modal}
        className="relative w-full max-w-lg bg-zinc-900 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-zinc-700/50"
        style={{ height: '85vh', maxHeight: '750px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Background Texture (Islamic Pattern) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2v2H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }}></div>
        
        {/* Atmospheric Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Header */}
        <div className="relative z-10 px-6 py-5 flex justify-between items-center border-b border-white/5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/50 border border-zinc-700/50">
                <FiZap className="text-amber-400" size={14} />
                <span className="text-xs font-bold text-zinc-300">{progress.streak} {t.azkarStreak}</span>
            </div>
            
            <h2 className="text-lg font-bold text-white/90 tracking-wide">{t.azkarTitle}</h2>
            
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors">
                <FiX size={18} />
            </button>
        </div>

        {/* Content Area */}
        <div className="relative z-10 flex-grow flex flex-col">
            
            {/* Zikr Display Card */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <AnimatePresence initial={false} custom={swipeDirection} mode="wait">
                    <motion.div
                        key={currentIndex}
                        custom={swipeDirection}
                        variants={zikrVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-sm"
                    >
                        <div className="mb-6 relative">
                            {/* Decorative quotes */}
                            <span className="absolute -top-6 -left-2 text-6xl text-white/5 font-serif">“</span>
                            <p 
                                className={`${zikrFontSizeClass} font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-100 to-amber-300 drop-shadow-sm ${language === 'ar' ? 'font-sans' : ''}`}
                                style={{ textShadow: '0 4px 20px rgba(251, 191, 36, 0.1)' }}
                            >
                                {zikrText}
                            </p>
                            <span className="absolute -bottom-8 -right-2 text-6xl text-white/5 font-serif rotate-180">“</span>
                        </div>
                        
                        <p className="text-sm md:text-base text-zinc-400/80 font-medium leading-relaxed max-w-xs mx-auto">
                            {zikrTranslation}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls & Counter */}
            <div className="pb-8 px-6 flex flex-col items-center gap-8">
                
                {/* Main Interaction Button */}
                <div className="relative">
                    {/* Shockwave Effect */}
                    <AnimatePresence>
                        {showCompleteShockwave && (
                            <motion.div
                                className="absolute inset-0 rounded-full border-4 border-emerald-400/50"
                                initial={{ scale: 1, opacity: 1 }}
                                animate={{ scale: 2, opacity: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                            />
                        )}
                    </AnimatePresence>

                    {/* Progress SVG Ring */}
                    <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 -rotate-90 pointer-events-none drop-shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                        {/* Background Track */}
                        <circle cx="128" cy="128" r="110" className="stroke-zinc-800" strokeWidth="6" fill="none" />
                        {/* Active Progress */}
                        <motion.circle 
                            cx="128" cy="128" r="110" 
                            stroke={currentCount >= currentZikr.targetCount ? "#10b981" : "#0ea5e9"} 
                            strokeWidth="6" 
                            fill="none" 
                            strokeLinecap="round" 
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: progressPercentage / 100 }} 
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                    </svg>

                    {/* The Button */}
                    <motion.button 
                        onClick={handleCount}
                        className={`relative w-48 h-48 rounded-full flex flex-col justify-center items-center select-none outline-none overflow-hidden transition-all border-4 ${currentCount >= currentZikr.targetCount ? 'bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.2)]' : 'bg-zinc-800/80 border-zinc-700 shadow-[0_0_30px_rgba(0,0,0,0.3)]'} backdrop-blur-md group`}
                        whileTap={{ scale: 0.96 }}
                    >
                        {/* Glossy Reflection */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-50 pointer-events-none"></div>

                        <AnimatePresence mode="wait">
                            {currentCount >= currentZikr.targetCount ? (
                                <motion.div
                                    key="check"
                                    initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    transition={{ type: 'spring', stiffness: 200 }}
                                >
                                    <FiCheck size={64} className="text-emerald-400 drop-shadow-lg" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="count"
                                    className="flex flex-col items-center"
                                >
                                    <span className="text-6xl font-bold text-white tracking-tighter drop-shadow-md font-mono">
                                        {currentCount}
                                    </span>
                                    <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1">
                                        Target: {currentZikr.targetCount}
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        
                        {/* Touch Ripple Container (Simplified via CSS or handled by framer's tap) */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-active:opacity-100 transition-opacity rounded-full" />
                    </motion.button>
                </div>

                {/* Navigation Bar */}
                <div className="w-full flex items-center justify-between px-4">
                    <button 
                        onClick={prevAction} 
                        className="w-12 h-12 flex items-center justify-center rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all active:scale-95 border border-zinc-700"
                        aria-label={t.azkarPrev}
                    >
                        {language === 'ar' ? <FiChevronRight size={22} /> : <FiChevronLeft size={22} />}
                    </button>

                    <button 
                        onClick={resetCount} 
                        className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-800/50 hover:bg-zinc-800 text-xs font-bold text-zinc-400 hover:text-white transition-all border border-zinc-700/50 uppercase tracking-wider"
                    >
                        <FiRefreshCw size={14} />
                        {t.azkarReset}
                    </button>

                    <button 
                        onClick={nextAction} 
                        className="w-12 h-12 flex items-center justify-center rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all active:scale-95 border border-zinc-700"
                        aria-label={t.azkarNext}
                    >
                        {language === 'ar' ? <FiChevronLeft size={22} /> : <FiChevronRight size={22} />}
                    </button>
                </div>
            </div>
        </div>

        <AnimatePresence>
            {unlockedAchievement && (
                <AchievementToast 
                    achievementId={unlockedAchievement}
                    onClose={() => setUnlockedAchievement(null)} 
                />
            )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Azkar;
