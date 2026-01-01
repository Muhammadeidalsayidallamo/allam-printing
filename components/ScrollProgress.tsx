
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useScroll } from 'framer-motion';

const ScrollProgress: React.FC = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-blue-500 to-purple-500 origin-left z-[100]"
            style={{ scaleX }}
        />
    );
};

export default ScrollProgress;
