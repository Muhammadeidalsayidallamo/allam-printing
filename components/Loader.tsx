
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';


const Logo = () => {
    const { t } = useContext(LanguageContext);
    return (
        <svg width="220" height="220" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-labelledby="loaderLogoTitle">
            <title id="loaderLogoTitle">{t.appName} Animation</title>
            <defs>
                <linearGradient id="alum-frame-l" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d4d4d8" />
                    <stop offset="50%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#71717a" />
                </linearGradient>
                <linearGradient id="metal-handle-l" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e4e4e7" />
                    <stop offset="40%" stopColor="#a1a1aa" />
                    <stop offset="60%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#52525b" />
                </linearGradient>
                <linearGradient id="wet-ink-l" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
                
                {/* Mesh Pattern */}
                <pattern id="pro-mesh-l" x="0" y="0" width="2" height="2" patternUnits="userSpaceOnUse">
                    <rect width="2" height="2" fill="#18181b"/>
                    <rect x="0" y="0" width="2" height="0.2" fill="#3f3f46" opacity="0.3"/>
                    <rect x="0" y="0" width="0.2" height="2" fill="#3f3f46" opacity="0.3"/>
                </pattern>

                <filter id="depth-shadow-l" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="black" floodOpacity="0.5" />
                </filter>
            </defs>
            
            <g filter="url(#depth-shadow-l)">
                {/* 1. Frame - Fade In */}
                <motion.path 
                    d="M8 8 H92 V92 H8 Z M15 15 V85 H85 V15 Z" 
                    fill="url(#alum-frame-l)" 
                    stroke="#52525b" 
                    strokeWidth="0.5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                />
                
                {/* 2. Mesh Background */}
                <motion.rect 
                    x="15" y="15" width="70" height="70" fill="url(#pro-mesh-l)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                />

                {/* 3. Red Ink (Design) - Revealed by Squeegee */}
                <defs>
                    <clipPath id="ink-reveal-l">
                        <motion.rect 
                            x="15" y="15" width="70" height="70"
                            initial={{ height: 0 }}
                            animate={{ height: 70 }}
                            transition={{ duration: 1.5, ease: "easeInOut", delay: 1.2 }}
                        />
                    </clipPath>
                </defs>
                <g clipPath="url(#ink-reveal-l)">
                    {/* The T-Shirt Design */}
                    <path d="M30 30 H38 L42 34 L46 30 H70 V80 H30 V30 Z" fill="#ef4444" />
                    {/* Liquid highlights on the fresh print */}
                    <path d="M30 30 H70 V50 H30 Z" fill="url(#wet-ink-l)" opacity="0.4" />
                    <path d="M35 70 Q50 75 65 70" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
                </g>

                {/* 4. Squeegee - Animation */}
                <motion.g
                    initial={{ y: 15, x: 50, rotate: -8, opacity: 0 }}
                    animate={{ y: [15, 85], opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 1.2 }}
                >
                    <g transform="translate(0, 0)"> 
                        {/* Ink Roll (Pushed Ink) */}
                        <path d="M-32 2 Q0 -10 32 2 V6 H-32 Z" fill="#dc2626" />
                        <path d="M-25 0 Q0 -6 25 0" stroke="white" strokeWidth="1.5" opacity="0.4" fill="none" strokeLinecap="round" />
                        
                        {/* Rubber Blade */}
                        <rect x="-34" y="0" width="68" height="14" fill="#27272a" rx="1" />
                        
                        {/* Metal Handle */}
                        <path d="M-36 -18 H36 V2 H-36 Z" fill="url(#metal-handle-l)" stroke="#52525b" strokeWidth="0.5" />
                        
                        {/* Handle Details */}
                        <line x1="-36" y1="-8" x2="36" y2="-8" stroke="#52525b" strokeWidth="0.5" opacity="0.5" />
                        <g>
                            <circle cx="-28" cy="-8" r="2" fill="#d4d4d8" />
                            <circle cx="0" cy="-8" r="2" fill="#d4d4d8" />
                            <circle cx="28" cy="-8" r="2" fill="#d4d4d8" />
                        </g>
                    </g>
                </motion.g>
            </g>
        </svg>
    )
};


const Loader: React.FC = () => {
    const { t } = useContext(LanguageContext);
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
            <div className="flex flex-col items-center">
                <motion.div
                    className="text-white mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <Logo />
                </motion.div>
                
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 0.8 }}
                >
                   <p className="font-sans text-3xl font-extrabold text-white tracking-wide">{t.appName}</p>
                   <div className="h-1 w-24 bg-sky-500 mx-auto my-3 rounded-full"></div>
                   <p className="font-sans text-xs text-zinc-400 tracking-[0.2em] uppercase">High Quality Printing</p>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Loader;
