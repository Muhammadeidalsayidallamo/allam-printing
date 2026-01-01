import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiExternalLink, FiLayers, FiDroplet, FiMaximize } from 'react-icons/fi';
import { FaPalette, FaTshirt } from 'react-icons/fa';

const DesignVisualizer: React.FC = () => {
  const { t, dir } = useContext(LanguageContext);

  const floatingIcons = [
      { icon: <FaTshirt />, x: -120, y: -80, delay: 0 },
      { icon: <FaPalette />, x: 140, y: -60, delay: 0.2 },
      { icon: <FiDroplet />, x: -100, y: 100, delay: 0.4 },
      { icon: <FiLayers />, x: 120, y: 80, delay: 0.6 },
  ];

  return (
    <section id="visualizer" className="py-24 md:py-32 section-bg-dark relative overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-sky-600/10 to-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
                className="relative"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                    <FiMaximize />
                    {t.navVisualizer}
                </div>
                <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    {t.visualizerTitle.split(' ').map((word, i) => (
                        i === 1 ? <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-500">{word} </span> : word + ' '
                    ))}
                </h2>
                <p className="text-xl text-zinc-400 mb-10 leading-relaxed max-w-lg">
                    {t.visualizerSubtitle}
                </p>
                
                <a
                    href="https://www.printful.com/mockup-generator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-zinc-950 text-lg font-bold rounded-xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-300 via-purple-300 to-sky-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[length:200%_auto] animate-gradient"></div>
                    <span className="relative flex items-center gap-2">
                        {t.visualizerCta} 
                        <FiExternalLink className={`transition-transform duration-300 ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                    </span>
                </a>
            </motion.div>

            {/* Visualizer Mockup */}
             <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
                className="relative flex justify-center lg:justify-end"
            >
                {/* Floating Studio Elements - Only visible on desktop/large tablets to save mobile performance */}
                <div className="hidden md:block">
                    {floatingIcons.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + item.delay, type: "spring" }}
                            className="absolute z-20 flex items-center justify-center w-12 h-12 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-xl text-zinc-400 backdrop-blur-md"
                            style={{ top: '50%', left: '50%', marginLeft: item.x, marginTop: item.y }}
                            animate={{ y: [0, -10, 0] }}
                            // @ts-ignore
                            transition={{ duration: 4, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
                        >
                            {item.icon}
                        </motion.div>
                    ))}
                </div>

                {/* Main Card */}
                <div className="relative w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-[2rem] p-4 shadow-2xl ring-1 ring-white/10">
                    {/* Fake UI Header */}
                    <div className="flex items-center justify-between mb-4 px-2">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="h-2 w-20 bg-zinc-800 rounded-full"></div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-950">
                        <img 
                            src="https://wsrv.nl/?url=images.pexels.com/photos/7764611/pexels-photo-7764611.jpeg%3Fauto%3Dcompress%26cs%3Dtinysrgb%26w%3D1260%26h%3D750%26dpr%3D1&w=800&q=85&output=webp" 
                            alt="Visualizer Mockup"
                            className="w-full h-full object-cover opacity-80"
                            loading="lazy"
                            width="400"
                            height="500"
                        />
                        {/* Overlay UI */}
                        <div className="absolute bottom-4 left-4 right-4 bg-zinc-900/90 backdrop-blur-md p-4 rounded-xl border border-zinc-800/50 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Selected Color</span>
                                <span className="text-white text-sm font-semibold">Classic Black</span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-black border-2 border-white/20 shadow-inner"></div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DesignVisualizer;