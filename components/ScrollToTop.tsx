
import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';

const ScrollToTop: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { scrollYProgress } = useScroll();
    
    // Smooth out the progress
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const strokeDashoffset = useTransform(scaleX, [0, 1], [100, 0]);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed bottom-28 right-6 z-[90] flex items-center justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                >
                    {/* SVG Progress Circle Container */}
                    <div className="relative w-14 h-14 cursor-pointer group" onClick={scrollToTop}>
                        {/* Background Circle */}
                        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="transparent"
                                stroke="#27272a" /* zinc-800 */
                                strokeWidth="6"
                            />
                            {/* Progress Circle */}
                            <motion.circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="#09090b" /* zinc-950 background for the button center */
                                stroke="#0ea5e9" /* sky-500 */
                                strokeWidth="6"
                                strokeLinecap="round"
                                strokeDasharray="283" /* 2 * PI * 45 */
                                style={{ pathLength: scaleX }}
                                className="group-hover:stroke-sky-400 transition-colors"
                            />
                        </svg>
                        
                        {/* Icon */}
                        <div className="absolute inset-0 flex items-center justify-center text-sky-500 group-hover:text-white transition-colors">
                            <FaArrowUp size={18} className="transform group-hover:-translate-y-1 transition-transform" />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
