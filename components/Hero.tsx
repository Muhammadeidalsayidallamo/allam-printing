
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaWhatsapp } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

const Hero: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);

    const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const element = document.getElementById('quote');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-zinc-950">
            {/* Dynamic Background */}
            <div 
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{ 
                    backgroundImage: "url('https://wsrv.nl/?url=i.ibb.co/g6ZqL3g/video-poster.jpg&w=800&q=80&output=webp')" 
                }}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none" 
                    poster="https://wsrv.nl/?url=i.ibb.co/g6ZqL3g/video-poster.jpg&w=1920&q=80&output=webp"
                    className="hidden md:block absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover opacity-100"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-t-shirt-printing-machine-in-a-workshop-43956.webm" type="video/webm" />
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-t-shirt-printing-machine-in-a-workshop-43956-large.mp4" type="video/mp4" />
                </video>
                
                {/* Enhanced Gradient Overlay for Better Text Contrast */}
                <div className="absolute inset-0 bg-zinc-950/80 md:bg-zinc-950/60 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950/90"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[10px] md:text-sm font-bold tracking-wider mb-6 backdrop-blur-sm shadow-sm">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                            </span>
                            PREMIUM QUALITY PRINTING
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-6 leading-[1.1] md:leading-tight">
                            {t.heroTitle}
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-base sm:text-lg md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light px-2"
                    >
                        {t.heroSubtitle}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                    >
                        <a
                            href="#quote"
                            onClick={handleQuoteClick}
                            className="group relative w-full sm:w-auto px-8 py-4 bg-sky-500 text-white font-bold rounded-xl overflow-hidden transition-all hover:bg-sky-600 hover:shadow-lg hover:shadow-sky-500/25 active:scale-[0.98]"
                        >
                            <span className="relative flex items-center justify-center gap-2">
                                <FiSend className={`transition-transform duration-300 ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} /> 
                                {t.heroCtaQuote}
                            </span>
                        </a>
                        
                        <a
                            href="https://wa.me/201012379950"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group w-full sm:w-auto px-8 py-4 bg-zinc-900/50 backdrop-blur-md border border-zinc-700 hover:border-zinc-500 text-white font-semibold rounded-xl transition-all active:scale-[0.98]"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <FaWhatsapp className="text-green-500 text-xl" /> 
                                {t.heroCtaWhatsapp}
                            </span>
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-zinc-500 pointer-events-none"
            >
                <div className="w-6 h-10 border-2 border-zinc-500 rounded-full flex justify-center p-1">
                    <motion.div 
                        className="w-1 h-2 bg-zinc-400 rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
